import React from 'react';
import {Coins, Heart, Snowflake} from 'lucide-react';
import {showRewardedAd} from '../ads/adService';
import {getEvolutionStage, SHOP_ITEMS, xpRequiredForLevel} from '../data/catalog';
import {interpolate, TRANSLATIONS} from '../i18n';
import type {HabiPalState, ShopCategory, ShopItem} from '../types/habipal';
import {AdBannerSlot} from './AdOverlay';
import {CozyRoomScene} from './CozyRoomScene';
import {CreatureSvg} from './CreatureSvg';

export type ShopFilter = 'all' | 'free' | ShopCategory;

interface ShopViewProps {
  state: HabiPalState;
  category: ShopFilter;
  onSelectCategory: (cat: ShopFilter) => void;
  onBuyOrUse: (itemId: string) => {ok: boolean; action: string};
  onClaimBonusCoins: (amount: number) => void;
  onNotifyToast: (msg: string) => void;
}

export const ShopView: React.FC<ShopViewProps> = ({
  state,
  category,
  onSelectCategory,
  onBuyOrUse,
  onClaimBonusCoins,
  onNotifyToast,
}) => {
  const lang = state.settings.language;
  const t = TRANSLATIONS[lang];
  const stage = getEvolutionStage(state.companion.level);
  const xpNeeded = xpRequiredForLevel(state.companion.level);
  const xpPct = Math.min(100, Math.round((state.companion.xp / xpNeeded) * 100));

  const categories: ShopFilter[] = ['all', 'free', 'food', 'theme', 'decor', 'accessory', 'utility'];

  const filteredItems = SHOP_ITEMS.filter((item) => {
    if (category === 'all') return true;
    if (category === 'free') return item.price === 0;
    return item.category === category;
  });

  const handleAction = (item: ShopItem) => {
    const info = t.shop.items[item.id as keyof typeof t.shop.items];
    const res = onBuyOrUse(item.id);
    if (!res.ok) {
      onNotifyToast(t.shop.notEnoughCoins);
      return;
    }
    if (res.action === 'fed') {
      onNotifyToast(interpolate(t.shop.fedToast, {name: state.companion.name, item: info.name}));
    } else if (res.action === 'bought') {
      onNotifyToast(interpolate(t.shop.boughtToast, {item: info.name}));
    }
  };

  const handleRewardCoins = () => {
    showRewardedAd(() => {
      onClaimBonusCoins(35);
      onNotifyToast(t.home.bonusClaimedToast);
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{t.shop.title}</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">{t.shop.subtitle}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white tabular-nums">
            <Coins className="h-4 w-4 text-amber-500" aria-hidden="true" />
            <span>{state.coins}</span>
          </div>
          {!state.settings.removeAdsPurchased && (
            <button
              type="button"
              onClick={handleRewardCoins}
              className="min-h-[44px] rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 px-3.5 text-xs font-semibold text-amber-900 dark:text-amber-200 hover:bg-amber-100 whitespace-nowrap"
            >
              {t.shop.watchAdCoins}
            </button>
          )}
        </div>
      </div>

      {/* Live Habitat & Companion Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-5">
          <CozyRoomScene theme={state.activeTheme} activeDecor={state.activeDecor}>
            <div className="flex flex-col items-center py-1">
              <CreatureSvg
                species={state.companion.species}
                stage={stage}
                mood="happy"
                equippedHat={state.companion.equippedHat}
                equippedGlasses={state.companion.equippedGlasses}
                equippedNeck={state.companion.equippedNeck}
                size={136}
              />
              <div className="mt-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
                {state.companion.name} · {t.common.level} {state.companion.level}
              </div>

              {/* Live Vitality & XP bars */}
              <div className="mt-3 w-full space-y-2 rounded-2xl bg-white/80 dark:bg-slate-900/75 border border-slate-200/60 dark:border-slate-800 p-3">
                <div className="flex items-center justify-between text-[11px] font-medium">
                  <span className="flex items-center gap-1 text-slate-700 dark:text-slate-200">
                    <Heart className="h-3 w-3 text-rose-500" aria-hidden="true" />
                    {t.home.health}
                  </span>
                  <span className="tabular-nums text-slate-700 dark:text-slate-200">
                    {state.companion.health}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-700">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                    style={{width: `${state.companion.health}%`}}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] font-medium pt-0.5">
                  <span className="text-slate-700 dark:text-slate-200">{t.common.xp}</span>
                  <span className="tabular-nums text-slate-600 dark:text-slate-300">
                    {state.companion.xp} / {xpNeeded}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-700">
                  <div
                    className="h-full rounded-full bg-teal-500 transition-all duration-300"
                    style={{width: `${xpPct}%`}}
                  />
                </div>
              </div>
            </div>
          </CozyRoomScene>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <span>
                {t.shop.activePal}: {state.companion.name} ({t.onboarding.creatures[state.companion.species].name})
              </span>
              <span className="flex items-center gap-1 text-sky-600 dark:text-sky-400 tabular-nums">
                <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
                {interpolate(t.home.freezeOwned, {count: state.streakFreezes})}
              </span>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {t.shop.onePalNote}
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={`min-h-[40px] rounded-xl px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  category === cat
                    ? 'bg-slate-900 dark:bg-teal-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {t.shop.categories[cat]}
              </button>
            ))}
          </div>

          {(category === 'food' || category === 'all') && (
            <p className="text-xs font-medium text-teal-700 dark:text-teal-400 px-1">
              {t.shop.foodHint}
            </p>
          )}
        </div>
      </div>

      {/* Shop Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {filteredItems.map((item) => {
          const info = t.shop.items[item.id as keyof typeof t.shop.items];
          const isFree = item.price === 0;
          const isOwned =
            item.category !== 'food' &&
            item.category !== 'utility' &&
            (state.ownedItems.includes(item.id) || isFree);
          const isEquipped =
            (item.slot === 'hat' && state.companion.equippedHat === item.id) ||
            (item.slot === 'glasses' && state.companion.equippedGlasses === item.id) ||
            (item.slot === 'neck' && state.companion.equippedNeck === item.id);
          const isThemeActive = item.category === 'theme' && state.activeTheme === item.themeId;
          const isDecorPlaced = item.category === 'decor' && state.activeDecor.includes(item.id);
          const canAfford = state.coins >= item.price;

          let actionLabel = isFree
            ? t.shop.freeApply
            : `${t.shop.buy} · ${item.price} ${t.common.coins}`;

          if (item.category === 'food') {
            actionLabel = `${t.shop.feed} · ${item.price} ${t.common.coins}`;
          } else if (isOwned) {
            if (item.category === 'accessory') {
              actionLabel = isEquipped ? t.shop.unequip : t.shop.equip;
            } else if (item.category === 'theme') {
              actionLabel = isThemeActive ? t.shop.activeTheme : t.shop.applyTheme;
            } else if (item.category === 'decor') {
              actionLabel = isDecorPlaced ? t.shop.removeDecor : t.shop.placeDecor;
            }
          }

          const disabled = isThemeActive || (!isOwned && !canAfford);

          return (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4"
            >
              <div className="flex items-start gap-3">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl"
                  style={{backgroundColor: `${item.color}16`}}
                  aria-hidden="true"
                >
                  {item.emoji}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      {info.name}
                    </h3>
                    <span className="text-[11px] font-semibold text-teal-700 dark:text-teal-400 shrink-0 tabular-nums">
                      {isFree ? t.shop.freeLabel : `${item.price} ${t.common.coins}`}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {info.desc}
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => handleAction(item)}
                  className={`min-h-[44px] w-full rounded-xl px-4 text-xs font-semibold transition-colors tabular-nums ${
                    isThemeActive || isEquipped || isDecorPlaced
                      ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-200 border border-teal-200 dark:border-teal-800'
                      : !isOwned && !canAfford
                        ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed'
                        : 'bg-teal-600 text-white hover:bg-teal-700'
                  }`}
                >
                  {actionLabel}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <AdBannerSlot language={lang} />
    </div>
  );
};
