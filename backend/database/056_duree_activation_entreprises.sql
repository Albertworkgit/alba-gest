ALTER TABLE entreprises
    ADD COLUMN IF NOT EXISTS trial_duration_days SMALLINT UNSIGNED NOT NULL DEFAULT 7 AFTER trial_started_at,
    ADD COLUMN IF NOT EXISTS subscription_activated_at DATETIME NULL DEFAULT NULL AFTER trial_revoked_at,
    ADD COLUMN IF NOT EXISTS subscription_expires_at DATETIME NULL DEFAULT NULL AFTER subscription_activated_at;

CREATE TABLE IF NOT EXISTS super_admin_platform_settings (
    setting_id TINYINT UNSIGNED NOT NULL PRIMARY KEY,
    trial_duration_days SMALLINT UNSIGNED NOT NULL DEFAULT 7,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT IGNORE INTO super_admin_platform_settings (setting_id, trial_duration_days)
VALUES (1, 7);
