import React, {useState} from 'react';
import {ArrowLeft, ArrowRight, Crown} from 'lucide-react';
import {ACHIEVEMENTS, FREE_DEFAULT_OWNED_ITEMS} from '../data/catalog';
import {getLanguageDirection, interpolate, TRANSLATIONS} from '../i18n';
import type {AchievementDef, HabiPalState} from '../types/habipal';
import {LuxBadgeCard} from './LuxBadgeCard';

interface AchievementsViewProps {
  state: HabiPalState;
  onBack: () => void;
}

export const AchievementsView: React.FC<AchievementsViewProps> = ({state, onBack}) => {
  const lang = state.settings.language;
  const t = TRANSLATIONS[lang];
  const isRtl = getLanguageDirection(lang) === 'rtl';
  const [category, setCategory] = useState<'all' | AchievementDef['category']>('all');

  const unlockedCount = Object.keys(state.unlockedAchievements).length;
  const filtered = ACHIEVEMENTS.filter((a) =>
    category === 'all' ? true : a.category === category,
  );

  const getBadgeProgress = (id: string): number => {
    const total = state.totalHabitsCompleted;
    const best = Math.max(state.bestStreak, state.currentStreak);
    const level = state.companion.level;
    const paidOwned = state.ownedItems.filter((item) => !FREE_DEFAULT_OWNED_ITEMS.includes(item)).length;
    switch (id) {
      case 'first_habit':
        return Math.min(1, total / 1);
      case 'habits_5':
        return Math.min(1, total / 5);
      case 'habits_15':
        return Math.min(1, total / 15);
      case 'habits_30':
        return Math.min(1, total / 30);
      case 'habits_50':
        return Math.min(1, total / 50);
      case 'habits_100':
        return Math.min(1, total / 100);
      case 'habits_250':
        return Math.min(1, total / 250);
      case 'streak_3':
        return Math.min(1, best / 3);
      case 'streak_7':
        return Math.min(1, best / 7);
      case 'streak_14':
        return Math.min(1, best / 14);
      case 'streak_30':
        return Math.min(1, best / 30);
      case 'streak_60':
        return Math.min(1, best / 60);
      case 'level_3':
        return Math.min(1, level / 3);
      case 'level_6':
        return Math.min(1, level / 6);
      case 'level_10':
        return Math.min(1, level / 10);
      case 'level_15':
        return Math.min(1, level / 15);
      case 'first_feed':
        return Math.min(1, state.totalFeeds / 1);
      case 'feeds_10':
        return Math.min(1, state.totalFeeds / 10);
      case 'full_health':
        return Math.min(1, state.companion.health / 100);
      case 'collector_5':
        return Math.min(1, paidOwned / 5);
      default:
        return 0;
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label={t.common.back}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
          >
            {isRtl ? <ArrowRight className="h-5 w-5" /> : <ArrowLeft className="h-5 w-5" />}
          </button>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Crown className="h-5 w-5 text-amber-500" aria-hidden="true" />
              <span>{t.achievements.title}</span>
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.achievements.subtitle} ·{' '}
              <span className="tabular-nums font-semibold">
                {interpolate(t.stats.achievementsCount, {
                  unlocked: unlockedCount,
                  total: ACHIEVEMENTS.length,
                })}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {(
          [
            ['all', t.achievements.catAll],
            ['care', t.achievements.catCare],
            ['habits', t.achievements.catHabits],
            ['streaks', t.achievements.catStreaks],
            ['growth', t.achievements.catGrowth],
            ['shop', t.achievements.catShop],
          ] as const
        ).map(([cid, clabel]) => (
          <button
            key={cid}
            type="button"
            onClick={() => setCategory(cid)}
            className={`min-h-[38px] rounded-xl px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              category === cid
                ? 'bg-slate-900 dark:bg-teal-600 text-white'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {clabel}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {filtered.map((ach) => (
          <LuxBadgeCard
            key={ach.id}
            achievement={ach}
            unlockedAt={state.unlockedAchievements[ach.id]}
            language={lang}
            progressRatio={getBadgeProgress(ach.id)}
          />
        ))}
      </div>
    </div>
  );
};
