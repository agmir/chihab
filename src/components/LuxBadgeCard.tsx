import React from 'react';
import {Lock} from 'lucide-react';
import type {AchievementDef, LanguageCode} from '../types/habipal';
import {interpolate, TRANSLATIONS} from '../i18n';
import {formatLocalizedDate} from '../utils/date';

type MedalTier = 'bronze' | 'silver' | 'gold' | 'diamond';

function getTier(rewardCoins: number): MedalTier {
  if (rewardCoins >= 100) return 'diamond';
  if (rewardCoins >= 50) return 'gold';
  if (rewardCoins >= 30) return 'silver';
  return 'bronze';
}

const TIER_STYLES: Record<
  MedalTier,
  {
    cardUnlocked: string;
    ringGradFrom: string;
    ringGradTo: string;
    innerFill: string;
    ribbon: string;
    accentText: string;
  }
> = {
  bronze: {
    cardUnlocked:
      'border-amber-300/80 dark:border-amber-700/70 bg-gradient-to-br from-white via-amber-50/40 to-orange-50/50 dark:from-slate-900 dark:via-amber-950/25 dark:to-slate-900 shadow-sm',
    ringGradFrom: '#F59E0B',
    ringGradTo: '#B45309',
    innerFill: '#FEF3C7',
    ribbon: '#D97706',
    accentText: 'text-amber-700 dark:text-amber-300',
  },
  silver: {
    cardUnlocked:
      'border-slate-300 dark:border-slate-600 bg-gradient-to-br from-white via-slate-50 to-sky-50/50 dark:from-slate-900 dark:via-slate-800/80 dark:to-slate-900 shadow-sm',
    ringGradFrom: '#E2E8F0',
    ringGradTo: '#64748B',
    innerFill: '#F8FAFC',
    ribbon: '#0284C7',
    accentText: 'text-sky-700 dark:text-sky-300',
  },
  gold: {
    cardUnlocked:
      'border-yellow-400/90 dark:border-yellow-600/80 bg-gradient-to-br from-amber-50/70 via-white to-yellow-50/60 dark:from-slate-900 dark:via-yellow-950/30 dark:to-slate-900 shadow-md',
    ringGradFrom: '#FDE047',
    ringGradTo: '#D97706',
    innerFill: '#FEF9C3',
    ribbon: '#0D9488',
    accentText: 'text-yellow-700 dark:text-yellow-300',
  },
  diamond: {
    cardUnlocked:
      'border-teal-400/90 dark:border-teal-500/70 bg-gradient-to-br from-teal-50/70 via-white to-cyan-50/60 dark:from-slate-900 dark:via-teal-950/40 dark:to-slate-900 shadow-md',
    ringGradFrom: '#5EEAD4',
    ringGradTo: '#0284C7',
    innerFill: '#ECFEFF',
    ribbon: '#0F766E',
    accentText: 'text-teal-700 dark:text-teal-300',
  },
};

interface LuxBadgeCardProps {
  achievement: AchievementDef;
  unlockedAt?: string;
  language: LanguageCode;
  progressRatio?: number; // 0..1 when locked
  compact?: boolean;
}

export const LuxBadgeCard: React.FC<LuxBadgeCardProps> = ({
  achievement,
  unlockedAt,
  language,
  progressRatio,
  compact = false,
}) => {
  const t = TRANSLATIONS[language];
  const info = t.achievements.items[achievement.id as keyof typeof t.achievements.items];
  const isUnlocked = Boolean(unlockedAt);
  const tier = getTier(achievement.rewardCoins);
  const style = TIER_STYLES[tier];
  const gradId = `medal_grad_${achievement.id}`;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border p-4 transition-transform duration-200 ${
        isUnlocked
          ? `${style.cardUnlocked} hover:-translate-y-0.5`
          : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50'
      }`}
    >
      <div className="flex items-start gap-3.5">
        {/* Sculpted Metallic Crest Medal SVG */}
        <div className="relative shrink-0" aria-hidden="true">
          <svg
            width={compact ? 50 : 58}
            height={compact ? 56 : 64}
            viewBox="0 0 64 72"
            className="drop-shadow-sm"
          >
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={isUnlocked ? style.ringGradFrom : '#CBD5E1'} />
                <stop offset="100%" stopColor={isUnlocked ? style.ringGradTo : '#64748B'} />
              </linearGradient>
            </defs>

            {/* Twin Ribbon Tails */}
            <path
              d="M 20 46 L 14 68 L 24 62 L 30 68 L 30 46 Z"
              fill={isUnlocked ? style.ribbon : '#94A3B8'}
              opacity={isUnlocked ? 0.92 : 0.4}
            />
            <path
              d="M 44 46 L 50 68 L 40 62 L 34 68 L 34 46 Z"
              fill={isUnlocked ? style.ribbon : '#64748B'}
              opacity={isUnlocked ? 0.8 : 0.35}
            />

            {/* Outer Scalloped Medallion */}
            <circle
              cx="32"
              cy="30"
              r="24"
              fill={`url(#${gradId})`}
              stroke={isUnlocked ? '#FFFFFF' : '#94A3B8'}
              strokeWidth="2"
              opacity={isUnlocked ? 1 : 0.45}
            />
            {/* Embossed Inner Ring */}
            <circle
              cx="32"
              cy="30"
              r="18"
              fill={isUnlocked ? style.innerFill : '#E2E8F0'}
              stroke={isUnlocked ? style.ringGradTo : '#94A3B8'}
              strokeWidth="1.4"
              strokeDasharray="3 2"
              opacity={isUnlocked ? 0.96 : 0.6}
            />
          </svg>

          <div
            className={`absolute inset-x-0 top-0 flex items-center justify-center ${
              compact ? 'h-[43px] text-lg' : 'h-[49px] text-xl'
            }`}
          >
            {isUnlocked ? (
              <span>{achievement.emoji}</span>
            ) : (
              <Lock className="h-4 w-4 text-slate-500 dark:text-slate-400" />
            )}
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">
              {info.name}
            </h3>
            <span
              className={`text-[11px] font-bold shrink-0 tabular-nums ${
                isUnlocked ? style.accentText : 'text-slate-400 dark:text-slate-500'
              }`}
            >
              {t.achievements.tiers[tier]}
            </span>
          </div>

          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {info.desc}
          </p>

          {!isUnlocked && typeof progressRatio === 'number' && progressRatio > 0 && (
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-amber-500 transition-all duration-300"
                style={{width: `${Math.min(100, Math.round(progressRatio * 100))}%`}}
              />
            </div>
          )}

          <div className="mt-2 flex items-center justify-between gap-2 text-[11px] font-medium tabular-nums">
            <span className={isUnlocked ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}>
              {unlockedAt
                ? interpolate(t.achievements.unlockedOn, {
                    date: formatLocalizedDate(unlockedAt.slice(0, 10), language),
                  })
                : t.achievements.locked}
            </span>
            <span className="text-amber-700 dark:text-amber-300 font-semibold">
              {interpolate(t.achievements.rewardLabel, {coins: achievement.rewardCoins})}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
