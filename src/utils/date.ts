import type {Habit, LanguageCode, WeekStartDay} from '../types/habipal';

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0, 0);
}

export function addDays(dateKey: string, delta: number): string {
  const d = parseDateKey(dateKey);
  d.setDate(d.getDate() + delta);
  return getLocalDateKey(d);
}

export function getDaysBetween(fromKey: string, toKey: string): number {
  const a = parseDateKey(fromKey);
  const b = parseDateKey(toKey);
  const diffMs = b.getTime() - a.getTime();
  return Math.round(diffMs / 86400000);
}

export function isHabitScheduledForDate(habit: Habit, dateKey: string): boolean {
  if (habit.archived) return false;
  if (habit.createdAt > dateKey) return false;
  if (habit.frequency === 'daily') return true;
  const dayOfWeek = parseDateKey(dateKey).getDay();
  return habit.selectedDays.includes(dayOfWeek);
}

export function getWeekStartIndex(weekStart: WeekStartDay): number {
  if (weekStart === 'saturday') return 6;
  if (weekStart === 'monday') return 1;
  return 0;
}

export function getWeekDates(referenceDateKey: string, weekStart: WeekStartDay): string[] {
  const ref = parseDateKey(referenceDateKey);
  const currentDay = ref.getDay();
  const startIdx = getWeekStartIndex(weekStart);
  const diff = (currentDay - startIdx + 7) % 7;
  const start = new Date(ref);
  start.setDate(ref.getDate() - diff);
  const dates: string[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    dates.push(getLocalDateKey(d));
  }
  return dates;
}

export function getLastNDays(endDateKey: string, count: number): string[] {
  const result: string[] = [];
  for (let i = count - 1; i >= 0; i--) {
    result.push(addDays(endDateKey, -i));
  }
  return result;
}

export function formatLocalizedDate(dateKey: string, language: LanguageCode, options?: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat(language, options ?? {month: 'short', day: 'numeric'}).format(parseDateKey(dateKey));
}

export function formatWeekdayShort(dayIndex: number, language: LanguageCode): string {
  // 2026-01-04 is a Sunday (dayIndex 0)
  const date = new Date(2026, 0, 4 + dayIndex, 12, 0, 0);
  return new Intl.DateTimeFormat(language, {weekday: 'short'}).format(date);
}

export function formatWeekdayNarrow(dateKey: string, language: LanguageCode): string {
  return new Intl.DateTimeFormat(language, {weekday: 'narrow'}).format(parseDateKey(dateKey));
}
