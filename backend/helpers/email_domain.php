<?php
// backend/helpers/email_domain.php

declare(strict_types=1);

/**
 * Returns true if the email's domain has a valid MX record.
 * Catches obvious typos like gmial.com, gmai.com, etc.
 */
function email_domain_is_valid(string $email): bool
{
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        return false;
    }
    $domain = substr(strrchr($email, '@'), 1);
    if ($domain === '' || $domain === false) {
        return false;
    }
    $records = @dns_get_record($domain, DNS_MX);
    return !empty($records);
}