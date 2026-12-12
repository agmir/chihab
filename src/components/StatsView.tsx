import React, {useMemo, useState} from 'react';
import {Award, ChevronLeft, ChevronRight, Crown, Flame, TrendingUp} from 'lucide-react';
import {ACHIEVEMENTS, FREE_DEFAULT_OWNED_ITEMS} from '../data/catalog';
import {getLanguageDirection, interpolate, TRANSLATIONS} from '../i18n';
import type {HabiPalState} from '../types/habipal';
import {
  formatLocalizedDate,
  formatWeekdayNarrow,
  getLastNDays,
  getWeekDates,
  isHabitScheduledForDate,
} from '../utils/date';
import {AdBannerSlot} from './AdOverlay';
import {LuxBadgeCard} from './LuxBadgeCard';

interface StatsViewProps {
  state: HabiPalState;
  todayKey: string;
  onOpenAchievements: () => void;
}

export const StatsView: React.FC<StatsViewProps> = ({
  state,
  todayKey,
  onOpenAchievements,
}) => {
  const lang = state.settings.language;
  const t = TRANSLATIONS[lang];
  const isRtl = getLanguageDirection(lang) === 'rtl';
  const [badgeFilter, setBadgeFilter] = useState<'featured' | 'unlocked' | 'upcoming'>('featured');

  const weekDates = useMemo(
    () => getWeekDates(todayKey, state.settings.weekStart),
    [todayKey, state.settings.weekStart],
  );

  const last30Dates = useMemo(() => getLastNDays(todayKey, 30), [todayKey]);
  const heatmapDates = useMemo(() => getLastNDays(todayKey, 84), [todayKey]);

  const getDayRatio = (dateKey: string) => {
    const log = state.logs[dateKey];
    const done = log?.completedIds?.length ?? 0;
    const scheduled =
      log?.scheduledCount ?? state.habits.filter((h) => isHabitScheduledForDate(h, dateKey)).length;
    if (scheduled === 0) return {done, scheduled: 0, ratio: 0};
    return {done, scheduled, ratio: Math.min(1, done / scheduled)};
  };

  const rate30 = useMemo(() => {
    let totalDone = 0;
    let totalSched = 0;
    for (const d of last30Dates) {
      const info = getDayRatio(d);
      totalDone += info.done;
      totalSched += info.scheduled;
    }
    if (totalSched === 0) return 0;
    return Math.round((totalDone / totalSched) * 100);
  }, [last30Dates, state.logs, state.habits]);

  const unlockedCount = Object.keys(state.unlockedAchievements).length;
  const badgePct = Math.round((unlockedCount / ACHIEVEMENTS.length) * 100);

  const rankTier =
    unlockedCount >= 18
      ? t.stats.rankDiamond
      : unlockedCount >= 10
        ? t.stats.rankGold
        : unlockedCount >= 4
          ? t.stats.rankSilver
          : t.stats.rankBronze;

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

  const showcasedBadges = useMemo(() => {
    const unlocked = ACHIEVEMENTS.filter((a) => Boolean(state.unlockedAchievements[a.id]));
    const locked = ACHIEVEMENTS.filter((a) => !state.unlockedAchievements[a.id]).sort(
      (a, b) => getBadgeProgress(b.id) - getBadgeProgress(a.id),
    );
    if (badgeFilter === 'unlocked') return unlocked.slice(0, 6);
    if (badgeFilter === 'upcoming') return locked.slice(0, 6);
    return [...unlocked.slice(-3).reverse(), ...locked.slice(0, 6)].slice(0, 6);
  }, [badgeFilter, state]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{t.stats.title}</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t.stats.subtitle}</p>
      </div>

      {/* 4 KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.stats.currentStreak}
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5 text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            <Flame className="h-5 w-5 text-amber-500 self-center" aria-hidden="true" />
            <span>{state.currentStreak}</span>
            <span className="text-xs font-medium text-slate-500">{t.common.days}</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.stats.bestStreak}
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5 text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            <span>{state.bestStreak}</span>
            <span className="text-xs font-medium text-slate-500">{t.common.days}</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.stats.completionRate}
          </div>
          <div className="mt-1.5 flex items-baseline gap-1 text-2xl font-bold text-teal-600 dark:text-teal-400 tabular-nums">
            <span>{rate30}%</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.stats.totalDone}
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5 text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            <TrendingUp className="h-5 w-5 text-emerald-500 self-center" aria-hidden="true" />
            <span>{state.totalHabitsCompleted}</span>
          </div>
        </div>
      </div>

      {/* Luxurious Prestigious Badges & Trophy Showcase */}
      <section className="relative overflow-hidden rounded-3xl border border-amber-300/70 dark:border-amber-700/50 bg-gradient-to-br from-amber-50/80 via-white to-teal-50/40 dark:from-slate-900 dark:via-slate-900 dark:to-amber-950/20 p-5 sm:p-6 space-y-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-white shadow-md">
              <Crown className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-300">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{rankTier}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {interpolate(t.stats.achievementsCount, {
                    unlocked: unlockedCount,
                    total: ACHIEVEMENTS.length,
                  })}
                </span>
              </div>
              <h2 className="mt-0.5 text-lg font-bold text-slate-900 dark:text-white">
                {t.stats.achievementsBanner}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenAchievements}
            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-2xl bg-slate-900 dark:bg-amber-500 px-4 text-xs font-semibold text-white dark:text-slate-950 hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            <span>{t.stats.viewAllBadges}</span>
            {isRtl ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </button>
        </div>

        {/* Metallic Collection Progress Bar */}
        <div>
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5 tabular-nums">
            <span>{t.stats.trophyProgressLabel}</span>
            <span>{badgePct}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-amber-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-teal-500 transition-all duration-500"
              style={{width: `${Math.max(4, badgePct)}%`}}
            />
          </div>
        </div>

        {/* Showcase Filter Controls */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/80 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700 w-fit">
          {(
            [
              ['featured', t.stats.filterFeatured],
              ['unlocked', t.stats.filterUnlocked],
              ['upcoming', t.stats.filterUpcoming],
            ] as const
          ).map(([fid, flabel]) => (
            <button
              key={fid}
              type="button"
              onClick={() => setBadgeFilter(fid)}
              className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition-colors ${
                badgeFilter === fid
                  ? 'bg-slate-900 dark:bg-teal-600 text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {flabel}
            </button>
          ))}
        </div>

        {/* Sculpted Medal Cards */}
        {showcasedBadges.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-amber-300/70 dark:border-amber-800/60 bg-white/70 dark:bg-slate-900/50 p-5 text-center text-xs text-slate-600 dark:text-slate-300">
            {t.stats.emptyBadgesHint}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {showcasedBadges.map((ach) => (
              <LuxBadgeCard
                key={ach.id}
                achievement={ach}
                unlockedAt={state.unlockedAchievements[ach.id]}
                language={lang}
                progressRatio={getBadgeProgress(ach.id)}
                compact
              />
            ))}
          </div>
        )}
      </section>

      {state.totalHabitsCompleted === 0 && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 text-center text-sm text-slate-600 dark:text-slate-300">
          {t.stats.emptyStats}
        </div>
      )}

      {/* Charts grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Weekly Pure SVG/CSS Bar Chart */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t.stats.weeklyTitle}
          </h2>
          <div className="mt-5 grid grid-cols-7 gap-2 items-end h-36">
            {weekDates.map((d) => {
              const {done, ratio} = getDayRatio(d);
              const pct = Math.max(done > 0 ? 14 : 4, Math.round(ratio * 100));
              const isToday = d === todayKey;
              return (
                <div key={d} className="flex flex-col items-center gap-1.5 h-full justify-end">
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                    {done}
                  </span>
                  <div className="w-full max-w-[30px] h-24 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-end overflow-hidden">
                    <div
                      className={`w-full rounded-xl transition-all duration-300 ${
                        done > 0 ? 'bg-teal-500' : 'bg-slate-200 dark:bg-slate-700'
                      }`}
                      style={{height: `${pct}%`}}
                    />
                  </div>
                  <span
                    className={`text-[11px] font-semibold ${
                      isToday
                        ? 'text-teal-600 dark:text-teal-400'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {formatWeekdayNarrow(d, lang)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Monthly 30-day Pure SVG Chart */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t.stats.monthlyTitle}
          </h2>
          <div className="mt-5">
            <svg viewBox="0 0 300 100" className="w-full h-32" role="img" aria-label={t.stats.monthlyTitle}>
              {last30Dates.map((d, idx) => {
                const {ratio, done} = getDayRatio(d);
                const h = Math.max(done > 0 ? 12 : 4, Math.round(ratio * 84));
                const x = idx * 10 + 1.5;
                const y = 94 - h;
                return (
                  <rect
                    key={d}
                    x={x}
                    y={y}
                    width="7"
                    height={h}
                    rx="3"
                    fill={done > 0 ? '#0D9488' : '#CBD5E1'}
                    opacity={done > 0 ? 0.35 + ratio * 0.65 : 0.4}
                  >
                    <title>{`${formatLocalizedDate(d, lang)}: ${done}`}</title>
                  </rect>
                );
              })}
            </svg>
            <div className="mt-1 flex justify-between text-[11px] text-slate-400 tabular-nums">
              <span>{formatLocalizedDate(last30Dates[0], lang)}</span>
              <span>{formatLocalizedDate(last30Dates[last30Dates.length - 1], lang)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 12-week Calendar Heatmap */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t.stats.heatmapTitle}
          </h2>
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
            <span>{t.stats.less}</span>
            <span className="h-3 w-3 rounded-sm bg-slate-100 dark:bg-slate-800" />
            <span className="h-3 w-3 rounded-sm bg-teal-200 dark:bg-teal-900" />
            <span className="h-3 w-3 rounded-sm bg-teal-400 dark:bg-teal-700" />
            <span className="h-3 w-3 rounded-sm bg-teal-600 dark:bg-teal-500" />
            <span>{t.stats.more}</span>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto pb-1">
          <div className="grid grid-flow-col grid-rows-7 gap-1.5 min-w-[460px]">
            {heatmapDates.map((d) => {
              const {done, ratio} = getDayRatio(d);
              const colorClass =
                done === 0
                  ? 'bg-slate-100 dark:bg-slate-800'
                  : ratio < 0.45
                    ? 'bg-teal-200 dark:bg-teal-900'
                    : ratio < 0.85
                      ? 'bg-teal-400 dark:bg-teal-700'
                      : 'bg-teal-600 dark:bg-teal-500';
              return (
                <div
                  key={d}
                  title={`${formatLocalizedDate(d, lang)}: ${done}`}
                  className={`h-4 w-4 rounded-sm ${colorClass}`}
                />
              );
            })}
          </div>
        </div>
      </div>

      <AdBannerSlot language={lang} />
    </div>
  );
};
