import React, {useState} from 'react';
import {Check, ChevronLeft, ChevronRight} from 'lucide-react';
import {ALL_CREATURES, HABIT_TEMPLATES, PREDATOR_CREATURES} from '../data/catalog';
import {getLanguageDirection, interpolate, TRANSLATIONS} from '../i18n';
import type {CreatureSpecies, LanguageCode, ThemePreference} from '../types/habipal';
import {CreatureSvg} from './CreatureSvg';
import {LanguageSwitcher} from './LanguageSwitcher';
import {ThemeToggleButton} from './ThemeToggleButton';

interface OnboardingViewProps {
  language: LanguageCode;
  theme: ThemePreference;
  onChangeLanguage: (lang: LanguageCode) => void;
  onToggleTheme: (theme: 'light' | 'dark') => void;
  onComplete: (species: CreatureSpecies, name: string, templateIds: string[]) => void;
}

export const OnboardingView: React.FC<OnboardingViewProps> = ({
  language,
  theme,
  onChangeLanguage,
  onToggleTheme,
  onComplete,
}) => {
  const t = TRANSLATIONS[language];
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [species, setSpecies] = useState<CreatureSpecies | null>(null);
  const [filterKind, setFilterKind] = useState<'all' | 'predators'>('all');
  const [name, setName] = useState('');
  const [selectedTemplates, setSelectedTemplates] = useState<string[]>([
    'fresh_water',
    'balanced_meal',
    'outdoor_walk',
  ]);

  const toggleTemplate = (id: string) => {
    setSelectedTemplates((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const visibleCreatures =
    filterKind === 'predators' ? PREDATOR_CREATURES : ALL_CREATURES;
  const isRtl = getLanguageDirection(language) === 'rtl';

  const presetNamesByLang: Record<LanguageCode, string[]> = {
    en: ['Simba', 'Shadow', 'Pebble', 'Breeze', 'Spark'],
    ar: ['شبل', 'ظل', 'غيمة', 'نسيم', 'نجم'],
    es: ['Simba', 'Sombra', 'Brisa', 'Nube', 'Chispa'],
    fr: ['Simba', 'Ombre', 'Brise', 'Nuage', 'Éclat'],
    de: ['Leo', 'Schatten', 'Wolke', 'Brise', 'Funke'],
    it: ['Leone', 'Ombra', 'Nuvola', 'Brezza', 'Scintilla'],
    pt: ['Simba', 'Sombra', 'Brisa', 'Nuvem', 'Faísca'],
    ru: ['Симба', 'Тень', 'Облако', 'Ветер', 'Искра'],
    tr: ['Aslan', 'Gölge', 'Bulut', 'Esinti', 'Kıvılcım'],
    id: ['Singa', 'Bayang', 'Awan', 'Angin', 'Cahaya'],
    hi: ['सिंबा', 'छाया', 'बादल', 'पवन', 'तारा'],
    zh: ['小狮', '云朵', '微风', '星光', '琥珀'],
    ja: ['レオ', 'ソラ', 'カゼ', 'クモ', 'ホシ'],
    ko: ['심바', '구름', '바람', '별빛', '불꽃'],
    ur: ['شیر', 'سایہ', 'بادل', 'نسیم', 'ستارہ'],
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-2xl rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-8 shadow-sm">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs font-semibold text-teal-700 dark:text-teal-400">
            {interpolate(t.onboarding.stepOf, {step})}
          </span>
          <div className="flex items-center gap-2">
            <ThemeToggleButton theme={theme} onToggle={onToggleTheme} ariaLabel={t.settings.theme} />
            <LanguageSwitcher language={language} onChange={onChangeLanguage} />
          </div>
        </div>

        {/* Progress segments */}
        <div className="mt-4 grid grid-cols-3 gap-2" aria-hidden="true">
          {[1, 2, 3].map((idx) => (
            <div
              key={idx}
              className={`h-1.5 rounded-full transition-colors ${
                idx <= step ? 'bg-teal-600' : 'bg-slate-200 dark:bg-slate-800'
              }`}
            />
          ))}
        </div>

        {/* Step 1: Show intro guide first, then choose a companion from 21 creatures */}
        {step === 1 && (
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-teal-200/90 dark:border-teal-900/70 bg-teal-50/80 dark:bg-teal-950/40 p-4 space-y-2">
              <h2 className="text-xs font-bold text-teal-950 dark:text-teal-100">
                {t.home.guideTitle}
              </h2>
              <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                <li>• {t.home.guideStep1}</li>
                <li>• {t.home.guideStep2}</li>
                <li>• {t.home.guideStep3}</li>
                <li>• {t.home.guideStep4}</li>
              </ul>
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 text-balance">
                {t.onboarding.step1Title}
              </h1>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                {t.onboarding.step1Subtitle}
              </p>
            </div>

            {/* Filter: All (21) vs Predators */}
            <div className="mt-4 flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 w-fit">
              <button
                type="button"
                onClick={() => setFilterKind('all')}
                className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition-colors ${
                  filterKind === 'all'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {interpolate(t.onboarding.filterAll, {count: ALL_CREATURES.length})}
              </button>
              <button
                type="button"
                onClick={() => setFilterKind('predators')}
                className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition-colors ${
                  filterKind === 'predators'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {interpolate(t.onboarding.filterPredators, {count: PREDATOR_CREATURES.length})}
              </button>
            </div>

            {species ? (
              <div className="mt-4 flex flex-col sm:flex-row items-center gap-4 rounded-3xl bg-slate-50 dark:bg-slate-800/50 py-4 px-5">
                <CreatureSvg species={species} stage={1} mood="happy" size={116} />
                <div className="text-center sm:text-start">
                  <div className="text-base font-bold text-slate-900 dark:text-white">
                    {t.onboarding.creatures[species].name}
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 max-w-xs leading-relaxed">
                    {t.onboarding.creatures[species].desc}
                  </p>
                  <p className="mt-1.5 text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                    {t.onboarding.startsSmallNote}
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-4 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 p-4 text-center text-xs font-medium text-slate-600 dark:text-slate-300">
                {t.onboarding.pickPrompt}
              </div>
            )}

            <div className="mt-4 grid grid-cols-3 sm:grid-cols-6 gap-2 max-h-[248px] overflow-y-auto p-1">
              {visibleCreatures.map((sp) => {
                const active = sp === species;
                return (
                  <button
                    key={sp}
                    type="button"
                    onClick={() => setSpecies(sp)}
                    className={`min-h-[72px] flex flex-col items-center justify-center rounded-2xl border p-1.5 transition-all ${
                      active
                        ? 'border-teal-600 bg-teal-50/70 dark:bg-teal-950/50 ring-2 ring-teal-500/30'
                        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                    aria-pressed={active}
                    aria-label={t.onboarding.creatures[sp].name}
                  >
                    <CreatureSvg species={sp} stage={1} mood="happy" size={38} />
                    <span className="mt-1 text-[10px] font-semibold text-slate-700 dark:text-slate-200 truncate max-w-full px-1">
                      {t.onboarding.creatures[sp].name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 2: Name creature */}
        {step === 2 && species && (
          <div className="mt-6">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 text-balance">
              {t.onboarding.step2Title}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              {t.onboarding.step2Subtitle}
            </p>

            <div className="mt-6 flex justify-center">
              <CreatureSvg species={species} stage={1} mood="happy" size={168} />
            </div>

            <div className="mt-5">
              <label htmlFor="pal-name-input" className="sr-only">
                {t.onboarding.step2Title}
              </label>
              <input
                id="pal-name-input"
                type="text"
                maxLength={24}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.onboarding.namePlaceholder}
                className="min-h-[50px] w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 text-base font-medium text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              />
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {(presetNamesByLang[language] ?? presetNamesByLang.en).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setName(preset)}
                  className="min-h-[40px] rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Pick optional animal-care starter tasks */}
        {step === 3 && (
          <div className="mt-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 text-balance">
                  {t.onboarding.step3Title}
                </h1>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                  {t.onboarding.step3Subtitle}
                </p>
              </div>
              {selectedTemplates.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedTemplates([])}
                  className="min-h-[36px] text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap"
                >
                  {t.onboarding.clearTemplates}
                </button>
              )}
            </div>

            <div className="mt-4 max-h-[320px] overflow-y-auto pe-1 space-y-5">
              <div>
                <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2.5">
                  {t.habits.generalGroup}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {HABIT_TEMPLATES.map((tpl) => {
                    const selected = selectedTemplates.includes(tpl.id);
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => toggleTemplate(tpl.id)}
                        className={`min-h-[48px] flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-start transition-colors ${
                          selected
                            ? 'border-teal-600 bg-teal-50/70 dark:bg-teal-950/50 text-slate-900 dark:text-white'
                            : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                        aria-pressed={selected}
                      >
                        <span className="flex items-center gap-2.5 text-sm font-medium truncate">
                          <span aria-hidden="true">{tpl.emoji}</span>
                          <span className="truncate">
                            {t.habits.templates[tpl.id as keyof typeof t.habits.templates]}
                          </span>
                          {tpl.targetCount > 1 && (
                            <span className="text-[11px] font-normal text-slate-500 dark:text-slate-400 shrink-0 tabular-nums">
                              ({tpl.targetCount}x)
                            </span>
                          )}
                        </span>
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                            selected
                              ? 'border-teal-600 bg-teal-600 text-white'
                              : 'border-slate-300 dark:border-slate-600'
                          }`}
                        >
                          {selected && <Check className="h-3.5 w-3.5" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer actions */}
        <div className="mt-7 flex items-center justify-between gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
              className="min-h-[48px] flex items-center gap-1.5 rounded-2xl border border-slate-200 dark:border-slate-700 px-4 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              {isRtl ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
              {t.common.back}
            </button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <button
              type="button"
              disabled={step === 1 && !species}
              onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
              className={`min-h-[48px] flex items-center gap-1.5 rounded-2xl px-6 text-sm font-semibold transition-colors ${
                step === 1 && !species
                  ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed'
                  : 'bg-teal-600 text-white hover:bg-teal-700'
              }`}
            >
              {t.common.next}
              {isRtl ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onComplete(species ?? 'lion', name, selectedTemplates)}
              className="min-h-[48px] rounded-2xl bg-teal-600 px-6 text-sm font-semibold text-white hover:bg-teal-700 transition-colors"
            >
              {t.onboarding.finish}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
