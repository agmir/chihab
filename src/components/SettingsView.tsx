import React, {useRef, useState} from 'react';
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  RefreshCw,
  RotateCcw,
  Shield,
  Smartphone,
  Upload,
} from 'lucide-react';
import {ALL_CREATURES, getEvolutionStage} from '../data/catalog';
import type {NotificationStatus} from '../hooks/useNotifications';
import {usePWAInstall} from '../hooks/usePWAInstall';
import {getLanguageDirection, interpolate, TRANSLATIONS} from '../i18n';
import type {
  AppSettings,
  HabiPalState,
  LegalPageId,
  ThemePreference,
  WeekStartDay,
} from '../types/habipal';
import {formatLocalizedDate, getLocalDateKey} from '../utils/date';
import {CreatureSvg} from './CreatureSvg';
import {LanguageSwitcher} from './LanguageSwitcher';

interface SettingsViewProps {
  state: HabiPalState;
  notificationPermission: NotificationStatus;
  onRequestNotifications: () => Promise<NotificationStatus>;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onUpdateConsent: (personalized: boolean) => void;
  onOpenCompanionPicker: () => void;
  onExportJson: () => string;
  onImportJson: (raw: string) => boolean;
  onResetAllData: () => void;
  onOpenLegalPage: (page: LegalPageId) => void;
  onNotifyToast: (msg: string) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  state,
  notificationPermission,
  onRequestNotifications,
  onUpdateSettings,
  onUpdateConsent,
  onOpenCompanionPicker,
  onExportJson,
  onImportJson,
  onResetAllData,
  onOpenLegalPage,
  onNotifyToast,
}) => {
  const lang = state.settings.language;
  const t = TRANSLATIONS[lang];
  const isRtl = getLanguageDirection(lang) === 'rtl';
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [showConsentModal, setShowConsentModal] = useState(false);

  const Chevron = isRtl ? ChevronLeft : ChevronRight;
  const stage = getEvolutionStage(state.companion.level);

  const handleExport = () => {
    const json = onExportJson();
    const blob = new Blob([json], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `habipal-backup-${getLocalDateKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotifyToast(t.settings.exportSuccess);
  };

  const handleCopyJson = async () => {
    try {
      const json = onExportJson();
      await navigator.clipboard.writeText(json);
      onNotifyToast(t.settings.copyBackupSuccess);
    } catch {
      handleExport();
    }
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const ok = onImportJson(text);
      onNotifyToast(ok ? t.settings.importSuccess : t.settings.importError);
    } catch {
      onNotifyToast(t.settings.importError);
    }
  };

  const handleEnableNotifications = async () => {
    const status = await onRequestNotifications();
    if (status === 'granted') {
      onUpdateSettings({notificationsEnabled: true});
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{t.settings.title}</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t.settings.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Column 1: Companion Switcher, Preferences & PWA */}
        <div className="space-y-5">
          {/* Dedicated Companion Management Section */}
          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                {t.settings.sectionCompanion}
              </h2>
              <span className="text-xs font-medium text-teal-700 dark:text-teal-400 tabular-nums">
                {interpolate(t.settings.creaturesAvailableCount, {count: ALL_CREATURES.length})}
              </span>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-3.5">
              <CreatureSvg
                species={state.companion.species}
                stage={stage}
                mood="happy"
                size={68}
              />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
                  {state.companion.name} · {t.onboarding.creatures[state.companion.species].name}
                </div>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {t.common.level} {state.companion.level} · {t.common.stage} {stage}/5
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenCompanionPicker}
                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 text-xs font-semibold text-white hover:bg-teal-700 transition-colors whitespace-nowrap shrink-0"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.home.changePalBtn}</span>
              </button>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              {t.settings.sectionApp}
            </h2>

            {/* Language */}
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                {t.settings.language}
              </span>
              <LanguageSwitcher
                language={lang}
                onChange={(nextLang) => onUpdateSettings({language: nextLang})}
              />
            </div>

            {/* Theme */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                {t.settings.theme}
              </span>
              <div className="flex items-center gap-1 rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
                {(
                  [
                    ['system', t.settings.themeSystem],
                    ['light', t.settings.themeLight],
                    ['dark', t.settings.themeDark],
                  ] as Array<[ThemePreference, string]>
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => onUpdateSettings({theme: val})}
                    className={`min-h-[38px] rounded-lg px-3 text-xs font-semibold transition-colors ${
                      state.settings.theme === val
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Week start */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                {t.settings.weekStart}
              </span>
              <div className="flex items-center gap-1 rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
                {(
                  [
                    ['saturday', t.settings.weekSat],
                    ['sunday', t.settings.weekSun],
                    ['monday', t.settings.weekMon],
                  ] as Array<[WeekStartDay, string]>
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => onUpdateSettings({weekStart: val})}
                    className={`min-h-[38px] rounded-lg px-3 text-xs font-semibold transition-colors ${
                      state.settings.weekStart === val
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sound */}
            <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                {t.settings.sound}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={state.settings.soundEnabled}
                onClick={() => onUpdateSettings({soundEnabled: !state.settings.soundEnabled})}
                className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full transition-colors ${
                  state.settings.soundEnabled ? 'bg-teal-600' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 rounded-full bg-white shadow transition-transform ${
                    state.settings.soundEnabled
                      ? isRtl
                        ? '-translate-x-7'
                        : 'translate-x-7'
                      : isRtl
                        ? '-translate-x-1'
                        : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Haptics */}
            <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                {t.settings.haptics}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={state.settings.hapticsEnabled}
                onClick={() => onUpdateSettings({hapticsEnabled: !state.settings.hapticsEnabled})}
                className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full transition-colors ${
                  state.settings.hapticsEnabled ? 'bg-teal-600' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 rounded-full bg-white shadow transition-transform ${
                    state.settings.hapticsEnabled
                      ? isRtl
                        ? '-translate-x-7'
                        : 'translate-x-7'
                      : isRtl
                        ? '-translate-x-1'
                        : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Notifications */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                  <Bell className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                  <span>{t.settings.notifications}</span>
                </div>
                {notificationPermission === 'granted' && (
                  <button
                    type="button"
                    role="switch"
                    aria-checked={state.settings.notificationsEnabled}
                    onClick={() =>
                      onUpdateSettings({notificationsEnabled: !state.settings.notificationsEnabled})
                    }
                    className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full transition-colors ${
                      state.settings.notificationsEnabled
                        ? 'bg-teal-600'
                        : 'bg-slate-300 dark:bg-slate-700'
                    }`}
                  >
                    <span
                      className={`inline-block h-6 w-6 rounded-full bg-white shadow transition-transform ${
                        state.settings.notificationsEnabled
                          ? isRtl
                            ? '-translate-x-7'
                            : 'translate-x-7'
                          : isRtl
                            ? '-translate-x-1'
                            : 'translate-x-1'
                      }`}
                    />
                  </button>
                )}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {t.settings.notificationsExplain}
              </p>
              {notificationPermission === 'default' && (
                <button
                  type="button"
                  onClick={handleEnableNotifications}
                  className="min-h-[44px] rounded-xl border border-teal-600 px-4 text-xs font-semibold text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/50"
                >
                  {t.settings.notificationsEnableBtn}
                </button>
              )}
              {notificationPermission === 'granted' && (
                <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  {t.settings.notificationsGranted}
                </p>
              )}
              {notificationPermission === 'denied' && (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.settings.notificationsDenied}
                </p>
              )}
              {notificationPermission === 'unsupported' && (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.settings.notificationsUnsupported}
                </p>
              )}
            </div>
          </section>

          {/* PWA Install Card */}
          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <Smartphone className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              <h2>{t.settings.sectionPwa}</h2>
            </div>
            {isInstalled ? (
              <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                {t.settings.installedBadge}
              </p>
            ) : isInstallable ? (
              <button
                type="button"
                onClick={install}
                className="min-h-[44px] rounded-xl bg-teal-600 px-4 text-xs font-semibold text-white hover:bg-teal-700"
              >
                {t.settings.installApp}
              </button>
            ) : isIOS ? (
              <button
                type="button"
                onClick={() => setShowIOSGuide(true)}
                className="min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 px-4 text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                {t.settings.installIos}
              </button>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.common.offlineBanner}
              </p>
            )}
          </section>
        </div>

        {/* Column 2: Optional JSON Backup, Privacy & Legal */}
        <div className="space-y-5">
          {/* Strictly Optional Local JSON Backup */}
          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                {t.settings.sectionData}
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {t.settings.backupOptionalNote}
              </p>
              {state.lastBackupAt && (
                <p className="mt-1 text-[11px] font-medium text-teal-700 dark:text-teal-400 tabular-nums">
                  {interpolate(t.settings.lastBackupLabel, {
                    date: formatLocalizedDate(state.lastBackupAt.slice(0, 10), lang),
                  })}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleExport}
                className="min-h-[46px] flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 px-4 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <Download className="h-4 w-4" />
                {t.settings.exportData}
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="min-h-[46px] flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 px-4 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <Upload className="h-4 w-4" />
                {t.settings.importData}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleImportFile}
                className="hidden"
              />
            </div>

            <button
              type="button"
              onClick={handleCopyJson}
              className="min-h-[44px] w-full flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 px-4 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <Copy className="h-4 w-4" />
              {t.settings.copyBackupBtn}
            </button>

            <button
              type="button"
              onClick={() => setShowResetModal(true)}
              className="min-h-[44px] w-full flex items-center justify-center gap-2 rounded-xl border border-rose-200 dark:border-rose-900/60 px-4 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30"
            >
              <RotateCcw className="h-4 w-4" />
              {t.settings.resetData}
            </button>
          </section>

          {/* Privacy & Ads */}
          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
              {t.settings.sectionAdsPrivacy}
            </h2>
            <button
              type="button"
              onClick={() => setShowConsentModal(true)}
              className="min-h-[48px] w-full flex items-center justify-between rounded-xl px-2 text-start hover:bg-slate-50 dark:hover:bg-slate-800/70"
            >
              <div>
                <div className="text-sm font-medium text-slate-800 dark:text-slate-100">
                  {t.settings.manageConsent}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {state.consent.personalizedAds
                    ? t.settings.consentStatusPersonalized
                    : t.settings.consentStatusBasic}
                </div>
              </div>
              <Chevron className="h-4 w-4 text-slate-400" />
            </button>

            <button
              type="button"
              onClick={() => onOpenLegalPage('removeAds')}
              className="min-h-[48px] w-full flex items-center justify-between rounded-xl px-2 text-start hover:bg-slate-50 dark:hover:bg-slate-800/70"
            >
              <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
                {state.settings.removeAdsPurchased
                  ? t.settings.removeAdsActive
                  : t.settings.removeAds}
              </span>
              <Chevron className="h-4 w-4 text-slate-400" />
            </button>
          </section>

          {/* Trust & Legal */}
          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white mb-2">
              <Shield className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              <h2>{t.settings.sectionInfo}</h2>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {(
                [
                  ['privacy', t.settings.privacyPolicy],
                  ['terms', t.settings.termsOfUse],
                  ['about', t.settings.about],
                  ['contact', t.settings.contact],
                  ['credits', t.settings.credits],
                ] as Array<[LegalPageId, string]>
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onOpenLegalPage(id)}
                  className="min-h-[48px] w-full flex items-center justify-between px-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/70 rounded-xl"
                >
                  <span>{label}</span>
                  <Chevron className="h-4 w-4 text-slate-400" />
                </button>
              ))}
            </div>
            <p className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {t.common.wellnessNote}
            </p>
          </section>
        </div>
      </div>

      {/* Reset Confirmation Modal */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
          <div className="w-full max-w-sm rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xl">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {t.settings.resetConfirmTitle}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.settings.resetConfirmBody}
            </p>
            <div className="mt-5 flex gap-2.5">
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="min-h-[44px] flex-1 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowResetModal(false);
                  onResetAllData();
                }}
                className="min-h-[44px] flex-1 rounded-xl bg-rose-600 text-sm font-semibold text-white hover:bg-rose-700"
              >
                {t.common.confirm}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Manage Ad Choices Modal */}
      {showConsentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xl">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {t.consent.title}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.consent.bulletAds}
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onUpdateConsent(true);
                  setShowConsentModal(false);
                }}
                className="min-h-[46px] w-full rounded-xl bg-teal-600 text-sm font-semibold text-white hover:bg-teal-700"
              >
                {t.consent.acceptPersonalized}
              </button>
              <button
                type="button"
                onClick={() => {
                  onUpdateConsent(false);
                  setShowConsentModal(false);
                }}
                className="min-h-[46px] w-full rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                {t.consent.acceptBasic}
              </button>
              <button
                type="button"
                onClick={() => setShowConsentModal(false)}
                className="min-h-[44px] w-full rounded-xl text-xs font-medium text-slate-500"
              >
                {t.common.cancel}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* iOS Install Guide Modal */}
      {showIOSGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
          <div className="w-full max-w-sm rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xl">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {t.settings.installIos}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
              {({
                en: '1. Tap the Share button in Safari.\n2. Scroll down and tap Add to Home Screen.',
                ar: '1. اضغط على زر المشاركة في شريط Safari.\n2. مرر للأسفل واختر «إضافة إلى الشاشة الرئيسية».',
                es: '1. Toca el botón Compartir en Safari.\n2. Desplázate y pulsa Añadir a pantalla de inicio.',
                fr: '1. Touchez le bouton Partager dans Safari.\n2. Choisissez Sur l’écran d’accueil.',
                de: '1. Tippe in Safari auf Teilen.\n2. Wähle „Zum Home-Bildschirm“.',
                it: '1. Tocca Condividi in Safari.\n2. Seleziona Aggiungi a schermata Home.',
                pt: '1. Toque em Compartilhar no Safari.\n2. Selecione Adicionar à Tela de Início.',
                ru: '1. Нажмите «Поделиться» в Safari.\n2. Выберите «На экран „Домой“».',
                tr: '1. Safari’de Paylaş simgesine dokunun.\n2. Ana Ekrana Ekle seçeneğini seçin.',
                id: '1. Ketuk tombol Bagikan di Safari.\n2. Gulir dan ketuk Tambah ke Layar Utama.',
                hi: '1. Safari में Share बटन टैप करें।\n2. Add to Home Screen चुनें।',
                zh: '1. 在 Safari 点击分享按钮。\n2. 选择“添加到主屏幕”。',
                ja: '1. Safariの共有ボタンをタップ。\n2.「ホーム画面に追加」を選択。',
                ko: '1. Safari에서 공유 버튼을 누르세요.\n2. "홈 화면에 추가"를 선택하세요.',
                ur: '1. Safari میں شیئر بٹن دبائیں۔\n2. Add to Home Screen منتخب کریں۔',
              })[lang]}
            </p>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-5 min-h-[44px] w-full rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-semibold text-slate-800 dark:text-slate-100"
            >
              {t.common.close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
