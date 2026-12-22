<?php
declare(strict_types=1);

namespace AlbaStock\Core;

final class EnterpriseTrial
{
    public const DURATION_DAYS = 7;

    public static function selectSql(): string
    {
        $durationDays = self::DURATION_DAYS;
        return "
            e.is_active AS enterprise_is_active,
            e.trial_started_at,
            e.trial_revoked_at,
            DATE_ADD(e.trial_started_at, INTERVAL {$durationDays} DAY) AS trial_ends_at,
            CASE
                WHEN e.is_active = 0 AND e.trial_started_at IS NOT NULL
                    AND e.trial_revoked_at IS NULL
                    AND NOW() < DATE_ADD(e.trial_started_at, INTERVAL {$durationDays} DAY)
                THEN 1 ELSE 0
            END AS trial_active,
            CASE
                WHEN e.is_active = 0 AND e.trial_started_at IS NOT NULL
                    AND e.trial_revoked_at IS NULL
                    AND NOW() < DATE_ADD(e.trial_started_at, INTERVAL {$durationDays} DAY)
                THEN GREATEST(1, CEIL(TIMESTAMPDIFF(SECOND, NOW(), DATE_ADD(e.trial_started_at, INTERVAL {$durationDays} DAY)) / 86400))
                ELSE 0
            END AS trial_days_remaining,
            CASE
                WHEN e.is_active = 0 AND e.trial_started_at IS NOT NULL
                    AND e.trial_revoked_at IS NULL
                    AND NOW() >= DATE_ADD(e.trial_started_at, INTERVAL {$durationDays} DAY)
                THEN 1 ELSE 0
            END AS trial_expired
        ";
    }

    public static function canAccess(array $enterprise): bool
    {
        return (int) ($enterprise['enterprise_is_active'] ?? 0) === 1
            || (int) ($enterprise['trial_active'] ?? 0) === 1;
    }

    public static function accessDeniedMessage(array $enterprise): string
    {
        if (!empty($enterprise['trial_revoked_at'])) {
            return 'Accès refusé. Cette entreprise a été désactivée par le super administrateur.';
        }
        if (empty($enterprise['trial_started_at'])) {
            return 'Accès refusé. Le super administrateur doit activer cette entreprise.';
        }

        return 'Accès refusé. La période d’essai gratuite de 7 jours est terminée. Le super administrateur doit activer l’entreprise.';
    }
}
