USE tekvito_db;

ALTER TABLE `candidate_resumes`
  ADD COLUMN `file_hash` char(64) COLLATE utf8mb4_unicode_ci DEFAULT NULL AFTER `file_size_bytes`;