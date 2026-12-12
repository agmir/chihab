import React, {useState} from 'react';
import {Check, X} from 'lucide-react';
import {ALL_CREATURES, PREDATOR_CREATURES} from '../data/catalog';
import {interpolate, TRANSLATIONS} from '../i18n';
import type {CreatureSpecies, EvolutionStage, LanguageCode} from '../types/habipal';
import {CreatureSvg} from './CreatureSvg';

interface CompanionPickerModalProps {
  open: boolean;
  language: LanguageCode;
  currentSpecies: CreatureSpecies;
  currentName: string;
  currentStage: EvolutionStage;
  onClose: () => void;
  onSelect: (species: CreatureSpecies, customName?: string) => void;
}

export const CompanionPickerModal: React.FC<CompanionPickerModalProps> = ({
  open,
  language,
  currentSpecies,
  currentName,
  currentStage,
  onClose,
  onSelect,
}) => {
  const t = TRANSLATIONS[language];
  const [selected, setSelected] = useState<CreatureSpecies>(currentSpecies);
  const [filterKind, setFilterKind] = useState<'all' | 'predators'>('all');
  const [nameInput, setNameInput] = useState<string>(currentName);

  if (!open) return null;

  const visibleCreatures =
    filterKind === 'predators' ? PREDATOR_CREATURES : ALL_CREATURES;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    onSelect(selected, nameInput.trim() || undefined);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.home.changePalTitle}
    >
      <form
        onSubmit={handleConfirm}
        className="w-full sm:max-w-xl max-h-[90vh] flex flex-col rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden"
      >
        <div className="flex items-center justify-between gap-3 px-5 pt-5 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {t.home.changePalTitle}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {interpolate(t.home.changePalSubtitle, {count: ALL_CREATURES.length})}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-4 space-y-4">
          {/* Selected preview: shows both Stage 1 (starts small) and current stage */}
          <div className="flex flex-col sm:flex-row items-center gap-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-4">
            <div className="flex items-center gap-3 shrink-0">
              <div className="flex flex-col items-center">
                <CreatureSvg species={selected} stage={1} mood="happy" size={76} />
                <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                  {t.common.stage} 1
                </span>
              </div>
              {currentStage > 1 && (
                <div className="flex flex-col items-center">
                  <CreatureSvg species={selected} stage={currentStage} mood="happy" size={102} />
                  <span className="text-[10px] font-semibold text-teal-700 dark:text-teal-400">
                    {t.common.stage} {currentStage}
                  </span>
                </div>
              )}
            </div>
            <div className="text-center sm:text-start min-w-0 flex-1">
              <div className="text-base font-bold text-slate-900 dark:text-white">
                {t.onboarding.creatures[selected].name}
              </div>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {t.onboarding.creatures[selected].desc}
              </p>
              <p className="mt-1.5 text-[11px] font-medium text-teal-700 dark:text-teal-400">
                {t.onboarding.startsSmallNote}
              </p>
            </div>
          </div>

          {/* Filter: All (21) vs Predators */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 w-fit">
            <button
              type="button"
              onClick={() => setFilterKind('all')}
              className={`min-h-[34px] rounded-lg px-3 text-xs font-semibold transition-colors ${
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
              className={`min-h-[34px] rounded-lg px-3 text-xs font-semibold transition-colors ${
                filterKind === 'predators'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {interpolate(t.onboarding.filterPredators, {count: PREDATOR_CREATURES.length})}
            </button>
          </div>

          {/* Grid of 21 creatures */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {visibleCreatures.map((sp) => {
              const active = sp === selected;
              return (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setSelected(sp)}
                  className={`relative min-h-[76px] flex flex-col items-center justify-center rounded-2xl border p-1.5 transition-all ${
                    active
                      ? 'border-teal-600 bg-teal-50/75 dark:bg-teal-950/50 ring-2 ring-teal-500/30'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                  aria-pressed={active}
                >
                  {active && (
                    <span className="absolute top-1.5 end-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-teal-600 text-white">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                  )}
                  <CreatureSvg species={sp} stage={1} mood="happy" size={40} />
                  <span className="mt-1 text-[10px] font-semibold text-slate-700 dark:text-slate-200 truncate max-w-full px-1">
                    {t.onboarding.creatures[sp].name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Optional name */}
          <div>
            <label
              htmlFor="switch-pal-name"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              {t.onboarding.step2Title}
            </label>
            <input
              id="switch-pal-name"
              type="text"
              maxLength={24}
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder={t.onboarding.namePlaceholder}
              className="min-h-[46px] w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 text-sm text-slate-900 dark:text-white focus:border-teal-600 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 px-5 py-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[46px] flex-1 rounded-2xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            {t.common.cancel}
          </button>
          <button
            type="submit"
            className="min-h-[46px] flex-1 rounded-2xl bg-teal-600 text-sm font-semibold text-white hover:bg-teal-700 transition-colors"
          >
            {t.home.changePalConfirm}
          </button>
        </div>
      </form>
    </div>
  );
};
