USE tekvito_db;

ALTER TABLE `jobs`
  ADD COLUMN `salary_period` enum('year','hour') COLLATE utf8mb4_unicode_ci
  NOT NULL DEFAULT 'year' AFTER `salary_currency`;