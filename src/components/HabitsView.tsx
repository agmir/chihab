import React, {useMemo, useState} from 'react';
import {Pencil, Plus, Trash2, X} from 'lucide-react';
import {HABIT_COLORS, HABIT_EMOJIS, HABIT_TEMPLATES, type HabitTemplate} from '../data/catalog';
import {interpolate, TRANSLATIONS} from '../i18n';
import type {Habit, HabitFrequency, HabiPalState} from '../types/habipal';
import {formatWeekdayShort, getWeekStartIndex} from '../utils/date';
import {AdBannerSlot} from './AdOverlay';

interface HabitsViewProps {
  state: HabiPalState;
  onAddHabit: (habit: Omit<Habit, 'id' | 'createdAt'>) => void;
  onUpdateHabit: (habitId: string, patch: Partial<Habit>) => void;
  onDeleteHabit: (habitId: string) => void;
  onNotifyToast: (msg: string) => void;
}

export const HabitsView: React.FC<HabitsViewProps> = ({
  state,
  onAddHabit,
  onUpdateHabit,
  onDeleteHabit,
  onNotifyToast,
}) => {
  const lang = state.settings.language;
  const t = TRANSLATIONS[lang];

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [title, setTitle] = useState('');
  const [emoji, setEmoji] = useState('💧');
  const [color, setColor] = useState(HABIT_COLORS[0]);
  const [frequency, setFrequency] = useState<HabitFrequency>('daily');
  const [selectedDays, setSelectedDays] = useState<number[]>([0, 1, 2, 3, 4, 5, 6]);
  const [targetCount, setTargetCount] = useState(1);
  const [reminderTime, setReminderTime] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [templateGroup, setTemplateGroup] = useState<'all' | 'nutrition' | 'activity' | 'wellness'>('all');

  const orderedWeekdays = useMemo(() => {
    const start = getWeekStartIndex(state.settings.weekStart);
    return Array.from({length: 7}, (_, i) => (start + i) % 7);
  }, [state.settings.weekStart]);

  const openNew = () => {
    setEditingHabit(null);
    setTitle('');
    setEmoji('🐾');
    setColor(HABIT_COLORS[0]);
    setFrequency('daily');
    setSelectedDays([0, 1, 2, 3, 4, 5, 6]);
    setTargetCount(1);
    setReminderTime('');
    setEditorOpen(true);
  };

  const openEdit = (habit: Habit) => {
    setEditingHabit(habit);
    setTitle(habit.title);
    setEmoji(habit.emoji);
    setColor(habit.color);
    setFrequency(habit.frequency);
    setSelectedDays(habit.selectedDays.length ? habit.selectedDays : [0, 1, 2, 3, 4, 5, 6]);
    setTargetCount(habit.targetCount);
    setReminderTime(habit.reminderTime ?? '');
    setEditorOpen(true);
  };

  const toggleDay = (dayIdx: number) => {
    setSelectedDays((prev) => {
      if (prev.includes(dayIdx)) {
        if (prev.length === 1) return prev;
        return prev.filter((d) => d !== dayIdx);
      }
      return [...prev, dayIdx];
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;

    const payload = {
      title: cleanTitle,
      emoji,
      color,
      frequency,
      selectedDays: frequency === 'daily' ? [0, 1, 2, 3, 4, 5, 6] : selectedDays,
      targetCount: Math.max(1, Math.min(20, targetCount)),
      reminderTime: reminderTime || undefined,
      category: 'care' as const,
    };

    if (editingHabit) {
      onUpdateHabit(editingHabit.id, payload);
      onNotifyToast(t.habits.savedToast);
    } else {
      onAddHabit(payload);
      onNotifyToast(t.habits.addedToast);
    }
    setEditorOpen(false);
  };

  const handleAddTemplate = (tpl: HabitTemplate) => {
    const label = t.habits.templates[tpl.id as keyof typeof t.habits.templates];
    onAddHabit({
      title: label,
      emoji: tpl.emoji,
      color: tpl.color,
      frequency: 'daily',
      selectedDays: [0, 1, 2, 3, 4, 5, 6],
      targetCount: tpl.targetCount,
      category: tpl.category,
    });
    onNotifyToast(t.habits.addedToast);
  };

  const visibleTemplates = HABIT_TEMPLATES.filter((tpl) =>
    templateGroup === 'all' ? true : tpl.group === templateGroup,
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{t.habits.title}</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">{t.habits.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="min-h-[44px] flex items-center gap-1.5 rounded-2xl bg-teal-600 px-4 text-sm font-semibold text-white hover:bg-teal-700 transition-colors whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          {t.habits.newHabit}
        </button>
      </div>

      {/* Responsive split: Active Care Tasks + Optional Expanded Care Template Library */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-3">
          {state.habits.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center">
              <p className="text-base font-semibold text-slate-900 dark:text-white">
                {t.habits.emptyTitle}
              </p>
              <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                {t.habits.emptyBody}
              </p>
            </div>
          ) : (
            state.habits.map((habit) => (
              <div
                key={habit.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-lg"
                    style={{backgroundColor: `${habit.color}18`}}
                    aria-hidden="true"
                  >
                    {habit.emoji}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      {habit.title}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {habit.frequency === 'daily'
                        ? t.habits.scheduledDaily
                        : interpolate(t.habits.scheduledDays, {count: habit.selectedDays.length})}
                      {habit.targetCount > 1 &&
                        ` · ${interpolate(t.habits.targetTimes, {count: habit.targetCount})}`}
                      {habit.reminderTime && ` · ${habit.reminderTime}`}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEdit(habit)}
                    aria-label={`${t.common.edit} ${habit.title}`}
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  {confirmDeleteId === habit.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteHabit(habit.id);
                          setConfirmDeleteId(null);
                        }}
                        className="min-h-[40px] rounded-xl bg-rose-600 px-3 text-xs font-semibold text-white hover:bg-rose-700"
                      >
                        {t.common.delete}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="min-h-[40px] rounded-xl border border-slate-200 dark:border-slate-700 px-2.5 text-xs font-medium text-slate-600 dark:text-slate-300"
                      >
                        {t.common.cancel}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(habit.id)}
                      aria-label={`${t.common.delete} ${habit.title}`}
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Expanded Optional Creature-Care Template Library */}
        <div className="lg:col-span-5 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {t.habits.templatesTitle}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {t.habits.generalGroup}
            </p>
          </div>

          <div className="flex items-center gap-1 overflow-x-auto pb-1">
            {(
              [
                ['all', t.habits.groupAll],
                ['nutrition', t.habits.groupNutrition],
                ['activity', t.habits.groupActivity],
                ['wellness', t.habits.groupWellness],
              ] as const
            ).map(([gid, glabel]) => (
              <button
                key={gid}
                type="button"
                onClick={() => setTemplateGroup(gid)}
                className={`min-h-[36px] rounded-xl px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  templateGroup === gid
                    ? 'bg-slate-900 dark:bg-teal-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {glabel}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 max-h-[420px] overflow-y-auto pe-1">
            {visibleTemplates.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => handleAddTemplate(tpl)}
                className="min-h-[46px] flex items-center justify-between gap-2 rounded-2xl border border-slate-200 dark:border-slate-800 px-3.5 py-2 text-start hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors"
              >
                <span className="flex items-center gap-2.5 text-sm font-medium text-slate-800 dark:text-slate-100 truncate">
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
                <Plus className="h-4 w-4 text-teal-600 dark:text-teal-400 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <AdBannerSlot language={lang} />

      {/* Add / Edit Care Task Modal */}
      {editorOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/50 backdrop-blur-sm p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={editingHabit ? t.habits.editHabit : t.habits.newHabit}
        >
          <form
            onSubmit={handleSave}
            className="w-full sm:max-w-md max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xl"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {editingHabit ? t.habits.editHabit : t.habits.newHabit}
              </h2>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label={t.common.close}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label htmlFor="habit-title" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {t.habits.fieldTitle}
                </label>
                <input
                  id="habit-title"
                  type="text"
                  required
                  maxLength={50}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={t.habits.fieldTitlePlaceholder}
                  className="min-h-[46px] w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 text-sm text-slate-900 dark:text-white focus:border-teal-600 focus:outline-none"
                />
              </div>

              <div>
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {t.habits.fieldEmoji}
                </div>
                <div className="grid grid-cols-6 gap-1.5">
                  {HABIT_EMOJIS.map((em) => (
                    <button
                      key={em}
                      type="button"
                      onClick={() => setEmoji(em)}
                      className={`min-h-[44px] rounded-xl text-lg flex items-center justify-center border transition-colors ${
                        emoji === em
                          ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/60'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {em}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {t.habits.fieldColor}
                </div>
                <div className="flex flex-wrap gap-2">
                  {HABIT_COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      aria-label={c}
                      className={`h-10 w-10 rounded-full border-2 transition-transform ${
                        color === c ? 'scale-110 border-slate-900 dark:border-white' : 'border-transparent'
                      }`}
                      style={{backgroundColor: c}}
                    />
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {t.habits.fieldFrequency}
                </div>
                <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() => setFrequency('daily')}
                    className={`min-h-[40px] rounded-lg text-xs font-semibold transition-colors ${
                      frequency === 'daily'
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {t.habits.freqDaily}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFrequency('weekdays')}
                    className={`min-h-[40px] rounded-lg text-xs font-semibold transition-colors ${
                      frequency === 'weekdays'
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {t.habits.freqWeekdays}
                  </button>
                </div>

                {frequency === 'weekdays' && (
                  <div className="mt-2.5 grid grid-cols-7 gap-1">
                    {orderedWeekdays.map((dayIdx) => {
                      const active = selectedDays.includes(dayIdx);
                      return (
                        <button
                          key={dayIdx}
                          type="button"
                          onClick={() => toggleDay(dayIdx)}
                          className={`min-h-[42px] rounded-xl text-[11px] font-semibold border transition-colors ${
                            active
                              ? 'border-teal-600 bg-teal-600 text-white'
                              : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {formatWeekdayShort(dayIdx, lang)}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t.habits.fieldTarget}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTargetCount((c) => Math.max(1, c - 1))}
                    className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 dark:border-slate-700 font-bold text-slate-700 dark:text-slate-200"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-sm font-bold tabular-nums text-slate-900 dark:text-white">
                    {targetCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTargetCount((c) => Math.min(20, c + 1))}
                    className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 dark:border-slate-700 font-bold text-slate-700 dark:text-slate-200"
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="habit-reminder" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {t.habits.fieldReminder}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="habit-reminder"
                    type="time"
                    value={reminderTime}
                    onChange={(e) => setReminderTime(e.target.value)}
                    className="min-h-[44px] flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 text-sm text-slate-900 dark:text-white"
                  />
                  {reminderTime && (
                    <button
                      type="button"
                      onClick={() => setReminderTime('')}
                      className="min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 px-3 text-xs font-medium text-slate-600 dark:text-slate-300"
                    >
                      {t.habits.reminderClear}
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="min-h-[48px] flex-1 rounded-2xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200"
              >
                {t.common.cancel}
              </button>
              <button
                type="submit"
                className="min-h-[48px] flex-1 rounded-2xl bg-teal-600 text-sm font-semibold text-white hover:bg-teal-700"
              >
                {t.common.save}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
