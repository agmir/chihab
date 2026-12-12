import {useCallback, useEffect, useRef, useState} from 'react';
import {
  evaluateUnlockedAchievements,
  FREE_DEFAULT_OWNED_ITEMS,
  getEvolutionStage,
  HABIT_TEMPLATES,
  SHOP_ITEMS,
  xpRequiredForLevel,
} from '../data/catalog';
import {
  detectDeviceLanguage,
  ensureLanguageLoaded,
  getLanguageDirection,
  subscribeI18n,
  TRANSLATIONS,
} from '../i18n';
import type {
  AdConsentState,
  AppSettings,
  CreatureMood,
  CreatureSpecies,
  DailyLog,
  Habit,
  HabiPalState,
  LanguageCode,
  RoomThemeId,
} from '../types/habipal';
import {
  addDays,
  getDaysBetween,
  getLocalDateKey,
  isHabitScheduledForDate,
} from '../utils/date';
import {playGentleSound, triggerHaptic} from '../utils/sound';

const STORAGE_KEY = 'habipal_state_v1';

export interface ProgressEvent {
  leveledUpTo?: number;
  evolvedToStage?: number;
  unlockedBadges: string[];
  justCompletedHabit?: boolean;
}

function createInitialState(): HabiPalState {
  const today = getLocalDateKey();
  const lang = detectDeviceLanguage();
  const defaultNames: Record<LanguageCode, string> = {
    en: 'Simba',
    ar: 'شبل',
    es: 'Leoncito',
    fr: 'Lionceau',
    de: 'Leo',
    it: 'Leone',
    pt: 'Leãozinho',
    ru: 'Симба',
    tr: 'Aslan',
    id: 'Singa',
    hi: 'सिंबा',
    zh: '小狮',
    ja: 'レオ',
    ko: '심바',
    ur: 'شیر',
  };
  return {
    version: 2,
    onboardingCompleted: false,
    companionChosen: false,
    installedAt: new Date().toISOString(),
    lastActiveDate: today,
    lastBackupAt: null,
    coins: 40,
    streakFreezes: 1,
    currentStreak: 0,
    bestStreak: 0,
    lostStreakRevivable: null,
    totalHabitsCompleted: 0,
    totalFeeds: 0,
    companion: {
      species: 'lion',
      name: defaultNames[lang] ?? 'Simba',
      xp: 0,
      level: 1,
      health: 80,
      lastFedAt: null,
      equippedHat: null,
      equippedGlasses: null,
      equippedNeck: null,
    },
    unlockedCreatures: ['lion'],
    ownedItems: [...FREE_DEFAULT_OWNED_ITEMS],
    activeTheme: 'meadow',
    activeDecor: [],
    habits: [],
    logs: {},
    unlockedAchievements: {},
    claimedMatchDates: [],
    consent: {
      decided: false,
      personalizedAds: false,
      updatedAt: null,
    },
    settings: {
      language: lang,
      theme: 'system',
      weekStart: lang === 'ar' || lang === 'ur' ? 'saturday' : 'monday',
      soundEnabled: false,
      hapticsEnabled: true,
      notificationsEnabled: false,
      removeAdsPurchased: false,
    },
  };
}

function reconcileRollover(rawState: HabiPalState, todayKey: string): HabiPalState {
  if (!rawState.lastActiveDate || rawState.lastActiveDate === todayKey) {
    return rawState;
  }

  const daysDiff = getDaysBetween(rawState.lastActiveDate, todayKey);
  if (daysDiff <= 0) {
    return {...rawState, lastActiveDate: todayKey};
  }

  let health = rawState.companion.health;
  let currentStreak = rawState.currentStreak;
  let streakFreezes = rawState.streakFreezes;
  let lostStreakRevivable = rawState.lostStreakRevivable;

  const steps = Math.min(daysDiff, 60);
  for (let i = 0; i < steps; i++) {
    const checkDate = addDays(rawState.lastActiveDate, i);
    const scheduled = rawState.habits.filter((h) => isHabitScheduledForDate(h, checkDate));
    if (scheduled.length === 0) continue;

    const log = rawState.logs[checkDate];
    const doneCount = log?.completedIds?.length ?? 0;

    if (doneCount === 0) {
      health = Math.max(25, health - 10);
      if (currentStreak > 0) {
        if (streakFreezes > 0) {
          streakFreezes -= 1;
        } else {
          if (currentStreak >= 2) {
            lostStreakRevivable = {
              previousStreak: currentStreak,
              lostOnDate: checkDate,
              revived: false,
            };
          }
          currentStreak = 0;
        }
      }
    }
  }

  return {
    ...rawState,
    lastActiveDate: todayKey,
    streakFreezes,
    currentStreak,
    lostStreakRevivable,
    companion: {
      ...rawState.companion,
      health,
    },
  };
}

function normalizeParsedState(parsed: Partial<HabiPalState>): HabiPalState {
  const base = createInitialState();
  const rawTheme = (parsed.activeTheme as string | undefined) ?? 'meadow';
  const migratedTheme: RoomThemeId =
    rawTheme === 'sakura'
      ? 'blossom'
      : rawTheme === 'lantern'
        ? 'twilight'
        : (rawTheme as RoomThemeId);

  const rawOwned = Array.isArray(parsed.ownedItems) ? parsed.ownedItems : [];
  const migratedOwned = Array.from(
    new Set([
      ...FREE_DEFAULT_OWNED_ITEMS,
      ...rawOwned.map((id) =>
        id === 'theme_sakura' ? 'theme_blossom' : id === 'theme_lantern' ? 'theme_twilight' : id,
      ),
    ]),
  );

  return {
    ...base,
    ...parsed,
    version: 2,
    companionChosen:
      typeof parsed.companionChosen === 'boolean'
        ? parsed.companionChosen
        : Boolean(parsed.onboardingCompleted),
    lastBackupAt: parsed.lastBackupAt ?? null,
    activeTheme: migratedTheme,
    activeDecor: Array.isArray(parsed.activeDecor) ? parsed.activeDecor : [],
    companion: {...base.companion, ...parsed.companion},
    consent: {...base.consent, ...parsed.consent},
    settings: {...base.settings, ...parsed.settings},
    habits: Array.isArray(parsed.habits)
      ? parsed.habits
          .filter(
            (h) =>
              h &&
              typeof h.title === 'string' &&
              !/(\bread(ing)?\b|\bstudy(ing)?\b|\bbook(s)?\b|قراءة|اقرأ|كتب|كتاب|مطالعة|مكتبة|دراسة|📚|📖)/i.test(
                `${h.title} ${h.emoji ?? ''} ${h.id ?? ''}`,
              ),
          )
          .map((h) => ({...h, category: 'care' as const}))
      : [],
    logs: parsed.logs && typeof parsed.logs === 'object' ? parsed.logs : {},
    unlockedCreatures: Array.isArray(parsed.unlockedCreatures)
      ? parsed.unlockedCreatures
      : [parsed.companion?.species || 'lion'],
    ownedItems: migratedOwned,
    unlockedAchievements:
      parsed.unlockedAchievements && typeof parsed.unlockedAchievements === 'object'
        ? parsed.unlockedAchievements
        : {},
    claimedMatchDates: Array.isArray(parsed.claimedMatchDates) ? parsed.claimedMatchDates : [],
  };
}

function loadState(): HabiPalState {
  const today = getLocalDateKey();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<HabiPalState>;
    if (!parsed || typeof parsed !== 'object' || !parsed.companion || !parsed.settings) {
      return createInitialState();
    }
    return reconcileRollover(normalizeParsedState(parsed), today);
  } catch {
    return createInitialState();
  }
}

function persistState(state: HabiPalState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Gracefully handle quota or private mode errors
  }
}

export function computeCompanionMood(state: HabiPalState, todayKey: string): CreatureMood {
  const todayHabits = state.habits.filter((h) => isHabitScheduledForDate(h, todayKey));
  const todayLog = state.logs[todayKey];
  const doneToday = todayLog?.completedIds?.length ?? 0;

  const hour = new Date().getHours();
  if (state.companion.health < 45) {
    return 'sad';
  }
  if (doneToday > 0) {
    if ((hour >= 22 || hour < 5) && todayHabits.length > 0 && doneToday >= todayHabits.length) {
      return 'sleepy';
    }
    return 'happy';
  }
  if (hour >= 21 || hour < 5) {
    return 'sleepy';
  }
  const yesterdayLog = state.logs[addDays(todayKey, -1)];
  if (
    state.onboardingCompleted &&
    state.habits.length > 0 &&
    (!yesterdayLog || yesterdayLog.completedIds.length === 0)
  ) {
    const daysSinceInstalled = getDaysBetween(state.installedAt.slice(0, 10), todayKey);
    if (daysSinceInstalled >= 1 && state.companion.health < 65) {
      return 'sad';
    }
  }
  return 'neutral';
}

export function useHabiPalStore() {
  const [state, setState] = useState<HabiPalState>(() => loadState());
  const [todayKey, setTodayKey] = useState<string>(() => getLocalDateKey());
  const [lastEvent, setLastEvent] = useState<ProgressEvent | null>(null);
  const [, setI18nTick] = useState(0);
  const stateRef = useRef<HabiPalState>(state);
  stateRef.current = state;

  useEffect(() => subscribeI18n(() => setI18nTick((n) => n + 1)), []);

  useEffect(() => {
    stateRef.current = state;
    persistState(state);
  }, [state]);

  useEffect(() => {
    const lang = state.settings.language;
    document.documentElement.lang = lang;
    document.documentElement.dir = getLanguageDirection(lang);
    void ensureLanguageLoaded(lang);
  }, [state.settings.language]);

  useEffect(() => {
    const root = document.documentElement;
    const applyTheme = () => {
      const pref = state.settings.theme;
      const systemDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
      const shouldDark = pref === 'dark' || (pref === 'system' && systemDark);
      root.classList.toggle('dark', shouldDark);
    };
    applyTheme();
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    mq?.addEventListener?.('change', applyTheme);
    return () => mq?.removeEventListener?.('change', applyTheme);
  }, [state.settings.theme]);

  useEffect(() => {
    const checkRollover = () => {
      const currentKey = getLocalDateKey();
      if (currentKey !== todayKey) {
        setTodayKey(currentKey);
        setState((prev) => reconcileRollover(prev, currentKey));
      } else {
        setState((prev) =>
          prev.lastActiveDate !== currentKey ? reconcileRollover(prev, currentKey) : prev,
        );
      }
    };

    const interval = window.setInterval(checkRollover, 30000);
    window.addEventListener('focus', checkRollover);
    document.addEventListener('visibilitychange', checkRollover);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener('focus', checkRollover);
      document.removeEventListener('visibilitychange', checkRollover);
    };
  }, [todayKey]);

  const setConsent = useCallback((personalizedAds: boolean) => {
    setState((prev) => ({
      ...prev,
      consent: {
        decided: true,
        personalizedAds,
        updatedAt: new Date().toISOString(),
      },
    }));
  }, []);

  const completeOnboarding = useCallback(
    (species: CreatureSpecies, name: string, templateIds: string[]) => {
      const today = getLocalDateKey();
      setState((prev) => {
        const lang = prev.settings.language;
        const dict = TRANSLATIONS[lang];
        const createdHabits: Habit[] = templateIds
          .map((tid) => HABIT_TEMPLATES.find((t) => t.id === tid))
          .filter((t): t is NonNullable<typeof t> => Boolean(t))
          .map((t, idx) => ({
            id: `habit_${Date.now()}_${idx}`,
            title: dict.habits.templates[t.id as keyof typeof dict.habits.templates] || t.id,
            emoji: t.emoji,
            color: t.color,
            frequency: 'daily',
            selectedDays: [0, 1, 2, 3, 4, 5, 6],
            targetCount: t.targetCount,
            category: 'care',
            createdAt: today,
          }));

        return {
          ...prev,
          onboardingCompleted: true,
          companionChosen: true,
          lastActiveDate: today,
          unlockedCreatures: Array.from(new Set([...prev.unlockedCreatures, species])),
          companion: {
            ...prev.companion,
            species,
            name: name.trim() || dict.onboarding.creatures[species].name,
          },
          habits: createdHabits,
        };
      });
    },
    [],
  );

  const markCompanionSelected = useCallback(() => {
    setState((prev) => (prev.companionChosen ? prev : {...prev, companionChosen: true}));
  }, []);

  const incrementHabit = useCallback((habitId: string, delta: 1 | -1 = 1) => {
    const currentToday = getLocalDateKey();
    const reconciled = reconcileRollover(stateRef.current, currentToday);
    const habit = reconciled.habits.find((h) => h.id === habitId);
    if (!habit) return;

    const scheduledToday = reconciled.habits.filter((h) => isHabitScheduledForDate(h, currentToday));
    const existingLog: DailyLog = reconciled.logs[currentToday] ?? {
      date: currentToday,
      progress: {},
      completedIds: [],
      scheduledCount: scheduledToday.length,
      xpEarned: 0,
      coinsEarned: 0,
    };

    const currentCount = existingLog.progress[habitId] ?? 0;
    let nextCount = currentCount;
    if (habit.targetCount === 1) {
      nextCount = delta === 1 ? (currentCount >= 1 ? 0 : 1) : 0;
    } else {
      nextCount = Math.max(0, Math.min(habit.targetCount, currentCount + delta));
    }

    if (nextCount === currentCount) return;

    const wasComplete = currentCount >= habit.targetCount;
    const isNowComplete = nextCount >= habit.targetCount;
    const nextProgress = {...existingLog.progress, [habitId]: nextCount};
    const nextCompletedIds = isNowComplete
      ? Array.from(new Set([...existingLog.completedIds, habitId]))
      : existingLog.completedIds.filter((id) => id !== habitId);

    let xp = reconciled.companion.xp;
    let level = reconciled.companion.level;
    let health = reconciled.companion.health;
    let coins = reconciled.coins;
    let totalHabitsCompleted = reconciled.totalHabitsCompleted;
    let currentStreak = reconciled.currentStreak;
    let bestStreak = reconciled.bestStreak;
    let xpDelta = 0;
    let coinsDelta = 0;

    const prevStage = getEvolutionStage(level);

    if (!wasComplete && isNowComplete) {
      xpDelta = 15;
      coinsDelta = 10;
      totalHabitsCompleted += 1;
      health = Math.min(100, health + 8);

      const allDone =
        scheduledToday.length > 0 &&
        scheduledToday.every((h) => nextCompletedIds.includes(h.id));
      if (allDone) {
        xpDelta += 12;
        coinsDelta += 10;
      }

      if (existingLog.completedIds.length === 0 && nextCompletedIds.length > 0) {
        currentStreak += 1;
        bestStreak = Math.max(bestStreak, currentStreak);
      }
    } else if (wasComplete && !isNowComplete) {
      xpDelta = -10;
      coinsDelta = -10;
      totalHabitsCompleted = Math.max(0, totalHabitsCompleted - 1);
      if (existingLog.completedIds.length > 0 && nextCompletedIds.length === 0) {
        currentStreak = Math.max(0, currentStreak - 1);
      }
    } else if (delta > 0) {
      xpDelta = 2;
      health = Math.min(100, health + 1);
    }

    xp = Math.max(0, xp + xpDelta);
    coins = Math.max(0, coins + coinsDelta);

    let leveledUpTo: number | undefined;
    while (xp >= xpRequiredForLevel(level)) {
      xp -= xpRequiredForLevel(level);
      level += 1;
      leveledUpTo = level;
    }
    const nextStage = getEvolutionStage(level);
    const evolvedToStage = nextStage > prevStage ? nextStage : undefined;

    const nextLog: DailyLog = {
      date: currentToday,
      progress: nextProgress,
      completedIds: nextCompletedIds,
      scheduledCount: scheduledToday.length,
      xpEarned: Math.max(0, existingLog.xpEarned + xpDelta),
      coinsEarned: Math.max(0, existingLog.coinsEarned + coinsDelta),
    };

    const draftState: HabiPalState = {
      ...reconciled,
      coins,
      currentStreak,
      bestStreak,
      totalHabitsCompleted,
      lostStreakRevivable: nextCompletedIds.length > 0 ? null : reconciled.lostStreakRevivable,
      companion: {
        ...reconciled.companion,
        xp,
        level,
        health,
      },
      logs: {
        ...reconciled.logs,
        [currentToday]: nextLog,
      },
    };

    const todayPerfect =
      scheduledToday.length > 0 &&
      scheduledToday.every((h) => nextCompletedIds.includes(h.id));
    const newlyUnlocked = evaluateUnlockedAchievements(draftState, todayPerfect);

    if (newlyUnlocked.length > 0) {
      const nowIso = new Date().toISOString();
      const updatedAch = {...draftState.unlockedAchievements};
      let badgeCoins = 0;
      for (const bid of newlyUnlocked) {
        updatedAch[bid] = nowIso;
        badgeCoins += 20;
      }
      draftState.unlockedAchievements = updatedAch;
      draftState.coins += badgeCoins;
    }

    const eventOutput: ProgressEvent = {
      leveledUpTo,
      evolvedToStage,
      unlockedBadges: newlyUnlocked,
      justCompletedHabit: !wasComplete && isNowComplete,
    };

    if (leveledUpTo) {
      playGentleSound('levelUp', reconciled.settings.soundEnabled);
      triggerHaptic(reconciled.settings.hapticsEnabled, [18, 40, 24]);
    } else if (newlyUnlocked.length > 0) {
      playGentleSound('badge', reconciled.settings.soundEnabled);
      triggerHaptic(reconciled.settings.hapticsEnabled, [16, 30, 16]);
    } else if (!wasComplete && isNowComplete) {
      playGentleSound('check', reconciled.settings.soundEnabled);
      triggerHaptic(reconciled.settings.hapticsEnabled, 16);
    } else if (delta > 0) {
      playGentleSound('tap', reconciled.settings.soundEnabled);
      triggerHaptic(reconciled.settings.hapticsEnabled, 10);
    }

    stateRef.current = draftState;
    setState(draftState);
    setLastEvent(eventOutput);
  }, []);

  const addHabit = useCallback((input: Omit<Habit, 'id' | 'createdAt'>) => {
    const today = getLocalDateKey();
    setState((prev) => ({
      ...prev,
      habits: [
        ...prev.habits,
        {
          ...input,
          category: 'care',
          id: `habit_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          createdAt: today,
        },
      ],
    }));
  }, []);

  const updateHabit = useCallback((habitId: string, patch: Partial<Habit>) => {
    setState((prev) => ({
      ...prev,
      habits: prev.habits.map((h) => (h.id === habitId ? {...h, ...patch} : h)),
    }));
  }, []);

  const deleteHabit = useCallback((habitId: string) => {
    setState((prev) => ({
      ...prev,
      habits: prev.habits.filter((h) => h.id !== habitId),
    }));
  }, []);

  const buyOrUseShopItem = useCallback(
    (
      itemId: string,
    ): {
      ok: boolean;
      action:
        | 'bought'
        | 'fed'
        | 'equipped'
        | 'unequipped'
        | 'themed'
        | 'placed'
        | 'removed_decor'
        | 'insufficient';
    } => {
      const item = SHOP_ITEMS.find((i) => i.id === itemId);
      if (!item) return {ok: false, action: 'insufficient'};

      const prev = stateRef.current;
      const isOwned = prev.ownedItems.includes(itemId) || item.price === 0;

      // Food items are consumable on each purchase
      if (item.category === 'food') {
        if (prev.coins < item.price) {
          return {ok: false, action: 'insufficient'};
        }
        let xp = prev.companion.xp + (item.xpBoost ?? 10);
        let level = prev.companion.level;
        const prevStage = getEvolutionStage(level);
        let leveledUpTo: number | undefined;
        while (xp >= xpRequiredForLevel(level)) {
          xp -= xpRequiredForLevel(level);
          level += 1;
          leveledUpTo = level;
        }
        const nextStage = getEvolutionStage(level);

        const next: HabiPalState = {
          ...prev,
          coins: prev.coins - item.price,
          totalFeeds: prev.totalFeeds + 1,
          companion: {
            ...prev.companion,
            xp,
            level,
            health: Math.min(100, prev.companion.health + (item.healthBoost ?? 15)),
            lastFedAt: new Date().toISOString(),
          },
        };
        const unlocked = evaluateUnlockedAchievements(next, false);
        if (unlocked.length > 0) {
          const nowIso = new Date().toISOString();
          const map = {...next.unlockedAchievements};
          unlocked.forEach((b) => {
            map[b] = nowIso;
            next.coins += 20;
          });
          next.unlockedAchievements = map;
        }
        playGentleSound(leveledUpTo ? 'levelUp' : 'feed', prev.settings.soundEnabled);
        triggerHaptic(prev.settings.hapticsEnabled, 14);
        stateRef.current = next;
        setState(next);
        if (leveledUpTo || unlocked.length > 0) {
          setLastEvent({
            leveledUpTo,
            evolvedToStage: nextStage > prevStage ? nextStage : undefined,
            unlockedBadges: unlocked,
          });
        }
        return {ok: true, action: 'fed'};
      }

      // Streak Freeze utility
      if (item.category === 'utility') {
        if (prev.coins < item.price) {
          return {ok: false, action: 'insufficient'};
        }
        playGentleSound('check', prev.settings.soundEnabled);
        triggerHaptic(prev.settings.hapticsEnabled, 14);
        const next: HabiPalState = {
          ...prev,
          coins: prev.coins - item.price,
          streakFreezes: prev.streakFreezes + 1,
        };
        stateRef.current = next;
        setState(next);
        return {ok: true, action: 'bought'};
      }

      // Owned or Free non-consumables: equip / apply / toggle habitat decor
      if (isOwned) {
        const ownedWithFree = prev.ownedItems.includes(itemId)
          ? prev.ownedItems
          : [...prev.ownedItems, itemId];

        if (item.category === 'accessory' && item.slot) {
          const comp = {...prev.companion};
          const key =
            item.slot === 'hat'
              ? 'equippedHat'
              : item.slot === 'glasses'
                ? 'equippedGlasses'
                : 'equippedNeck';
          const currentlyEquipped = comp[key] === itemId;
          comp[key] = currentlyEquipped ? null : itemId;
          const next = {...prev, ownedItems: ownedWithFree, companion: comp};
          const unlocked = evaluateUnlockedAchievements(next, false);
          if (unlocked.length > 0) {
            const nowIso = new Date().toISOString();
            const map = {...next.unlockedAchievements};
            unlocked.forEach((b) => {
              map[b] = nowIso;
              next.coins += 20;
            });
            next.unlockedAchievements = map;
          }
          playGentleSound('tap', prev.settings.soundEnabled);
          triggerHaptic(prev.settings.hapticsEnabled, 12);
          stateRef.current = next;
          setState(next);
          if (unlocked.length > 0) {
            setLastEvent({unlockedBadges: unlocked});
          }
          return {ok: true, action: currentlyEquipped ? 'unequipped' : 'equipped'};
        }

        if (item.category === 'theme' && item.themeId) {
          const next: HabiPalState = {
            ...prev,
            ownedItems: ownedWithFree,
            activeTheme: item.themeId as RoomThemeId,
          };
          const unlocked = evaluateUnlockedAchievements(next, false);
          if (unlocked.length > 0) {
            const nowIso = new Date().toISOString();
            const map = {...next.unlockedAchievements};
            unlocked.forEach((b) => {
              map[b] = nowIso;
              next.coins += 20;
            });
            next.unlockedAchievements = map;
            setLastEvent({unlockedBadges: unlocked});
          }
          playGentleSound('check', prev.settings.soundEnabled);
          triggerHaptic(prev.settings.hapticsEnabled, 12);
          stateRef.current = next;
          setState(next);
          return {ok: true, action: 'themed'};
        }

        if (item.category === 'decor') {
          const isPlaced = prev.activeDecor.includes(itemId);
          const nextDecor = isPlaced
            ? prev.activeDecor.filter((id) => id !== itemId)
            : [...prev.activeDecor, itemId];
          const next: HabiPalState = {
            ...prev,
            ownedItems: ownedWithFree,
            activeDecor: nextDecor,
          };
          const unlocked = evaluateUnlockedAchievements(next, false);
          if (unlocked.length > 0) {
            const nowIso = new Date().toISOString();
            const map = {...next.unlockedAchievements};
            unlocked.forEach((b) => {
              map[b] = nowIso;
              next.coins += 20;
            });
            next.unlockedAchievements = map;
            setLastEvent({unlockedBadges: unlocked});
          }
          playGentleSound('tap', prev.settings.soundEnabled);
          triggerHaptic(prev.settings.hapticsEnabled, 12);
          stateRef.current = next;
          setState(next);
          return {ok: true, action: isPlaced ? 'removed_decor' : 'placed'};
        }
      }

      // Purchase paid non-consumable
      if (prev.coins < item.price) {
        return {ok: false, action: 'insufficient'};
      }

      const next: HabiPalState = {
        ...prev,
        coins: prev.coins - item.price,
        ownedItems: [...prev.ownedItems, itemId],
      };

      if (item.category === 'accessory' && item.slot) {
        const key =
          item.slot === 'hat'
            ? 'equippedHat'
            : item.slot === 'glasses'
              ? 'equippedGlasses'
              : 'equippedNeck';
        next.companion = {...next.companion, [key]: itemId};
      } else if (item.category === 'theme' && item.themeId) {
        next.activeTheme = item.themeId;
      } else if (item.category === 'decor') {
        next.activeDecor = Array.from(new Set([...next.activeDecor, itemId]));
      }

      const unlocked = evaluateUnlockedAchievements(next, false);
      if (unlocked.length > 0) {
        const nowIso = new Date().toISOString();
        const map = {...next.unlockedAchievements};
        unlocked.forEach((b) => {
          map[b] = nowIso;
          next.coins += 20;
        });
        next.unlockedAchievements = map;
      }

      playGentleSound('badge', prev.settings.soundEnabled);
      triggerHaptic(prev.settings.hapticsEnabled, 16);
      stateRef.current = next;
      setState(next);
      if (unlocked.length > 0) {
        setLastEvent({unlockedBadges: unlocked});
      }
      return {ok: true, action: 'bought'};
    },
    [],
  );

  const switchCompanion = useCallback((species: CreatureSpecies, customName?: string) => {
    const prev = stateRef.current;
    const nextUnlocked = Array.from(new Set([...prev.unlockedCreatures, species]));
    const trimmed = customName?.trim();
    const next: HabiPalState = {
      ...prev,
      companionChosen: true,
      unlockedCreatures: nextUnlocked,
      companion: {
        ...prev.companion,
        species,
        name: trimmed ? trimmed : prev.companion.name,
      },
    };
    const unlocked = evaluateUnlockedAchievements(next, false);
    if (unlocked.length > 0) {
      const nowIso = new Date().toISOString();
      const map = {...next.unlockedAchievements};
      unlocked.forEach((b) => {
        map[b] = nowIso;
        next.coins += 20;
      });
      next.unlockedAchievements = map;
      setLastEvent({unlockedBadges: unlocked});
    }
    playGentleSound('check', prev.settings.soundEnabled);
    triggerHaptic(prev.settings.hapticsEnabled, 14);
    stateRef.current = next;
    setState(next);
  }, []);

  const grantRewardCoins = useCallback((amount: number) => {
    const prev = stateRef.current;
    playGentleSound('badge', prev.settings.soundEnabled);
    triggerHaptic(prev.settings.hapticsEnabled, 16);
    const next: HabiPalState = {
      ...prev,
      coins: prev.coins + amount,
      companion: {
        ...prev.companion,
        health: Math.min(100, prev.companion.health + 10),
      },
    };
    const unlocked = evaluateUnlockedAchievements(next, false);
    if (unlocked.length > 0) {
      const nowIso = new Date().toISOString();
      const map = {...next.unlockedAchievements};
      unlocked.forEach((b) => {
        map[b] = nowIso;
        next.coins += 20;
      });
      next.unlockedAchievements = map;
      setLastEvent({unlockedBadges: unlocked});
    }
    stateRef.current = next;
    setState(next);
  }, []);

  const reviveLostStreak = useCallback(() => {
    setState((prev) => {
      if (!prev.lostStreakRevivable || prev.lostStreakRevivable.revived) return prev;
      playGentleSound('levelUp', prev.settings.soundEnabled);
      return {
        ...prev,
        currentStreak: prev.lostStreakRevivable.previousStreak,
        bestStreak: Math.max(prev.bestStreak, prev.lostStreakRevivable.previousStreak),
        lostStreakRevivable: null,
        companion: {
          ...prev.companion,
          health: Math.min(100, prev.companion.health + 20),
        },
      };
    });
  }, []);

  const dismissLostStreak = useCallback(() => {
    setState((prev) => ({
      ...prev,
      lostStreakRevivable: null,
    }));
  }, []);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: {...prev.settings, ...patch},
    }));
  }, []);

  const setLanguage = useCallback((language: LanguageCode) => {
    setState((prev) => ({
      ...prev,
      settings: {...prev.settings, language},
    }));
  }, []);

  const updateConsent = useCallback((patch: Partial<AdConsentState>) => {
    setState((prev) => ({
      ...prev,
      consent: {...prev.consent, ...patch, decided: true, updatedAt: new Date().toISOString()},
    }));
  }, []);

  const exportJson = useCallback((): string => {
    const nowIso = new Date().toISOString();
    const updated: HabiPalState = {...stateRef.current, lastBackupAt: nowIso};
    stateRef.current = updated;
    setState(updated);
    return JSON.stringify(updated, null, 2);
  }, []);

  const importJson = useCallback((rawText: string): boolean => {
    try {
      const parsed = JSON.parse(rawText) as Partial<HabiPalState>;
      if (!parsed || typeof parsed !== 'object' || !parsed.companion || !Array.isArray(parsed.habits)) {
        return false;
      }
      const restored = reconcileRollover(normalizeParsedState(parsed), getLocalDateKey());
      stateRef.current = restored;
      setState(restored);
      return true;
    } catch {
      return false;
    }
  }, []);

  const resetAllData = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    const fresh = createInitialState();
    stateRef.current = fresh;
    setState(fresh);
  }, []);

  const claimDailyMatch = useCallback((dateKey: string) => {
    setState((prev) => {
      if (prev.claimedMatchDates.includes(dateKey)) return prev;
      playGentleSound('badge', prev.settings.soundEnabled);
      triggerHaptic(prev.settings.hapticsEnabled, 18);
      return {
        ...prev,
        coins: prev.coins + 25,
        claimedMatchDates: [...prev.claimedMatchDates, dateKey],
      };
    });
  }, []);

  const clearLastEvent = useCallback(() => setLastEvent(null), []);

  return {
    state,
    todayKey,
    lastEvent,
    clearLastEvent,
    setConsent,
    updateConsent,
    completeOnboarding,
    markCompanionSelected,
    incrementHabit,
    addHabit,
    updateHabit,
    deleteHabit,
    buyOrUseShopItem,
    switchCompanion,
    grantRewardCoins,
    reviveLostStreak,
    dismissLostStreak,
    claimDailyMatch,
    updateSettings,
    setLanguage,
    exportJson,
    importJson,
    resetAllData,
  };
}
