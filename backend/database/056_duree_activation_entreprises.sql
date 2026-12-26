-- Compatible MySQL et MariaDB : MySQL ne prend pas en charge ADD COLUMN IF NOT EXISTS.
SET @ajout_trial_duration_days_sql = IF(
    EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = DATABASE()
          AND table_name = 'entreprises'
          AND column_name = 'trial_duration_days'
    ),
    'SELECT 1',
    'ALTER TABLE entreprises ADD COLUMN trial_duration_days SMALLINT UNSIGNED NOT NULL DEFAULT 7 AFTER trial_started_at'
);
PREPARE ajout_trial_duration_days FROM @ajout_trial_duration_days_sql;
EXECUTE ajout_trial_duration_days;
DEALLOCATE PREPARE ajout_trial_duration_days;

SET @ajout_subscription_activated_at_sql = IF(
    EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = DATABASE()
          AND table_name = 'entreprises'
          AND column_name = 'subscription_activated_at'
    ),
    'SELECT 1',
    'ALTER TABLE entreprises ADD COLUMN subscription_activated_at DATETIME NULL DEFAULT NULL AFTER trial_revoked_at'
);
PREPARE ajout_subscription_activated_at FROM @ajout_subscription_activated_at_sql;
EXECUTE ajout_subscription_activated_at;
DEALLOCATE PREPARE ajout_subscription_activated_at;

SET @ajout_subscription_expires_at_sql = IF(
    EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = DATABASE()
          AND table_name = 'entreprises'
          AND column_name = 'subscription_expires_at'
    ),
    'SELECT 1',
    'ALTER TABLE entreprises ADD COLUMN subscription_expires_at DATETIME NULL DEFAULT NULL AFTER subscription_activated_at'
);
PREPARE ajout_subscription_expires_at FROM @ajout_subscription_expires_at_sql;
EXECUTE ajout_subscription_expires_at;
DEALLOCATE PREPARE ajout_subscription_expires_at;

CREATE TABLE IF NOT EXISTS super_admin_platform_settings (
    setting_id TINYINT UNSIGNED NOT NULL PRIMARY KEY,
    trial_duration_days SMALLINT UNSIGNED NOT NULL DEFAULT 7,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT IGNORE INTO super_admin_platform_settings (setting_id, trial_duration_days)
VALUES (1, 7);
