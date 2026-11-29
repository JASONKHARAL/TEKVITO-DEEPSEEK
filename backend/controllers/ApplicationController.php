<?php
// backend/controllers/ApplicationController.php

declare(strict_types=1);

final class ApplicationController
{
    public static function apply(int $jobId): void
    {
        $payload = require_role('candidate');
        $userId = (int) $payload['sub'];
        $data = read_json();
        $coverLetter = isset($data['cover_letter']) ? trim((string) $data['cover_letter']) : null;
        if ($coverLetter === '') $coverLetter = null;

        $job = Job::findById($jobId);
        if (!$job) {
            json_out(['ok' => false, 'error' => 'Job not found'], 404);
        }
        if ($job['status'] !== 'published') {
            json_out(['ok' => false, 'error' => 'Job is not accepting applications'], 422);
        }

        $profile = CandidateProfile::getOrCreate($userId);
        if (Application::hasApplied($jobId, (int) $profile['id'])) {
            json_out(['ok' => false, 'error' => 'You have already applied to this job'], 409);
        }

        $resumes = Resume::listFor((int) $profile['id']);
        if (empty($resumes)) {
            json_out([
                'ok' => false,
                'error' => 'You must upload a resume before applying',
                'code'  => 'RESUME_REQUIRED',
            ], 422);
        }
        $primary = null;
        foreach ($resumes as $r) {
            if (!empty($r['is_primary'])) { $primary = $r; break; }
        }
        if (!$primary) $primary = $resumes[0];

        $appId = Application::create($jobId, (int) $profile['id'], $coverLetter, (int) $primary['id']);

        $jobOwner = (int) $job['created_by'];
        if ($jobOwner && $jobOwner !== $userId) {
            Notification::create(
                $jobOwner,
                'application_received',
                'New application received',
                "{$job['title']} — a candidate just applied",
                '/received-applications/' . $appId
            );
        }

        $app = Application::findById($appId, (int) $profile['id']);
        json_out(['ok' => true, 'application' => $app], 201);
    }

    public static function guestApply(int $jobId): void
    {
        $ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';

        if (RateLimit::tooMany('guest_apply:ip:' . $ip, 5, 3600)) {
            json_out([
                'ok' => false,
                'error' => 'Too many applications from this IP. Try again later.'
            ], 429);
        }

        $data = $_POST;

        $email = trim((string) ($data['email'] ?? ''));
        $password = (string) ($data['password'] ?? '');
        $firstName = trim((string) ($data['first_name'] ?? ''));
        $lastName = trim((string) ($data['last_name'] ?? ''));
        $coverLetter = trim((string) ($data['cover_letter'] ?? ''));
        if ($coverLetter === '') $coverLetter = null;

        $turnstileToken = trim((string) ($data['turnstile_token'] ?? ''));
        $consent = ($data['consent'] ?? '') === '1' || ($data['consent'] ?? '') === 'on';

        if ($email === '' || $password === '' || $firstName === '' || $lastName === '') {
            json_out(['ok' => false, 'error' => 'All required fields must be filled'], 422);
        }
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            json_out(['ok' => false, 'error' => 'Invalid email format'], 422);
        }
        if (strlen($password) < 8) {
            json_out(['ok' => false, 'error' => 'Password must be at least 8 characters'], 422);
        }
        if (!$consent) {
            json_out(['ok' => false, 'error' => 'You must agree to the terms'], 422);
        }
        if (empty($_FILES['resume']['tmp_name'])) {
            json_out(['ok' => false, 'error' => 'Resume is required', 'code' => 'RESUME_REQUIRED'], 422);
        }

        if (!email_domain_is_valid($email)) {
            json_out([
                'ok' => false,
                'error' => "That email domain doesn't look valid. Please check your email address."
            ], 422);
        }

        self::verifyTurnstile($turnstileToken);

        $job = Job::findById($jobId);
        if (!$job) {
            json_out(['ok' => false, 'error' => 'Job not found'], 404);
        }
        if ($job['status'] !== 'published') {
            json_out(['ok' => false, 'error' => 'Job is not accepting applications'], 422);
        }

        $existing = User::findByEmail($email);
        if ($existing) {
            if (!empty($existing['email_verified_at'])) {
                json_out([
                    'ok' => false,
                    'error' => 'This email is already registered. Please log in to apply.',
                    'code' => 'EMAIL_EXISTS',
                    'action' => 'login',
                ], 409);
            }

            $raw = EmailVerification::issue((int) $existing['id']);
            EmailService::sendVerification(
                (int) $existing['id'],
                $existing['email'],
                $existing['first_name'],
                $raw
            );
            json_out([
                'ok' => true,
                'requires_verification' => true,
                'resent' => true,
                'email' => $email,
                'message' => 'We resent your verification link. Please check your email.',
            ], 200);
        }

        if (RateLimit::tooMany('guest_apply:email:' . strtolower($email), 3, 3600)) {
            json_out(['ok' => false, 'error' => 'Too many attempts for this email. Try again later.'], 429);
        }

        $pdo = db();
        $pdo->beginTransaction();

        try {
                        // 9a. Create unverified candidate account (direct INSERT — cannot use
            // User::create() here because it starts its own transaction)
            $hash = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);

            $pdo->prepare(
                'INSERT INTO users
                 (email, password_hash, first_name, last_name, account_status, email_verified_at)
                 VALUES (?, ?, ?, ?, ?, NULL)'
            )->execute([$email, $hash, $firstName, $lastName, 'pending']);

            $userId = (int) $pdo->lastInsertId();

            // Assign candidate role
            $pdo->prepare(
                'INSERT IGNORE INTO user_roles (user_id, role_id)
                 SELECT ?, id FROM roles WHERE name = ?'
            )->execute([$userId, 'candidate']);

            $profile = CandidateProfile::getOrCreate($userId);

            $resumeId = Resume::storeFromUpload((int) $profile['id'], $_FILES['resume']);

            $appId = Application::create($jobId, (int) $profile['id'], $coverLetter, $resumeId);

            $pdo->prepare(
                "UPDATE applications
                 SET source = 'guest_apply'
                 WHERE id = ?"
            )->execute([$appId]);

            $pdo->prepare(
                'INSERT INTO application_status_history
                 (application_id, previous_status, new_status, changed_by, notes)
                 VALUES (?, NULL, ?, ?, ?)'
            )->execute([$appId, 'submitted', $userId, 'Submitted via guest apply']);

            $pdo->prepare(
                'INSERT IGNORE INTO candidate_consents
                 (candidate_id, consent_type, consent_version, is_granted, granted_at)
                 VALUES (?, ?, ?, 1, NOW())'
            )->execute([(int) $profile['id'], 'terms_privacy', 'v1']);

            $raw = EmailVerification::issue($userId);

            $pdo->commit();

            EmailService::sendVerification($userId, $email, $firstName, $raw);

            $jobOwner = (int) $job['created_by'];
            if ($jobOwner && $jobOwner !== $userId) {
                Notification::create(
                    $jobOwner,
                    'application_received',
                    'New application received',
                    "{$job['title']} — a candidate just applied",
                    '/received-applications/' . $appId
                );
            }

            RateLimit::hit('guest_apply:ip:' . $ip);
            RateLimit::hit('guest_apply:email:' . strtolower($email));

            json_out([
                'ok' => true,
                'requires_verification' => true,
                'email' => $email,
                'application_id' => $appId,
                'message' => 'Application submitted. Check your email to activate your account and track it.',
            ], 201);

        } catch (Throwable $e) {
            if ($pdo->inTransaction()) {
                $pdo->rollBack();
            }

            error_log('Guest apply failed: ' . $e->getMessage());

            // DEBUG: expose the actual error temporarily (REMOVE BEFORE PRODUCTION)
            json_out([
                'ok'            => false,
                'error'         => 'Could not submit application. Please try again.',  
            ], 500);
        }
    }

    private static function verifyTurnstile(string $token): void
    {
        $secret = env('TURNSTILE_SECRET_KEY');
        if ($token === '' || !$secret) {
            json_out(['ok' => false, 'error' => 'Security verification is required.'], 422);
        }

        $ch = curl_init('https://challenges.cloudflare.com/turnstile/v0/siteverify');
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => http_build_query([
                'secret' => $secret,
                'response' => $token
            ]),
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_CONNECTTIMEOUT => 5,
            CURLOPT_TIMEOUT => 10,
        ]);
        $resp = curl_exec($ch);
        $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        if ($resp === false || $status !== 200) {
            error_log('Turnstile request failed');
            json_out([
                'ok' => false,
                'error' => 'Security verification unavailable. Try again.'
            ], 503);
        }

        $json = json_decode($resp, true);
        if (!is_array($json) || ($json['success'] ?? false) !== true) {
            json_out(['ok' => false, 'error' => 'Security verification failed. Try again.'], 422);
        }
    }

    public static function index(): void
    {
        $payload = require_role('candidate');
        $profile = CandidateProfile::getOrCreate((int) $payload['sub']);
        json_out(['ok' => true, 'data' => Application::listForCandidate((int) $profile['id'])]);
    }

    public static function show(int $id): void
    {
        $payload = require_role('candidate');
        $profile = CandidateProfile::getOrCreate((int) $payload['sub']);
        $app = Application::findById($id, (int) $profile['id']);
        if (!$app) {
            json_out(['ok' => false, 'error' => 'Application not found'], 404);
        }
        json_out(['ok' => true, 'application' => $app]);
    }

    public static function hasApplied(int $jobId): void
    {
        $payload = require_auth();
        $profile = CandidateProfile::getOrCreate((int) $payload['sub']);
        json_out([
            'ok' => true,
            'has_applied' => Application::hasApplied($jobId, (int) $profile['id'])
        ]);
    }

    public static function withdraw(int $id): void
    {
        $payload = require_role('candidate');
        $profile = CandidateProfile::getOrCreate((int) $payload['sub']);

        $GLOBALS['__withdraw_user_id'] = (int) $payload['sub'];
        try {
            $ok = Application::withdraw($id, (int) $profile['id']);
        } finally {
            unset($GLOBALS['__withdraw_user_id']);
        }

        if (!$ok) {
            json_out(['ok' => false, 'error' => 'Application not found'], 404);
        }

        $info = db()->prepare(
            "SELECT j.created_by, j.title FROM jobs j
             JOIN applications a ON a.job_id = j.id
             WHERE a.id = :id LIMIT 1"
        );
        $info->execute([':id' => $id]);
        $row = $info->fetch();
        if ($row && (int) $row['created_by'] !== (int) $payload['sub']) {
            Notification::create(
                (int) $row['created_by'],
                'application_withdrawn',
                'Application withdrawn',
                "A candidate withdrew from '{$row['title']}'",
                '/received-applications/' . $id
            );
        }

        $app = Application::findById($id, (int) $profile['id']);
        json_out(['ok' => true, 'application' => $app]);
    }
}