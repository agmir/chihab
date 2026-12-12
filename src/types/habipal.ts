export type LanguageCode =
  | 'en'
  | 'ar'
  | 'es'
  | 'fr'
  | 'de'
  | 'it'
  | 'pt'
  | 'ru'
  | 'tr'
  | 'id'
  | 'hi'
  | 'zh'
  | 'ja'
  | 'ko'
  | 'ur';
export type ThemePreference = 'system' | 'light' | 'dark';
export type WeekStartDay = 'saturday' | 'sunday' | 'monday';
export type CreatureSpecies =
  | 'lion'
  | 'tiger'
  | 'wolf'
  | 'eagle'
  | 'shark'
  | 'dragon'
  | 'fox'
  | 'bear'
  | 'cat'
  | 'dog'
  | 'mouse'
  | 'monkey'
  | 'rabbit'
  | 'penguin'
  | 'duck'
  | 'owl'
  | 'whale'
  | 'panda'
  | 'apple'
  | 'sprout'
  | 'robot';
export type CreatureMood = 'happy' | 'neutral' | 'sleepy' | 'sad';
export type EvolutionStage = 1 | 2 | 3 | 4 | 5;
export type HabitFrequency = 'daily' | 'weekdays';
export type ShopCategory = 'food' | 'accessory' | 'theme' | 'decor' | 'utility';
export type RoomThemeId =
  | 'meadow'
  | 'forest'
  | 'savanna'
  | 'loft'
  | 'study'
  | 'blossom'
  | 'twilight'
  | 'lagoon';
export type AccessorySlot = 'hat' | 'glasses' | 'neck';

export interface Habit {
  id: string;
  title: string;
  emoji: string;
  color: string;
  frequency: HabitFrequency;
  selectedDays: number[]; // 0 = Sun ... 6 = Sat
  targetCount: number; // >= 1
  reminderTime?: string; // HH:mm
  category?: 'care';
  createdAt: string; // YYYY-MM-DD
  archived?: boolean;
}

export interface DailyHabitProgress {
  [habitId: string]: number; // count completed on that day
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  progress: DailyHabitProgress;
  completedIds: string[];
  scheduledCount: number;
  xpEarned: number;
  coinsEarned: number;
}

export interface CompanionState {
  species: CreatureSpecies;
  name: string;
  xp: number;
  level: number;
  health: number; // 0..100
  lastFedAt: string | null;
  equippedHat: string | null;
  equippedGlasses: string | null;
  equippedNeck: string | null;
}

export interface ShopItem {
  id: string;
  category: ShopCategory;
  price: number;
  emoji: string;
  color: string;
  slot?: AccessorySlot;
  themeId?: RoomThemeId;
  speciesId?: CreatureSpecies;
  healthBoost?: number;
  xpBoost?: number;
}

export interface AchievementDef {
  id: string;
  emoji: string;
  category: 'habits' | 'streaks' | 'growth' | 'shop' | 'care';
  rewardCoins: number;
}

export interface AdConsentState {
  decided: boolean;
  personalizedAds: boolean;
  updatedAt: string | null;
}

export interface AppSettings {
  language: LanguageCode;
  theme: ThemePreference;
  weekStart: WeekStartDay;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  notificationsEnabled: boolean;
  removeAdsPurchased: boolean;
}

export interface HabiPalState {
  version: number;
  onboardingCompleted: boolean;
  companionChosen: boolean;
  installedAt: string; // ISO string
  lastActiveDate: string; // YYYY-MM-DD
  lastBackupAt: string | null;
  coins: number;
  streakFreezes: number;
  currentStreak: number;
  bestStreak: number;
  lostStreakRevivable: {
    previousStreak: number;
    lostOnDate: string;
    revived: boolean;
  } | null;
  totalHabitsCompleted: number;
  totalFeeds: number;
  companion: CompanionState;
  unlockedCreatures: CreatureSpecies[];
  ownedItems: string[];
  activeTheme: RoomThemeId;
  activeDecor: string[];
  habits: Habit[];
  logs: Record<string, DailyLog>;
  unlockedAchievements: Record<string, string>; // id -> ISO date
  claimedMatchDates: string[]; // YYYY-MM-DD dates where daily match reward was claimed
  consent: AdConsentState;
  settings: AppSettings;
}

export type ActiveTab = 'home' | 'habits' | 'shop' | 'stats' | 'settings';
export type LegalPageId = 'privacy' | 'terms' | 'about' | 'contact' | 'credits' | 'removeAds' | 'achievements';
