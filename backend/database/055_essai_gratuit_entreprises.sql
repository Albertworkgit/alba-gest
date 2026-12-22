ALTER TABLE entreprises
    ADD COLUMN IF NOT EXISTS trial_started_at DATETIME NULL DEFAULT NULL AFTER created_at,
    ADD COLUMN IF NOT EXISTS trial_revoked_at DATETIME NULL DEFAULT NULL AFTER trial_started_at;
