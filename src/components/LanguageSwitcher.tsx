import React, {useEffect, useId, useRef, useState} from 'react';
import {SUPPORTED_LANGUAGES} from '../i18n';
import type {LanguageCode} from '../types/habipal';

interface LanguageSwitcherProps {
  language: LanguageCode;
  onChange: (lang: LanguageCode) => void;
  placement?: 'down' | 'up';
  align?: 'start' | 'end';
}

const FlagSymbol: React.FC<{code: LanguageCode; size?: number}> = ({code, size = 24}) => {
  const clipId = useId();

  const renderArtwork = () => {
    switch (code) {
      case 'ar':
        return (
          <>
            <rect width="24" height="24" fill="#006c35" />
            <path
              d="M5.5 11.2V8.2M7.8 11.2V7.6M10.2 11.2V8.4M5.4 11.2H18.4M12.8 8.2V11.2M15.2 7.8V11.2M17.8 8.6V11.2"
              stroke="#ffffff"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              d="M5.5 15.6H16.6M16.6 14.3V16.9M16.6 15.6H18.7"
              stroke="#ffffff"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </>
        );
      case 'en':
        return (
          <>
            <rect width="24" height="24" fill="#1e3a8a" />
            <path d="M0 0L24 24M24 0L0 24" stroke="#fff" strokeWidth="4.4" />
            <path d="M0 0L24 24M24 0L0 24" stroke="#dc2626" strokeWidth="2.2" />
            <path d="M12 0V24M0 12H24" stroke="#fff" strokeWidth="6" />
            <path d="M12 0V24M0 12H24" stroke="#dc2626" strokeWidth="3.4" />
          </>
        );
      case 'es':
        return (
          <>
            <rect width="24" height="6.5" fill="#dc2626" />
            <rect y="6.5" width="24" height="11" fill="#facc15" />
            <rect y="17.5" width="24" height="6.5" fill="#dc2626" />
            <circle cx="8.5" cy="12" r="2.2" fill="#b45309" />
          </>
        );
      case 'fr':
        return (
          <>
            <rect width="8" height="24" fill="#1d4ed8" />
            <rect x="8" width="8" height="24" fill="#ffffff" />
            <rect x="16" width="8" height="24" fill="#dc2626" />
          </>
        );
      case 'de':
        return (
          <>
            <rect width="24" height="8" fill="#111827" />
            <rect y="8" width="24" height="8" fill="#dc2626" />
            <rect y="16" width="24" height="8" fill="#facc15" />
          </>
        );
      case 'it':
        return (
          <>
            <rect width="8" height="24" fill="#16a34a" />
            <rect x="8" width="8" height="24" fill="#ffffff" />
            <rect x="16" width="8" height="24" fill="#dc2626" />
          </>
        );
      case 'pt':
        return (
          <>
            <rect width="24" height="24" fill="#16a34a" />
            <polygon points="12,3.5 21,12 12,20.5 3,12" fill="#facc15" />
            <circle cx="12" cy="12" r="4.2" fill="#1e3a8a" />
            <path d="M8.1 11.4Q12 13.1 15.9 11.4" stroke="#fff" strokeWidth="1.1" fill="none" />
          </>
        );
      case 'ru':
        return (
          <>
            <rect width="24" height="8" fill="#ffffff" />
            <rect y="8" width="24" height="8" fill="#1d4ed8" />
            <rect y="16" width="24" height="8" fill="#dc2626" />
          </>
        );
      case 'tr':
        return (
          <>
            <rect width="24" height="24" fill="#dc2626" />
            <circle cx="10.4" cy="12" r="5" fill="#fff" />
            <circle cx="11.9" cy="12" r="3.9" fill="#dc2626" />
            <circle cx="16.4" cy="12" r="1.7" fill="#fff" />
          </>
        );
      case 'id':
        return (
          <>
            <rect width="24" height="12" fill="#dc2626" />
            <rect y="12" width="24" height="12" fill="#ffffff" />
          </>
        );
      case 'hi':
        return (
          <>
            <rect width="24" height="8" fill="#f97316" />
            <rect y="8" width="24" height="8" fill="#ffffff" />
            <rect y="16" width="24" height="8" fill="#16a34a" />
            <circle cx="12" cy="12" r="2.7" fill="none" stroke="#1e3a8a" strokeWidth="1.2" />
            <circle cx="12" cy="12" r="0.9" fill="#1e3a8a" />
          </>
        );
      case 'zh':
        return (
          <>
            <rect width="24" height="24" fill="#dc2626" />
            <circle cx="7.5" cy="8.2" r="3.1" fill="#facc15" />
            <circle cx="12.7" cy="5.6" r="1" fill="#facc15" />
            <circle cx="14.4" cy="8" r="1" fill="#facc15" />
            <circle cx="14.1" cy="10.8" r="1" fill="#facc15" />
            <circle cx="12" cy="12.6" r="1" fill="#facc15" />
          </>
        );
      case 'ja':
        return (
          <>
            <rect width="24" height="24" fill="#ffffff" />
            <circle cx="12" cy="12" r="5.8" fill="#dc2626" />
          </>
        );
      case 'ko':
        return (
          <>
            <rect width="24" height="24" fill="#ffffff" />
            <path d="M12 6.2A5.8 5.8 0 0 1 12 17.8A2.9 2.9 0 0 1 12 12A2.9 2.9 0 0 0 12 6.2Z" fill="#dc2626" />
            <path d="M12 17.8A5.8 5.8 0 0 1 12 6.2A2.9 2.9 0 0 1 12 12A2.9 2.9 0 0 0 12 17.8Z" fill="#1d4ed8" />
            <path d="M4.5 6.8L6.8 4.5M17.2 4.5L19.5 6.8M4.5 17.2L6.8 19.5M17.2 19.5L19.5 17.2" stroke="#111827" strokeWidth="1.6" strokeLinecap="round" />
          </>
        );
      case 'ur':
        return (
          <>
            <rect width="7" height="24" fill="#ffffff" />
            <rect x="7" width="17" height="24" fill="#15803d" />
            <circle cx="15" cy="12" r="4.8" fill="#ffffff" />
            <circle cx="16.4" cy="11.2" r="3.9" fill="#15803d" />
            <circle cx="17.8" cy="9.6" r="1.3" fill="#ffffff" />
          </>
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className="shrink-0 rounded-full ring-1 ring-slate-200 dark:ring-slate-700"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>{renderArtwork()}</g>
    </svg>
  );
};

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  language,
  onChange,
  placement = 'down',
  align = 'end',
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const currentLang = SUPPORTED_LANGUAGES.find((l) => l.code === language);

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={currentLang?.nativeName ?? language}
        className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
      >
        <FlagSymbol code={language} size={26} />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Language"
          className={`absolute z-50 ${
            placement === 'up' ? 'bottom-full mb-2' : 'top-full mt-2'
          } ${
            align === 'start' ? 'start-0' : 'end-0'
          } w-[252px] rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-2 shadow-xl`}
        >
          <div className="grid grid-cols-5 gap-1.5">
            {SUPPORTED_LANGUAGES.map((item) => {
              const active = item.code === language;
              return (
                <button
                  key={item.code}
                  type="button"
                  role="option"
                  aria-selected={active}
                  aria-label={item.nativeName}
                  onClick={() => {
                    onChange(item.code);
                    setOpen(false);
                  }}
                  className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl transition-all ${
                    active
                      ? 'bg-teal-50 dark:bg-teal-950/70 ring-2 ring-teal-500'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <FlagSymbol code={item.code} size={26} />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
