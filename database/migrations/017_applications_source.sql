USE tekvito_db;

ALTER TABLE `applications`
  ADD COLUMN `source` enum('authenticated','guest_apply') COLLATE utf8mb4_unicode_ci
  NOT NULL DEFAULT 'authenticated' AFTER `status`;