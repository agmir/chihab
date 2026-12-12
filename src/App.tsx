import {useEffect, useMemo, useState} from 'react';
import {BarChart3, CheckSquare, Home, Settings, ShoppingBag} from 'lucide-react';
import {adService, showBanner, showInterstitial} from './ads/adService';
import {AchievementsView} from './components/AchievementsView';
import {AdOverlay} from './components/AdOverlay';
import {CompanionPickerModal} from './components/CompanionPickerModal';
import {ConsentScreen} from './components/ConsentScreen';
import {CreatureSvg} from './components/CreatureSvg';
import {HabitsView} from './components/HabitsView';
import {HomeView} from './components/HomeView';
import {LanguageSwitcher} from './components/LanguageSwitcher';
import {LegalPageView} from './components/LegalPageView';
import {OnboardingView} from './components/OnboardingView';
import {SettingsView} from './components/SettingsView';
import {type ShopFilter, ShopView} from './components/ShopView';
import {StatsView} from './components/StatsView';
import {ThemeToggleButton} from './components/ThemeToggleButton';
import {getEvolutionStage} from './data/catalog';
import {useHabitReminders} from './hooks/useNotifications';
import {useOnlineStatus} from './hooks/usePWAInstall';
import {interpolate, TRANSLATIONS} from './i18n';
import {computeCompanionMood, useHabiPalStore} from './store/useHabiPalStore';
import type {ActiveTab, LegalPageId} from './types/habipal';

export default function App() {
  const {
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
  } = useHabiPalStore();

  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [shopCategory, setShopCategory] = useState<ShopFilter>('all');
  const [subPage, setSubPage] = useState<LegalPageId | null>(null);
  const [privacyFromConsent, setPrivacyFromConsent] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [celebrating, setCelebrating] = useState(false);

  const isOnline = useOnlineStatus();
  const lang = state.settings.language;
  const t = TRANSLATIONS[lang];

  const todayCompletedIds = state.logs[todayKey]?.completedIds ?? [];
  const {permission: notifPermission, requestPermission: requestNotifPermission} = useHabitReminders(
    state.habits,
    todayCompletedIds,
    state.settings.notificationsEnabled,
    state.companion.name,
  );

  const mood = useMemo(() => computeCompanionMood(state, todayKey), [state, todayKey]);

  const showToast = (msg: string) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    if (!lastEvent) return;
    if (lastEvent.evolvedToStage) {
      setCelebrating(true);
      showToast(
        interpolate(t.home.evolvedBody, {
          name: state.companion.name,
          stage: lastEvent.evolvedToStage,
        }),
      );
      window.setTimeout(() => setCelebrating(false), 1800);
    } else if (lastEvent.leveledUpTo) {
      setCelebrating(true);
      showToast(
        interpolate(t.home.levelUpBody, {
          name: state.companion.name,
          level: lastEvent.leveledUpTo,
        }),
      );
      window.setTimeout(() => setCelebrating(false), 1600);
    } else if (lastEvent.unlockedBadges.length > 0) {
      const firstBadge = lastEvent.unlockedBadges[0];
      const badgeTitle =
        t.achievements.items[firstBadge as keyof typeof t.achievements.items]?.name ?? '';
      showToast(`${t.home.badgeUnlocked} ${badgeTitle}`);
    }
    clearLastEvent();
  }, [lastEvent, clearLastEvent, state.companion.name, t]);

  useEffect(() => {
    const currentScreen = !state.consent.decided
      ? 'consent'
      : !state.onboardingCompleted
        ? 'onboarding'
        : subPage
          ? 'legal'
          : activeTab;

    adService.updateContext({
      installedAt: state.installedAt,
      removeAdsPurchased: state.settings.removeAdsPurchased,
      personalizedAds: state.consent.personalizedAds,
      consentDecided: state.consent.decided,
      currentScreen,
    });

    if (currentScreen === 'home' || currentScreen === 'habits' || currentScreen === 'shop' || currentScreen === 'stats') {
      showBanner();
    }
  }, [
    state.consent.decided,
    state.consent.personalizedAds,
    state.onboardingCompleted,
    state.installedAt,
    state.settings.removeAdsPurchased,
    activeTab,
    subPage,
  ]);

  const handleNavigateTab = (nextTab: ActiveTab) => {
    if (nextTab === 'home' && (activeTab === 'stats' || activeTab === 'shop')) {
      showInterstitial();
    }
    if (nextTab === 'shop') {
      setShopCategory('all');
    }
    setSubPage(null);
    setActiveTab(nextTab);
  };

  const handleOpenFoodShop = () => {
    setShopCategory('food');
    setSubPage(null);
    setActiveTab('shop');
  };

  if (privacyFromConsent) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 sm:p-6 flex justify-center">
        <div className="w-full max-w-2xl">
          <LegalPageView
            pageId="privacy"
            language={lang}
            removeAdsPurchased={state.settings.removeAdsPurchased}
            onToggleRemoveAds={() => {}}
            onBack={() => setPrivacyFromConsent(false)}
            onNotifyToast={showToast}
          />
        </div>
      </div>
    );
  }

  if (!state.consent.decided) {
    return (
      <ConsentScreen
        language={lang}
        theme={state.settings.theme}
        onChangeLanguage={setLanguage}
        onToggleTheme={(nextTheme) => updateSettings({theme: nextTheme})}
        onDecide={setConsent}
        onOpenPrivacy={() => setPrivacyFromConsent(true)}
      />
    );
  }

  if (!state.onboardingCompleted) {
    return (
      <OnboardingView
        language={lang}
        theme={state.settings.theme}
        onChangeLanguage={setLanguage}
        onToggleTheme={(nextTheme) => updateSettings({theme: nextTheme})}
        onComplete={completeOnboarding}
      />
    );
  }

  const navItems: Array<{id: ActiveTab; label: string; icon: typeof Home}> = [
    {id: 'home', label: t.tabs.home, icon: Home},
    {id: 'habits', label: t.tabs.habits, icon: CheckSquare},
    {id: 'shop', label: t.tabs.shop, icon: ShoppingBag},
    {id: 'stats', label: t.tabs.stats, icon: BarChart3},
    {id: 'settings', label: t.tabs.settings, icon: Settings},
  ];

  const stage = getEvolutionStage(state.companion.level);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col lg:flex-row">
      {/* Desktop Left Navigation Rail */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-e border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-6">
        <div className="flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-600 text-white">
            <CreatureSvg species={state.companion.species} stage={stage} mood={mood} size={34} />
          </div>
          <div className="min-w-0">
            <div className="text-lg font-bold tracking-tight text-slate-900 dark:text-white truncate">
              {t.appName}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {state.companion.name} · {t.common.level} {state.companion.level}
            </div>
          </div>
        </div>

        <nav className="mt-8 flex-1 space-y-1.5" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = !subPage && activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigateTab(item.id)}
                className={`min-h-[46px] w-full flex items-center gap-3 rounded-2xl px-3.5 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-4 flex items-center gap-2">
          <LanguageSwitcher language={lang} onChange={setLanguage} placement="up" align="start" />
          <ThemeToggleButton
            theme={state.settings.theme}
            onToggle={(nextTheme) => updateSettings({theme: nextTheme})}
            ariaLabel={t.settings.theme}
          />
        </div>

        <p className="mt-4 px-2 text-[11px] text-slate-400 dark:text-slate-500 leading-relaxed">
          {t.common.wellnessNote}
        </p>
      </aside>

      {/* Mobile Compact Top Header */}
      <header className="lg:hidden sticky top-0 z-30 h-14 flex items-center justify-between gap-2 px-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
          {t.appName}
        </span>
        <div className="flex items-center gap-2">
          <ThemeToggleButton
            theme={state.settings.theme}
            onToggle={(nextTheme) => updateSettings({theme: nextTheme})}
            ariaLabel={t.settings.theme}
          />
          <LanguageSwitcher language={lang} onChange={setLanguage} />
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-1 lg:ms-64 pb-24 lg:pb-10">
        {!isOnline && (
          <div className="bg-amber-500 text-white px-4 py-1.5 text-center text-xs font-medium">
            {t.common.offlineBanner}
          </div>
        )}

        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 pt-5 sm:pt-7">
          {subPage === 'achievements' ? (
            <AchievementsView state={state} onBack={() => setSubPage(null)} />
          ) : subPage ? (
            <LegalPageView
              pageId={subPage}
              language={lang}
              removeAdsPurchased={state.settings.removeAdsPurchased}
              onToggleRemoveAds={() =>
                updateSettings({removeAdsPurchased: !state.settings.removeAdsPurchased})
              }
              onBack={() => setSubPage(null)}
              onNotifyToast={showToast}
            />
          ) : activeTab === 'home' ? (
            <HomeView
              state={state}
              todayKey={todayKey}
              mood={mood}
              justCelebrated={celebrating}
              onIncrementHabit={incrementHabit}
              onSelectCompanionOnHome={markCompanionSelected}
              onGoToHabits={() => handleNavigateTab('habits')}
              onGoToFoodShop={handleOpenFoodShop}
              onClaimBonusCoins={grantRewardCoins}
              onReviveStreak={reviveLostStreak}
              onDismissRevive={dismissLostStreak}
              onClaimDailyMatch={claimDailyMatch}
              onNotifyToast={showToast}
            />
          ) : activeTab === 'habits' ? (
            <HabitsView
              state={state}
              onAddHabit={addHabit}
              onUpdateHabit={updateHabit}
              onDeleteHabit={deleteHabit}
              onNotifyToast={showToast}
            />
          ) : activeTab === 'shop' ? (
            <ShopView
              state={state}
              category={shopCategory}
              onSelectCategory={setShopCategory}
              onBuyOrUse={buyOrUseShopItem}
              onClaimBonusCoins={grantRewardCoins}
              onNotifyToast={showToast}
            />
          ) : activeTab === 'stats' ? (
            <StatsView
              state={state}
              todayKey={todayKey}
              onOpenAchievements={() => setSubPage('achievements')}
            />
          ) : (
            <SettingsView
              state={state}
              notificationPermission={notifPermission}
              onRequestNotifications={requestNotifPermission}
              onUpdateSettings={updateSettings}
              onUpdateConsent={(personalized) => updateConsent({personalizedAds: personalized})}
              onOpenCompanionPicker={() => setPickerOpen(true)}
              onExportJson={exportJson}
              onImportJson={importJson}
              onResetAllData={resetAllData}
              onOpenLegalPage={(page) => setSubPage(page)}
              onNotifyToast={showToast}
            />
          )}
        </div>
      </main>

      {/* Mobile Fixed Bottom Tab Bar */}
      <nav
        aria-label="Bottom navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-5 items-center h-16 pb-safe bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = !subPage && activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigateTab(item.id)}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 px-1 transition-colors ${
                active
                  ? 'text-teal-600 dark:text-teal-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 1.9} />
              <span className="text-[10px] font-semibold tracking-tight truncate max-w-full">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Toast feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 z-50 rounded-2xl bg-slate-900 dark:bg-teal-600 text-white px-4 py-2.5 text-xs font-semibold shadow-lg whitespace-nowrap"
        >
          {toast}
        </div>
      )}

      {/* Simulated 3-second Ad Overlay */}
      <AdOverlay language={lang} />

      {/* Companion Switcher Modal (triggered from Settings) */}
      <CompanionPickerModal
        key={`${pickerOpen}-${state.companion.species}-${state.companion.name}`}
        open={pickerOpen}
        language={lang}
        currentSpecies={state.companion.species}
        currentName={state.companion.name}
        currentStage={stage}
        onClose={() => setPickerOpen(false)}
        onSelect={(nextSpecies, nextName) => {
          switchCompanion(nextSpecies, nextName);
          showToast(
            interpolate(t.home.changedPalToast, {
              pal: t.onboarding.creatures[nextSpecies].name,
            }),
          );
        }}
      />
    </div>
  );
}
