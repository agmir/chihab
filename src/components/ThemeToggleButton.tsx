import React, {useEffect, useState} from 'react';
import {Moon, Sun} from 'lucide-react';
import type {ThemePreference} from '../types/habipal';

interface ThemeToggleButtonProps {
  theme: ThemePreference;
  onToggle: (nextTheme: 'light' | 'dark') => void;
  ariaLabel?: string;
}

export const ThemeToggleButton: React.FC<ThemeToggleButtonProps> = ({
  theme,
  onToggle,
  ariaLabel = 'Day / Night mode',
}) => {
  const [systemDark, setSystemDark] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => setSystemDark(mq.matches);
    onChange();
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const isDark = theme === 'dark' || (theme === 'system' && systemDark);

  return (
    <button
      type="button"
      onClick={() => onToggle(isDark ? 'light' : 'dark')}
      aria-label={ariaLabel}
      aria-pressed={isDark}
      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shrink-0"
    >
      {isDark ? (
        <Sun className="h-5 w-5 text-amber-400" strokeWidth={2.2} aria-hidden="true" />
      ) : (
        <Moon className="h-5 w-5 text-indigo-600" strokeWidth={2.2} aria-hidden="true" />
      )}
    </button>
  );
};
