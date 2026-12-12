import React, {useEffect, useState} from 'react';
import {adService, type ActiveAdSession, type AdBannerState} from '../ads/adService';
import {interpolate, TRANSLATIONS} from '../i18n';
import type {LanguageCode} from '../types/habipal';

export const AdOverlay: React.FC<{language: LanguageCode}> = ({language}) => {
  const [session, setSession] = useState<ActiveAdSession | null>(() => adService.getActiveAd());
  const [secondsLeft, setSecondsLeft] = useState(3);
  const t = TRANSLATIONS[language];

  useEffect(() => {
    const sync = () => {
      const next = adService.getActiveAd();
      setSession(next);
      if (next) {
        setSecondsLeft(next.durationSec);
      }
    };
    return adService.subscribe(sync);
  }, []);

  useEffect(() => {
    if (!session || secondsLeft <= 0) return;
    const timer = window.setTimeout(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [session, secondsLeft]);

  if (!session) return null;

  const canFinish = secondsLeft <= 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={t.ads.placeholderTitle}
    >
      <div className="w-full max-w-sm rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xl">
        <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {session.personalized ? t.ads.personalizedTag : t.ads.nonPersonalizedTag}
        </div>
        <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-slate-100">
          {t.ads.placeholderTitle}
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {t.ads.placeholderSubtitle}
        </p>

        <div className="mt-5 flex h-28 items-center justify-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-center px-4">
          <div>
            <div className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              {session.label}
            </div>
            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {canFinish ? t.common.done : interpolate(t.ads.secondsLeft, {sec: secondsLeft})}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2.5">
          <button
            type="button"
            disabled={!canFinish}
            onClick={session.onComplete}
            className={`min-h-[48px] w-full rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
              canFinish
                ? 'bg-teal-600 text-white hover:bg-teal-700'
                : 'bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400 cursor-not-allowed'
            }`}
          >
            {session.kind === 'rewarded' ? t.ads.claimAndClose : t.ads.closeAd}
          </button>

          {session.kind === 'rewarded' && session.onCancel && (
            <button
              type="button"
              onClick={session.onCancel}
              className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              {t.ads.cancelReward}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export const AdBannerSlot: React.FC<{language: LanguageCode}> = ({language}) => {
  const [banner, setBanner] = useState<AdBannerState>(() => adService.getBannerState());
  const t = TRANSLATIONS[language];

  useEffect(() => {
    const sync = () => setBanner(adService.getBannerState());
    return adService.subscribe(sync);
  }, []);

  if (!banner.visible || !banner.loaded) return null;

  return (
    <aside
      aria-label={t.ads.placeholderTitle}
      className="mt-6 rounded-2xl bg-slate-100/80 dark:bg-slate-900/80 px-4 py-3 text-center"
    >
      <p className="text-xs text-slate-600 dark:text-slate-300">
        {banner.creativeText || t.ads.bannerLabel}
      </p>
    </aside>
  );
};
