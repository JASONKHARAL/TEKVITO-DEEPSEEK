<?php
// backend/helpers/rate_limit.php

declare(strict_types=1);

final class RateLimit
{
    public static function hit(string $key): void
    {
        db()->prepare(
            'INSERT INTO rate_limits (`key`, created_at) VALUES (?, NOW())'
        )->execute([$key]);
    }

    public static function tooMany(string $key, int $max, int $windowSeconds): bool
    {
        $stmt = db()->prepare(
            'SELECT COUNT(*) FROM rate_limits
             WHERE `key` = ? AND created_at > DATE_SUB(NOW(), INTERVAL ? SECOND)'
        );
        $stmt->execute([$key, $windowSeconds]);
        return (int) $stmt->fetchColumn() >= $max;
    }

    public static function cleanup(int $olderThanSeconds = 86400): void
    {
        try {
            db()->prepare(
                'DELETE FROM rate_limits WHERE created_at < DATE_SUB(NOW(), INTERVAL ? SECOND)'
            )->execute([$olderThanSeconds]);
        } catch (Throwable $e) {
            error_log('rate_limit cleanup failed: ' . $e->getMessage());
        }
    }
}