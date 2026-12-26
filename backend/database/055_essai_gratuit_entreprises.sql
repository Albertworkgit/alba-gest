-- Compatible MySQL et MariaDB : MySQL ne prend pas en charge ADD COLUMN IF NOT EXISTS.
SET @ajout_trial_started_at_sql = IF(
    EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = DATABASE()
          AND table_name = 'entreprises'
          AND column_name = 'trial_started_at'
    ),
    'SELECT 1',
    'ALTER TABLE entreprises ADD COLUMN trial_started_at DATETIME NULL DEFAULT NULL AFTER created_at'
);
PREPARE ajout_trial_started_at FROM @ajout_trial_started_at_sql;
EXECUTE ajout_trial_started_at;
DEALLOCATE PREPARE ajout_trial_started_at;

SET @ajout_trial_revoked_at_sql = IF(
    EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = DATABASE()
          AND table_name = 'entreprises'
          AND column_name = 'trial_revoked_at'
    ),
    'SELECT 1',
    'ALTER TABLE entreprises ADD COLUMN trial_revoked_at DATETIME NULL DEFAULT NULL AFTER trial_started_at'
);
PREPARE ajout_trial_revoked_at FROM @ajout_trial_revoked_at_sql;
EXECUTE ajout_trial_revoked_at;
DEALLOCATE PREPARE ajout_trial_revoked_at;
