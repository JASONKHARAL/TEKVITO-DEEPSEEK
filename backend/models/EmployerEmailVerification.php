<?php
declare(strict_types=1);

final class EmployerEmailVerification
{
    public static function create(
        string $email,
        string $tokenHash,
        array $payload,
        string $expiresAt
    ): int {
        $stmt = db()->prepare(
            "INSERT INTO employer_email_verifications
                (email, token_hash, request_payload, expires_at)
             VALUES
                (:email, :token_hash, :request_payload, :expires_at)"
        );

        $stmt->execute([
            'email' => $email,
            'token_hash' => $tokenHash,
            'request_payload' => json_encode(
                $payload,
                JSON_THROW_ON_ERROR
            ),
            'expires_at' => $expiresAt,
        ]);

        return (int) db()->lastInsertId();
    }

    public static function findByTokenHash(
        string $tokenHash,
        bool $lock = false
    ): array|false {
        $sql = "
            SELECT *
            FROM employer_email_verifications
            WHERE token_hash = :token_hash
              AND consumed_at IS NULL
              AND verified_at IS NULL
              AND expires_at > UTC_TIMESTAMP()
            LIMIT 1
        ";

        if ($lock) {
            $sql .= " FOR UPDATE";
        }

        $stmt = db()->prepare($sql);
        $stmt->execute(['token_hash' => $tokenHash]);

        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public static function markConsumed(int $id): bool
    {
        $stmt = db()->prepare(
            "UPDATE employer_email_verifications
             SET verified_at = UTC_TIMESTAMP(),
             consumed_at = UTC_TIMESTAMP()
             WHERE id = :id
               AND verified_at IS NULL
               AND consumed_at IS NULL"
        );

        $stmt->execute(['id' => $id]);

        return $stmt->rowCount() === 1;
    }
}
