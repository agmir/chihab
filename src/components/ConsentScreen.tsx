import React from 'react';
import {ShieldCheck} from 'lucide-react';
import {TRANSLATIONS} from '../i18n';
import type {LanguageCode, ThemePreference} from '../types/habipal';
import {LanguageSwitcher} from './LanguageSwitcher';
import {ThemeToggleButton} from './ThemeToggleButton';

interface ConsentScreenProps {
  language: LanguageCode;
  theme: ThemePreference;
  onChangeLanguage: (lang: LanguageCode) => void;
  onToggleTheme: (theme: 'light' | 'dark') => void;
  onDecide: (personalizedAds: boolean) => void;
  onOpenPrivacy: () => void;
}

export const ConsentScreen: React.FC<ConsentScreenProps> = ({
  language,
  theme,
  onChangeLanguage,
  onToggleTheme,
  onDecide,
  onOpenPrivacy,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 sm:p-6">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggleButton theme={theme} onToggle={onToggleTheme} ariaLabel={t.settings.theme} />
            <LanguageSwitcher language={language} onChange={onChangeLanguage} />
          </div>
        </div>

        <h1 className="mt-5 text-2xl font-bold text-slate-900 dark:text-slate-100 text-balance">
          {t.consent.title}
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {t.consent.subtitle}
        </p>

        <ul className="mt-5 space-y-3 text-sm text-slate-700 dark:text-slate-200">
          <li className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-3.5 leading-relaxed">
            {t.consent.bulletLocal}
          </li>
          <li className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-3.5 leading-relaxed">
            {t.consent.bulletAds}
          </li>
          <li className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-3.5 leading-relaxed">
            {t.consent.bulletAge}
          </li>
        </ul>

        <div className="mt-6 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onDecide(true)}
            className="min-h-[48px] w-full rounded-2xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700 transition-colors"
          >
            {t.consent.acceptPersonalized}
          </button>
          <button
            type="button"
            onClick={() => onDecide(false)}
            className="min-h-[48px] w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            {t.consent.acceptBasic}
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="min-h-[44px] font-medium text-teal-700 dark:text-teal-400 hover:underline"
          >
            {t.consent.privacyLink}
          </button>
        </div>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          {t.common.wellnessNote}
        </p>
      </div>
    </div>
  );
};
