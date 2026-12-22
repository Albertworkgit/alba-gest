<?php
declare(strict_types=1);

namespace AlbaStock\Core;

final class EnterpriseTrial
{
    public static function selectSql(): string
    {
        return "
            e.is_active AS enterprise_is_active,
            e.trial_started_at,
            e.trial_duration_days,
            e.trial_revoked_at,
            e.subscription_activated_at,
            e.subscription_expires_at,
            CASE
                WHEN e.is_active = 1 AND (
                    e.subscription_expires_at IS NULL OR NOW() < e.subscription_expires_at
                )
                THEN 1 ELSE 0
            END AS subscription_active,
            CASE
                WHEN e.is_active = 1 AND e.subscription_expires_at IS NOT NULL
                    AND NOW() >= e.subscription_expires_at
                THEN 1 ELSE 0
            END AS subscription_expired,
            CASE
                WHEN e.is_active = 1 AND e.subscription_expires_at IS NULL
                THEN 1 ELSE 0
            END AS subscription_is_lifetime,
            CASE
                WHEN e.is_active = 1 AND e.subscription_expires_at IS NOT NULL
                    AND NOW() < e.subscription_expires_at
                THEN GREATEST(1, CEIL(TIMESTAMPDIFF(SECOND, NOW(), e.subscription_expires_at) / 86400))
                ELSE 0
            END AS subscription_days_remaining,
            DATE_ADD(e.trial_started_at, INTERVAL e.trial_duration_days DAY) AS trial_ends_at,
            CASE
                WHEN e.is_active = 0 AND e.trial_started_at IS NOT NULL
                    AND e.trial_revoked_at IS NULL
                    AND NOW() < DATE_ADD(e.trial_started_at, INTERVAL e.trial_duration_days DAY)
                THEN 1 ELSE 0
            END AS trial_active,
            CASE
                WHEN e.is_active = 0 AND e.trial_started_at IS NOT NULL
                    AND e.trial_revoked_at IS NULL
                    AND NOW() < DATE_ADD(e.trial_started_at, INTERVAL e.trial_duration_days DAY)
                THEN GREATEST(1, CEIL(TIMESTAMPDIFF(SECOND, NOW(), DATE_ADD(e.trial_started_at, INTERVAL e.trial_duration_days DAY)) / 86400))
                ELSE 0
            END AS trial_days_remaining,
            CASE
                WHEN e.is_active = 0 AND e.trial_started_at IS NOT NULL
                    AND e.trial_revoked_at IS NULL
                    AND NOW() >= DATE_ADD(e.trial_started_at, INTERVAL e.trial_duration_days DAY)
                THEN 1 ELSE 0
            END AS trial_expired
        ";
    }

    public static function canAccess(array $enterprise): bool
    {
        return (int) ($enterprise['subscription_active'] ?? 0) === 1
            || (int) ($enterprise['trial_active'] ?? 0) === 1;
    }

    public static function accessDeniedMessage(array $enterprise): string
    {
        if (!empty($enterprise['subscription_expired'])) {
            return 'Accès refusé. La période d’activation de l’entreprise est terminée. Le super administrateur doit renouveler l’accès.';
        }
        if (!empty($enterprise['trial_revoked_at'])) {
            return 'Accès refusé. Cette entreprise a été désactivée par le super administrateur.';
        }
        if (empty($enterprise['trial_started_at'])) {
            return 'Accès refusé. Le super administrateur doit activer cette entreprise.';
        }

        $trialDays = max(1, (int) ($enterprise['trial_duration_days'] ?? 7));
        return 'Accès refusé. La période d’essai gratuite de ' . $trialDays . ' jour(s) est terminée. Le super administrateur doit activer l’entreprise.';
    }
}
