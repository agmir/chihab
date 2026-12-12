import React from 'react';
import {ArrowLeft, ArrowRight, Copy, Mail, Sparkles} from 'lucide-react';
import {getLanguageDirection, TRANSLATIONS} from '../i18n';
import type {LanguageCode, LegalPageId} from '../types/habipal';

const SUPPORT_EMAIL = 'foryou7y0@gmail.com';

interface LegalPageViewProps {
  pageId: Exclude<LegalPageId, 'achievements'>;
  language: LanguageCode;
  removeAdsPurchased: boolean;
  onToggleRemoveAds: () => void;
  onBack: () => void;
  onNotifyToast?: (msg: string) => void;
}

export const LegalPageView: React.FC<LegalPageViewProps> = ({
  pageId,
  language,
  removeAdsPurchased,
  onToggleRemoveAds,
  onBack,
  onNotifyToast,
}) => {
  const t = TRANSLATIONS[language];
  const isRtl = getLanguageDirection(language) === 'rtl';

  let title = '';
  let paragraphs: string[] = [];

  if (pageId === 'privacy') {
    title = t.legal.privacyTitle;
    paragraphs = t.legal.privacyParagraphs;
  } else if (pageId === 'terms') {
    title = t.legal.termsTitle;
    paragraphs = t.legal.termsParagraphs;
  } else if (pageId === 'about') {
    title = t.legal.aboutTitle;
    paragraphs = t.legal.aboutParagraphs;
  } else if (pageId === 'contact') {
    title = t.legal.contactTitle;
    paragraphs = t.legal.contactParagraphs;
  } else if (pageId === 'credits') {
    title = t.legal.creditsTitle;
    paragraphs = t.legal.creditsParagraphs;
  } else if (pageId === 'removeAds') {
    title = t.legal.removeAdsTitle;
    paragraphs = [t.legal.removeAdsDesc];
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      onNotifyToast?.(t.legal.emailCopiedToast);
    } catch {
      // Clipboard blocked in restricted iframe
    }
  };

  return (
    <div className="space-y-5 max-w-2xl">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label={t.common.back}
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
        >
          {isRtl ? <ArrowRight className="h-5 w-5" /> : <ArrowLeft className="h-5 w-5" />}
        </button>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h1>
      </div>

      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        {paragraphs.map((p, idx) => (
          <p key={idx} className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            {p}
          </p>
        ))}

        {pageId === 'contact' && (
          <div className="rounded-2xl border border-teal-200/80 dark:border-teal-900/60 bg-teal-50/60 dark:bg-teal-950/35 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <Mail className="h-4 w-4 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="text-sm font-semibold text-teal-800 dark:text-teal-200 underline underline-offset-2 truncate"
              >
                {SUPPORT_EMAIL}
              </a>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl border border-teal-300 dark:border-teal-700 bg-white dark:bg-slate-900 px-3.5 text-xs font-semibold text-teal-800 dark:text-teal-200 hover:bg-teal-50"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.legal.copyEmailBtn}</span>
            </button>
          </div>
        )}

        {pageId === 'removeAds' && (
          <div className="pt-2">
            <button
              type="button"
              onClick={onToggleRemoveAds}
              className={`min-h-[48px] flex items-center justify-center gap-2 rounded-2xl px-5 text-sm font-semibold transition-colors ${
                removeAdsPurchased
                  ? 'border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                  : 'bg-teal-600 text-white hover:bg-teal-700'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              {removeAdsPurchased ? t.legal.removeAdsDisable : t.legal.removeAdsCta}
            </button>
          </div>
        )}

        <p className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
          {t.common.wellnessNote}
        </p>
      </div>
    </div>
  );
};
