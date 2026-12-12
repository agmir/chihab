import React, {useEffect, useState} from 'react';
import {
  Check,
  Coins,
  Flame,
  Heart,
  HelpCircle,
  Minus,
  Plus,
  Snowflake,
  Sparkles,
  Trophy,
  Utensils,
  X,
} from 'lucide-react';
import {showRewardedAd} from '../ads/adService';
import {ALL_CREATURES, getEvolutionStage, xpRequiredForLevel} from '../data/catalog';
import {getDailyEncouragingMessage, interpolate, TRANSLATIONS} from '../i18n';
import type {CreatureMood, HabiPalState} from '../types/habipal';
import {formatLocalizedDate, isHabitScheduledForDate} from '../utils/date';
import {AdBannerSlot} from './AdOverlay';
import {ConfettiBurst, CozyRoomScene} from './CozyRoomScene';
import {CreatureSvg} from './CreatureSvg';

const GUIDE_DISMISSED_KEY = 'habipal_guide_dismissed_v1';

interface HomeViewProps {
  state: HabiPalState;
  todayKey: string;
  mood: CreatureMood;
  justCelebrated: boolean;
  onIncrementHabit: (habitId: string, delta?: 1 | -1) => void;
  onSelectCompanionOnHome: () => void;
  onGoToHabits: () => void;
  onGoToFoodShop: () => void;
  onClaimBonusCoins: (amount: number) => void;
  onReviveStreak: () => void;
  onDismissRevive: () => void;
  onClaimDailyMatch: (dateKey: string) => void;
  onNotifyToast: (msg: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  state,
  todayKey,
  mood,
  justCelebrated,
  onIncrementHabit,
  onSelectCompanionOnHome,
  onGoToHabits,
  onGoToFoodShop,
  onClaimBonusCoins,
  onReviveStreak,
  onDismissRevive,
  onClaimDailyMatch,
  onNotifyToast,
}) => {
  const lang = state.settings.language;
  const t = TRANSLATIONS[lang];
  const [bouncing, setBouncing] = useState(false);
  // Food button stays hidden on Home screen until user selects/taps their companion in the habitat
  const [palInteracted, setPalInteracted] = useState(false);
  const [showGuide, setShowGuide] = useState<boolean>(() => {
    try {
      return localStorage.getItem(GUIDE_DISMISSED_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const toggleGuide = (visible: boolean) => {
    setShowGuide(visible);
    try {
      if (visible) {
        localStorage.removeItem(GUIDE_DISMISSED_KEY);
      } else {
        localStorage.setItem(GUIDE_DISMISSED_KEY, '1');
      }
    } catch {
      // Ignore storage error
    }
  };

  const scheduledToday = state.habits.filter((h) => isHabitScheduledForDate(h, todayKey));
  const todayLog = state.logs[todayKey];
  const completedIds = todayLog?.completedIds ?? [];
  const stage = getEvolutionStage(state.companion.level);
  const xpNeeded = xpRequiredForLevel(state.companion.level);
  const xpPct = Math.min(100, Math.round((state.companion.xp / xpNeeded) * 100));

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? t.home.greetingMorning : hour < 18 ? t.home.greetingAfternoon : t.home.greetingEvening;

  const dailyMessage = getDailyEncouragingMessage(
    lang,
    mood,
    todayKey,
    completedIds.length,
  );

  useEffect(() => {
    if (!justCelebrated) return;
    setBouncing(true);
    const id = window.setTimeout(() => setBouncing(false), 700);
    return () => window.clearTimeout(id);
  }, [justCelebrated]);

  const handleHabitTap = (habitId: string, delta: 1 | -1 = 1) => {
    setBouncing(true);
    window.setTimeout(() => setBouncing(false), 650);
    onIncrementHabit(habitId, delta);
  };

  const handleSelectCompanionTap = () => {
    setBouncing(true);
    window.setTimeout(() => setBouncing(false), 650);
    setPalInteracted((prev) => !prev);
    onSelectCompanionOnHome();
  };

  const handleWatchCoinsAd = () => {
    showRewardedAd(() => {
      onClaimBonusCoins(35);
      onNotifyToast(t.home.bonusClaimedToast);
    });
  };

  const handleWatchReviveAd = () => {
    const prev = state.lostStreakRevivable?.previousStreak ?? 0;
    showRewardedAd(() => {
      onReviveStreak();
      onNotifyToast(interpolate(t.home.streakRevivedToast, {count: prev}));
    });
  };

  const isDarkThemeScene = state.activeTheme === 'loft' || state.activeTheme === 'twilight';

  const otherChallengers = ALL_CREATURES.filter((sp) => sp !== state.companion.species);
  const dateHash = todayKey.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const rivalSpecies = otherChallengers[dateHash % otherChallengers.length] ?? 'wolf';
  const rivalName = t.onboarding.creatures[rivalSpecies].name;
  const matchGoal = Math.max(1, Math.min(3, scheduledToday.length || 2));
  const matchDone = Math.min(matchGoal, completedIds.length);
  const matchPct = Math.round((matchDone / matchGoal) * 100);
  const matchWon = matchDone >= matchGoal;
  const matchClaimed = state.claimedMatchDates.includes(todayKey);

  const canShowFeedButton = palInteracted && state.companionChosen;

  return (
    <div className="space-y-6">
      {/* Compact Greeting & Stats Strip */}
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {formatLocalizedDate(todayKey, lang, {weekday: 'long', month: 'short', day: 'numeric'})}
          </p>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            {greeting}
          </h1>
        </div>

        <div className="flex items-center gap-4 text-sm font-semibold tabular-nums">
          <span className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
            <Flame className="h-4 w-4" aria-hidden="true" />
            <span>{interpolate(t.home.streakDays, {count: state.currentStreak})}</span>
          </span>
          {state.streakFreezes > 0 && (
            <span className="flex items-center gap-1 text-sky-600 dark:text-sky-400 text-xs font-medium">
              <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{state.streakFreezes}</span>
            </span>
          )}
          <span className="flex items-center gap-1.5 text-slate-800 dark:text-slate-100">
            <Coins className="h-4 w-4 text-amber-500" aria-hidden="true" />
            <span>{state.coins}</span>
          </span>
        </div>
      </div>

      {/* Introductory Guide FIRST on entry so visitors understand care, points & feeding before scrolling down */}
      {showGuide && (
        <div className="rounded-3xl border border-teal-200/90 dark:border-teal-900/70 bg-teal-50/80 dark:bg-teal-950/40 p-4 sm:p-5 space-y-2.5 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-teal-700 dark:text-teal-300 shrink-0" aria-hidden="true" />
              <h2 className="text-sm font-bold text-teal-950 dark:text-teal-100">
                {t.home.guideTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => toggleGuide(false)}
              aria-label={t.common.close}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-teal-700 dark:text-teal-300 hover:bg-teal-100/80 dark:hover:bg-teal-900/50 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-1.5 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
            <li>• {t.home.guideStep1}</li>
            <li>• {t.home.guideStep2}</li>
            <li>• {t.home.guideStep3}</li>
            <li>• {t.home.guideStep4}</li>
          </ul>
        </div>
      )}

      {/* Desktop 2-column split, Mobile single column */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Habitat Stage with Single Companion */}
        <div className="lg:col-span-5 space-y-4">
          <CozyRoomScene theme={state.activeTheme} activeDecor={state.activeDecor}>
            <ConfettiBurst active={justCelebrated} />

            {/* Clean Companion Header — no cluttered extra buttons */}
            <div className="flex items-start justify-between gap-2.5">
              <div className="min-w-0 flex-1">
                <p className={`text-[11px] font-semibold ${isDarkThemeScene ? 'text-teal-300' : 'text-teal-700 dark:text-teal-400'}`}>
                  {t.home.yourCompanionLabel}
                </p>
                <h2 className={`text-lg font-bold truncate ${isDarkThemeScene ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                  {state.companion.name} · {t.onboarding.creatures[state.companion.species].name}
                </h2>
                <p className={`text-xs ${isDarkThemeScene ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'}`}>
                  {t.common.level} {state.companion.level} · {t.common.stage} {stage}/5 · {t.home.moodLabel[mood]}
                </p>
              </div>
            </div>

            {/* Interactive Companion Area: tapping selects companion and reveals Food button */}
            <div className="my-2 flex flex-col items-center">
              <button
                type="button"
                onClick={handleSelectCompanionTap}
                aria-expanded={canShowFeedButton}
                aria-label={t.home.tapCompanionHint}
                className="group relative rounded-3xl p-1 transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                <CreatureSvg
                  species={state.companion.species}
                  stage={stage}
                  mood={mood}
                  equippedHat={state.companion.equippedHat}
                  equippedGlasses={state.companion.equippedGlasses}
                  equippedNeck={state.companion.equippedNeck}
                  bouncing={bouncing}
                  size={196}
                />
              </button>

              {canShowFeedButton ? (
                <button
                  type="button"
                  onClick={onGoToFoodShop}
                  className={`mt-1 min-h-[44px] inline-flex items-center gap-2 rounded-2xl px-4 text-xs font-semibold shadow-sm transition-colors ${
                    isDarkThemeScene
                      ? 'bg-teal-500 text-white hover:bg-teal-400'
                      : 'bg-teal-600 text-white hover:bg-teal-700'
                  }`}
                >
                  <Utensils className="h-4 w-4" aria-hidden="true" />
                  <span>{t.home.foodQuickBtn}</span>
                </button>
              ) : (
                <p className={`mt-1 text-[11px] font-medium ${isDarkThemeScene ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'}`}>
                  {t.home.tapCompanionHint}
                </p>
              )}
            </div>

            {/* Health & Growth XP bars */}
            <div className={`mt-2 space-y-2.5 rounded-2xl p-3.5 ${
              isDarkThemeScene
                ? 'bg-slate-950/55 border border-white/10'
                : 'bg-white/80 dark:bg-slate-900/75 border border-slate-200/60 dark:border-slate-800'
            }`}>
              <div>
                <div className="flex items-center justify-between text-xs font-medium mb-1">
                  <span className={`flex items-center gap-1 ${isDarkThemeScene ? 'text-slate-200' : 'text-slate-700 dark:text-slate-200'}`}>
                    <Heart className="h-3.5 w-3.5 text-rose-500" aria-hidden="true" />
                    {t.home.health}
                  </span>
                  <span className={`tabular-nums ${isDarkThemeScene ? 'text-slate-200' : 'text-slate-700 dark:text-slate-200'}`}>
                    {state.companion.health}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/70 dark:bg-slate-700">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                    style={{width: `${state.companion.health}%`}}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-medium mb-1">
                  <span className={isDarkThemeScene ? 'text-slate-200' : 'text-slate-700 dark:text-slate-200'}>
                    {t.common.xp}
                  </span>
                  <span className={`tabular-nums ${isDarkThemeScene ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'}`}>
                    {state.companion.xp} / {xpNeeded}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/70 dark:bg-slate-700">
                  <div
                    className="h-full rounded-full bg-teal-500 transition-all duration-300"
                    style={{width: `${xpPct}%`}}
                  />
                </div>
              </div>
            </div>
          </CozyRoomScene>

          {/* Daily Care Note */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="text-xs font-semibold text-teal-700 dark:text-teal-400">
              {interpolate(t.home.dailyNoteTitle, {name: state.companion.name})}
            </div>
            <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              “{dailyMessage}”
            </p>
          </div>

          {/* Daily Care Challenge */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-teal-700 dark:text-teal-400">
                <Trophy className="h-4 w-4 text-amber-500" aria-hidden="true" />
                <span>{t.home.matchTitle}</span>
              </div>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                {interpolate(t.home.matchProgress, {done: matchDone, goal: matchGoal})}
              </span>
            </div>

            <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {interpolate(t.home.matchDesc, {goal: matchGoal, rival: rivalName})}
            </p>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-teal-500 transition-all duration-300"
                style={{width: `${matchPct}%`}}
              />
            </div>

            {matchWon && (
              <div className="mt-3">
                {matchClaimed ? (
                  <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    {t.home.matchClaimed}
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      onClaimDailyMatch(todayKey);
                      onNotifyToast(t.home.matchClaimToast);
                    }}
                    className="min-h-[44px] w-full rounded-xl bg-teal-600 px-4 text-xs font-semibold text-white hover:bg-teal-700 transition-colors"
                  >
                    {t.home.matchClaim}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Lost Streak Gentle Revive Card */}
          {state.lostStreakRevivable && !state.lostStreakRevivable.revived && (
            <div className="rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {t.home.reviveTitle}
              </h3>
              <p className="mt-1 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {interpolate(t.home.reviveBody, {count: state.lostStreakRevivable.previousStreak})}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleWatchReviveAd}
                  className="min-h-[44px] rounded-xl bg-teal-600 px-4 text-xs font-semibold text-white hover:bg-teal-700"
                >
                  {interpolate(t.home.reviveCta, {count: state.lostStreakRevivable.previousStreak})}
                </button>
                <button
                  type="button"
                  onClick={onDismissRevive}
                  className="min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 px-4 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800"
                >
                  {t.home.reviveDismiss}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right: Today's Companion Care Checklist & Guide */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {t.home.todaysHabits}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {interpolate(t.home.todayProgress, {
                  done: completedIds.length,
                  total: scheduledToday.length,
                })}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => toggleGuide(!showGuide)}
                aria-label={t.home.guideTitle}
                aria-expanded={showGuide}
                className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border transition-colors ${
                  showGuide
                    ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <HelpCircle className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onGoToHabits}
                className="min-h-[44px] flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <Plus className="h-4 w-4" />
                {t.home.addHabitCta}
              </button>
            </div>
          </div>

          {scheduledToday.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center">
              <p className="text-base font-semibold text-slate-800 dark:text-slate-100">
                {t.home.emptyHabitsTitle}
              </p>
              <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                {t.home.emptyHabitsBody}
              </p>
              <button
                type="button"
                onClick={onGoToHabits}
                className="mt-5 min-h-[44px] rounded-2xl bg-teal-600 px-5 text-sm font-semibold text-white hover:bg-teal-700"
              >
                {t.home.addHabitCta}
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {scheduledToday.map((habit) => {
                const count = todayLog?.progress[habit.id] ?? 0;
                const isDone = count >= habit.targetCount;
                const pct = Math.min(100, Math.round((count / habit.targetCount) * 100));

                const actionSubtitle = isDone
                  ? t.home.habitActionDone
                  : habit.targetCount > 1
                    ? interpolate(t.home.habitActionMulti, {
                        current: count,
                        target: habit.targetCount,
                      })
                    : t.home.habitActionSingle;

                return (
                  <div
                    key={habit.id}
                    className={`rounded-2xl border transition-colors ${
                      isDone
                        ? 'border-teal-200 dark:border-teal-900/70 bg-teal-50/50 dark:bg-teal-950/30'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-3 p-3.5">
                      <button
                        type="button"
                        onClick={() => handleHabitTap(habit.id, 1)}
                        className="flex flex-1 min-h-[44px] items-center gap-3 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-xl"
                        aria-pressed={isDone}
                      >
                        <span
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-lg transition-transform ${
                            isDone ? 'animate-check-pop' : ''
                          }`}
                          style={{backgroundColor: `${habit.color}18`}}
                          aria-hidden="true"
                        >
                          {habit.emoji}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div
                            className={`text-sm font-semibold truncate ${
                              isDone
                                ? 'text-teal-900 dark:text-teal-100 line-through decoration-teal-500/60'
                                : 'text-slate-900 dark:text-slate-100'
                            }`}
                          >
                            {habit.title}
                          </div>
                          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                            {actionSubtitle}
                            {habit.reminderTime ? ` · ${habit.reminderTime}` : ''}
                          </div>
                        </div>
                      </button>

                      {habit.targetCount > 1 && count > 0 && (
                        <button
                          type="button"
                          onClick={() => handleHabitTap(habit.id, -1)}
                          aria-label={t.common.back}
                          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => handleHabitTap(habit.id, 1)}
                        aria-label={habit.title}
                        className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-2xl border transition-all ${
                          isDone
                            ? 'border-teal-600 bg-teal-600 text-white animate-check-pop'
                            : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-400 dark:text-slate-300 hover:border-teal-500 hover:text-teal-600'
                        }`}
                      >
                        {habit.targetCount > 1 && !isDone ? (
                          <Plus className="h-5 w-5" />
                        ) : (
                          <Check className="h-5 w-5" />
                        )}
                      </button>
                    </div>

                    {habit.targetCount > 1 && (
                      <div className="px-3.5 pb-3">
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{width: `${pct}%`, backgroundColor: habit.color}}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Optional rewarded bonus coins card */}
          {!state.settings.removeAdsPurchased && (
            <div className="pt-2">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                <div className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300 flex-1 min-w-[200px]">
                  <Sparkles className="h-4 w-4 text-amber-500 shrink-0" aria-hidden="true" />
                  <span>{t.home.bonusDesc}</span>
                </div>
                <button
                  type="button"
                  onClick={handleWatchCoinsAd}
                  className="min-h-[44px] rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 px-4 text-xs font-semibold text-amber-900 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-900/50 whitespace-nowrap"
                >
                  {t.home.bonusCta}
                </button>
              </div>
            </div>
          )}

          <AdBannerSlot language={lang} />
        </div>
      </div>
    </div>
  );
};
