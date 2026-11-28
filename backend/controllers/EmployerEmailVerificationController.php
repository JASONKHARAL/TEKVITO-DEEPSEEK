<?php
final class EmployerEmailVerificationController
{
    /**
     * Step 1: Receive an employer request and send an email verification link.
     */
    public static function submit(): void
    {
        $data = read_json();

        $required = [
            'contact_name',
            'contact_email',
            'company_name',
            'job_title',
            'job_description',
        ];

        foreach ($required as $field) {
            if (!isset($data[$field]) || trim((string)$data[$field]) === '') {
                http_response_code(422);
                json_out(['ok' => false, 'error' => "Missing required field: $field"]);
                return;
            }
        }

        $data = array_map(
            static fn($value) => is_string($value) ? trim($value) : $value,
            $data
        );

        if (!filter_var($data['contact_email'], FILTER_VALIDATE_EMAIL)) {
            http_response_code(422);
            json_out(['ok' => false, 'error' => 'Please enter a valid email address.']);
            return;
        }

        $timeline = ['asap', '1_2_weeks', '1_month', 'flexible'];
        $contacts = ['email', 'phone', 'either'];

        if (!in_array($data['timeline'] ?? 'flexible', $timeline, true)) {
            $data['timeline'] = 'flexible';
        }

        if (!in_array($data['preferred_contact'] ?? 'email', $contacts, true)) {
            $data['preferred_contact'] = 'email';
        }

        // Verify Cloudflare Turnstile.
        $captchaToken = (string)($data['turnstile_token'] ?? '');
        unset($data['turnstile_token']);

        if (!self::verifyTurnstile($captchaToken)) {
            http_response_code(422);
            json_out(['ok' => false, 'error' => 'Security verification failed. Please try again.']);
            return;
        }

        // Generate a secure, one-time verification token.
        $token = bin2hex(random_bytes(32));
        $tokenHash = hash('sha256', $token);
        $expiresAt = gmdate('Y-m-d H:i:s', time() + 1800);

        try {
            $verificationId = EmployerEmailVerification::create(
                $data['contact_email'],
                $tokenHash,
                $data,
                $expiresAt
            );

            $sent = EmailService::sendEmployerVerification(
                $data['contact_email'],
                $data['contact_name'],
                $token
            );

            if (!$sent) {
                // The pending record is harmless and expires after 30 minutes.
                error_log('[EmployerVerification] Verification email failed for record ' . $verificationId);

                http_response_code(500);
                json_out([
                    'ok' => false,
                    'error' => 'We could not send the verification email. Please try again.'
                ]);
                return;
            }

            json_out([
                'ok' => true,
                'verification_required' => true,
                'message' => 'Please check your email and click the verification link to submit your hiring request.'
            ]);
        } catch (Throwable $e) {
            error_log('[EmployerVerification] Submit failed: ' . $e->getMessage());

            http_response_code(500);
            json_out(['ok' => false, 'error' => 'Unable to process your request right now.']);
        }
    }

    /**
     * Step 2: Verify the email and create the actual hiring request.
     */
    public static function confirm(): void
    {
        $token = trim((string)($_GET['token'] ?? ''));

        if (!preg_match('/^[a-f0-9]{64}$/', $token)) {
            http_response_code(400);
            json_out(['ok' => false, 'error' => 'Invalid verification link.']);
            return;
        }

        $tokenHash = hash('sha256', $token);
        $pdo = db();
        $requestId = null;
        $requestData = null;

        try {
            $pdo->beginTransaction();

            $verification = EmployerEmailVerification::findByTokenHash(
                $tokenHash,
                true
            );

            if (!$verification) {
                $pdo->rollBack();

                http_response_code(400);
                json_out([
                    'ok' => false,
                    'error' => 'This verification link is invalid, expired, or already used.'
                ]);
                return;
            }

            $requestData = json_decode(
                $verification['request_payload'],
                true,
                512,
                JSON_THROW_ON_ERROR
            );

            if (!is_array($requestData)) {
                throw new RuntimeException('Invalid pending request data.');
            }

            $requestId = TalentRequest::create($requestData);

            if (!EmployerEmailVerification::markConsumed((int)$verification['id'])) {
                throw new RuntimeException('Could not consume verification token.');
            }

            $pdo->commit();

        } catch (Throwable $e) {
            if ($pdo->inTransaction()) {
                $pdo->rollBack();
            }

            error_log('[EmployerVerification] Confirmation failed: ' . $e->getMessage());

            http_response_code(500);
            json_out(['ok' => false, 'error' => 'Unable to complete verification. Please contact TEKVITO.']);
            return;
        }

        // Notify Super Admin after the request has been committed.
        try {
            $admins = $pdo->query(
                "SELECT u.id
                 FROM users u
                 JOIN user_roles ur ON ur.user_id = u.id
                 JOIN roles r ON r.id = ur.role_id
                 WHERE r.name = 'super_admin'"
            )->fetchAll(PDO::FETCH_COLUMN);

            foreach ($admins as $adminId) {
                Notification::create(
                    (int)$adminId,
                    'talent_request',
                    'New talent request',
                    "{$requestData['company_name']} wants help hiring: {$requestData['job_title']}",
                    '/admin/talent-requests/' . $requestId
                );
            }
        } catch (Throwable $e) {
            error_log('[EmployerVerification] Admin notification failed: ' . $e->getMessage());
        }

        json_out([
            'ok' => true,
            'request_id' => $requestId,
            'message' => 'Your email has been verified and your hiring request has been submitted successfully.'
        ]);
    }

    /**
     * Validate the Cloudflare Turnstile token.
     */
    private static function verifyTurnstile(string $token): bool
    {
        $secret = (string)env('TURNSTILE_SECRET_KEY', '');

        if ($token === '' || $secret === '' || !function_exists('curl_init')) {
            return false;
        }

        $ch = curl_init('https://challenges.cloudflare.com/turnstile/v0/siteverify');

        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => http_build_query([
                'secret' => $secret,
                'response' => $token,
                'remoteip' => $_SERVER['REMOTE_ADDR'] ?? '',
            ]),
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 10,
        ]);

        $response = curl_exec($ch);
        $httpCode = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        if ($response === false || $httpCode !== 200) {
            return false;
        }

        $result = json_decode($response, true);

        return is_array($result) && ($result['success'] ?? false) === true;
    }
}
