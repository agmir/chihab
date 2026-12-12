import type {
  AchievementDef,
  CreatureSpecies,
  EvolutionStage,
  HabiPalState,
  ShopItem,
} from '../types/habipal';

// 21 creatures & animals (including predators: lion, tiger, wolf, eagle, shark, dragon, fox, bear)
export const ALL_CREATURES: CreatureSpecies[] = [
  'lion',
  'tiger',
  'wolf',
  'eagle',
  'shark',
  'dragon',
  'fox',
  'bear',
  'cat',
  'dog',
  'mouse',
  'monkey',
  'rabbit',
  'penguin',
  'duck',
  'owl',
  'whale',
  'panda',
  'apple',
  'sprout',
  'robot',
];

export const PREDATOR_CREATURES: CreatureSpecies[] = [
  'lion',
  'tiger',
  'wolf',
  'eagle',
  'shark',
  'dragon',
  'fox',
  'bear',
];

export const STARTER_CREATURES: CreatureSpecies[] = ALL_CREATURES;
export const EXTRA_CREATURES: CreatureSpecies[] = [];

export const HABIT_COLORS = [
  '#0D9488', // Teal
  '#0284C7', // Sky
  '#059669', // Emerald
  '#D97706', // Amber
  '#E11D48', // Rose
  '#7C3AED', // Violet
  '#EA580C', // Orange
  '#4F46E5', // Indigo
];

export const HABIT_EMOJIS = [
  '💧', '🥣', '🐾', '🎾', '🪮', '🧹', '☀️', '🌙', '🎯', '💛', '🩺', '🥕', '🦴', '🌿', '🌬️', '🛏️', '🐟', '🧺',
];

export interface HabitTemplate {
  id: string;
  emoji: string;
  color: string;
  targetCount: number;
  category: 'care';
  group: 'nutrition' | 'activity' | 'wellness';
}

// 16 creature-care & growth routine templates (all completely optional)
export const HABIT_TEMPLATES: HabitTemplate[] = [
  {id: 'fresh_water', emoji: '💧', color: '#0284C7', targetCount: 4, category: 'care', group: 'nutrition'},
  {id: 'balanced_meal', emoji: '🥣', color: '#D97706', targetCount: 2, category: 'care', group: 'nutrition'},
  {id: 'healthy_treat', emoji: '🥕', color: '#EA580C', targetCount: 1, category: 'care', group: 'nutrition'},
  {id: 'wellness_check', emoji: '🩺', color: '#059669', targetCount: 1, category: 'care', group: 'wellness'},
  {id: 'outdoor_walk', emoji: '🐾', color: '#059669', targetCount: 1, category: 'care', group: 'activity'},
  {id: 'active_play', emoji: '🎾', color: '#EA580C', targetCount: 1, category: 'care', group: 'activity'},
  {id: 'skill_training', emoji: '🎯', color: '#0D9488', targetCount: 1, category: 'care', group: 'activity'},
  {id: 'puzzle_play', emoji: '🦴', color: '#7C3AED', targetCount: 1, category: 'care', group: 'activity'},
  {id: 'coat_grooming', emoji: '🪮', color: '#7C3AED', targetCount: 1, category: 'care', group: 'wellness'},
  {id: 'clean_habitat', emoji: '🧹', color: '#0284C7', targetCount: 1, category: 'care', group: 'wellness'},
  {id: 'sunlight_air', emoji: '☀️', color: '#D97706', targetCount: 1, category: 'care', group: 'activity'},
  {id: 'gentle_bonding', emoji: '💛', color: '#E11D48', targetCount: 1, category: 'care', group: 'wellness'},
  {id: 'stretch_warmth', emoji: '🌿', color: '#10B981', targetCount: 1, category: 'care', group: 'activity'},
  {id: 'quiet_sanctuary', emoji: '🌬️', color: '#0284C7', targetCount: 1, category: 'care', group: 'wellness'},
  {id: 'calm_sleep', emoji: '🌙', color: '#4F46E5', targetCount: 1, category: 'care', group: 'wellness'},
  {id: 'bedtime_tuck', emoji: '🛏️', color: '#4F46E5', targetCount: 1, category: 'care', group: 'wellness'},
];

export const FREE_DEFAULT_OWNED_ITEMS = [
  'theme_meadow',
  'theme_forest',
  'theme_savanna',
  'decor_cushion',
  'decor_waterbowl',
  'decor_fern',
  'acc_collar',
];

export const SHOP_ITEMS: ShopItem[] = [
  // Nutrition & Treats
  {id: 'food_berry', category: 'food', price: 12, emoji: '🫐', color: '#4F46E5', healthBoost: 15, xpBoost: 10},
  {id: 'food_tea', category: 'food', price: 18, emoji: '🍲', color: '#059669', healthBoost: 22, xpBoost: 15},
  {id: 'food_cake', category: 'food', price: 28, emoji: '🍯', color: '#D97706', healthBoost: 30, xpBoost: 25},
  {id: 'food_starfruit', category: 'food', price: 40, emoji: '🌟', color: '#0D9488', healthBoost: 45, xpBoost: 40},

  // Habitat Environments (Free + Paid)
  {id: 'theme_meadow', category: 'theme', price: 0, emoji: '🌿', color: '#059669', themeId: 'meadow'},
  {id: 'theme_forest', category: 'theme', price: 0, emoji: '🌲', color: '#15803D', themeId: 'forest'},
  {id: 'theme_savanna', category: 'theme', price: 0, emoji: '🦁', color: '#D97706', themeId: 'savanna'},
  {id: 'theme_loft', category: 'theme', price: 70, emoji: '🌌', color: '#4F46E5', themeId: 'loft'},
  {id: 'theme_study', category: 'theme', price: 75, emoji: '🪴', color: '#D97706', themeId: 'study'},
  {id: 'theme_blossom', category: 'theme', price: 90, emoji: '🌼', color: '#E11D48', themeId: 'blossom'},
  {id: 'theme_twilight', category: 'theme', price: 100, emoji: '🌅', color: '#EA580C', themeId: 'twilight'},
  {id: 'theme_lagoon', category: 'theme', price: 120, emoji: '🌊', color: '#0284C7', themeId: 'lagoon'},

  // Habitat Decorations & Props (Free + Paid)
  {id: 'decor_cushion', category: 'decor', price: 0, emoji: '🛋️', color: '#0D9488'},
  {id: 'decor_waterbowl', category: 'decor', price: 0, emoji: '🥣', color: '#0284C7'},
  {id: 'decor_fern', category: 'decor', price: 0, emoji: '🪴', color: '#16A34A'},
  {id: 'decor_toys', category: 'decor', price: 35, emoji: '🎾', color: '#EA580C'},
  {id: 'decor_perch', category: 'decor', price: 50, emoji: '🪵', color: '#92400E'},
  {id: 'decor_lanterns', category: 'decor', price: 65, emoji: '✨', color: '#F59E0B'},
  {id: 'decor_fountain', category: 'decor', price: 85, emoji: '⛲', color: '#0EA5E9'},
  {id: 'decor_hammock', category: 'decor', price: 95, emoji: '🏕️', color: '#059669'},

  // Pet Gear & Accessories (Free + Paid)
  {id: 'acc_collar', category: 'accessory', price: 0, emoji: '🏷️', color: '#0D9488', slot: 'neck'},
  {id: 'acc_sunhat', category: 'accessory', price: 45, emoji: '👒', color: '#D97706', slot: 'hat'},
  {id: 'acc_beanie', category: 'accessory', price: 40, emoji: '🧶', color: '#E11D48', slot: 'hat'},
  {id: 'acc_crown', category: 'accessory', price: 95, emoji: '👑', color: '#F59E0B', slot: 'hat'},
  {id: 'acc_glasses', category: 'accessory', price: 50, emoji: '👓', color: '#0F172A', slot: 'glasses'},
  {id: 'acc_sunglasses', category: 'accessory', price: 65, emoji: '🕶️', color: '#334155', slot: 'glasses'},
  {id: 'acc_scarf', category: 'accessory', price: 45, emoji: '🧣', color: '#0D9488', slot: 'neck'},
  {id: 'acc_bowtie', category: 'accessory', price: 55, emoji: '🎀', color: '#E11D48', slot: 'neck'},

  // Care Tools / Utility
  {id: 'streak_freeze', category: 'utility', price: 60, emoji: '🧊', color: '#0284C7'},
];

export const ACHIEVEMENTS: AchievementDef[] = [
  {id: 'first_habit', emoji: '🌱', category: 'habits', rewardCoins: 15},
  {id: 'habits_5', emoji: '✨', category: 'habits', rewardCoins: 20},
  {id: 'habits_15', emoji: '🌟', category: 'habits', rewardCoins: 30},
  {id: 'habits_30', emoji: '🏅', category: 'habits', rewardCoins: 45},
  {id: 'habits_50', emoji: '🏆', category: 'habits', rewardCoins: 60},
  {id: 'habits_100', emoji: '💫', category: 'habits', rewardCoins: 100},
  {id: 'habits_250', emoji: '👑', category: 'habits', rewardCoins: 150},
  {id: 'perfect_day', emoji: '☀️', category: 'habits', rewardCoins: 25},
  {id: 'streak_3', emoji: '🔥', category: 'streaks', rewardCoins: 20},
  {id: 'streak_7', emoji: '🌈', category: 'streaks', rewardCoins: 40},
  {id: 'streak_14', emoji: '⚡', category: 'streaks', rewardCoins: 70},
  {id: 'streak_30', emoji: '🌙', category: 'streaks', rewardCoins: 120},
  {id: 'streak_60', emoji: '💎', category: 'streaks', rewardCoins: 200},
  {id: 'level_3', emoji: '🐣', category: 'growth', rewardCoins: 25},
  {id: 'level_6', emoji: '🦋', category: 'growth', rewardCoins: 45},
  {id: 'level_10', emoji: '🌳', category: 'growth', rewardCoins: 80},
  {id: 'level_15', emoji: '🌠', category: 'growth', rewardCoins: 120},
  {id: 'first_feed', emoji: '🫐', category: 'care', rewardCoins: 15},
  {id: 'feeds_10', emoji: '🍲', category: 'care', rewardCoins: 35},
  {id: 'full_health', emoji: '💚', category: 'care', rewardCoins: 20},
  {id: 'first_style', emoji: '🏷️', category: 'shop', rewardCoins: 20},
  {id: 'collector_5', emoji: '🛍️', category: 'shop', rewardCoins: 40},
  {id: 'room_decorator', emoji: '🏡', category: 'shop', rewardCoins: 35},
  {id: 'new_pal', emoji: '🐾', category: 'shop', rewardCoins: 50},
];

export function xpRequiredForLevel(level: number): number {
  return Math.round(45 + (level - 1) * 30);
}

export function getEvolutionStage(level: number): EvolutionStage {
  if (level >= 15) return 5;
  if (level >= 10) return 4;
  if (level >= 6) return 3;
  if (level >= 3) return 2;
  return 1;
}

export function evaluateUnlockedAchievements(state: HabiPalState, todayPerfect: boolean): string[] {
  const newlyUnlocked: string[] = [];
  const check = (id: string, condition: boolean) => {
    if (condition && !state.unlockedAchievements[id]) {
      newlyUnlocked.push(id);
    }
  };

  const total = state.totalHabitsCompleted;
  const best = Math.max(state.bestStreak, state.currentStreak);
  const level = state.companion.level;
  const paidOwnedCount = state.ownedItems.filter(
    (id) => !FREE_DEFAULT_OWNED_ITEMS.includes(id),
  ).length;
  const hasCustomizedEnv =
    state.ownedItems.some(
      (id) => (id.startsWith('theme_') || id.startsWith('decor_')) && !FREE_DEFAULT_OWNED_ITEMS.includes(id),
    ) ||
    state.activeTheme !== 'meadow' ||
    state.activeDecor.length > 0;
  const hasEquipped = Boolean(
    state.companion.equippedHat || state.companion.equippedGlasses || state.companion.equippedNeck,
  );

  check('first_habit', total >= 1);
  check('habits_5', total >= 5);
  check('habits_15', total >= 15);
  check('habits_30', total >= 30);
  check('habits_50', total >= 50);
  check('habits_100', total >= 100);
  check('habits_250', total >= 250);
  check('perfect_day', todayPerfect);
  check('streak_3', best >= 3);
  check('streak_7', best >= 7);
  check('streak_14', best >= 14);
  check('streak_30', best >= 30);
  check('streak_60', best >= 60);
  check('level_3', level >= 3);
  check('level_6', level >= 6);
  check('level_10', level >= 10);
  check('level_15', level >= 15);
  check('first_feed', state.totalFeeds >= 1);
  check('feeds_10', state.totalFeeds >= 10);
  check('full_health', state.companion.health >= 100);
  check('first_style', hasEquipped);
  check('collector_5', paidOwnedCount >= 5);
  check('room_decorator', hasCustomizedEnv);
  check('new_pal', state.unlockedCreatures.length >= 2);

  return newlyUnlocked;
}
