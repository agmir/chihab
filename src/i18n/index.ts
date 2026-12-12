import type {CreatureMood, LanguageCode} from '../types/habipal';
import {ar} from './ar';
import {en, type TranslationDict} from './en';
import {ENCOURAGING_MESSAGES_AR} from './messages_ar';
import {ENCOURAGING_MESSAGES_EN} from './messages_en';

const DEFAULT_FALLBACK_TRANSLATIONS: Record<LanguageCode, TranslationDict> = {
  en,
  ar,
  es: en,
  fr: en,
  de: en,
  it: en,
  pt: en,
  ru: en,
  tr: en,
  id: en,
  hi: en,
  zh: en,
  ja: en,
  ko: en,
  ur: ar,
};

export const TRANSLATIONS: Record<LanguageCode, TranslationDict> = {
  ...DEFAULT_FALLBACK_TRANSLATIONS,
};

export const ENCOURAGING_MESSAGES: Record<LanguageCode, Record<CreatureMood, string[]>> = {
  en: ENCOURAGING_MESSAGES_EN,
  ar: ENCOURAGING_MESSAGES_AR,
  es: ENCOURAGING_MESSAGES_EN,
  fr: ENCOURAGING_MESSAGES_EN,
  de: ENCOURAGING_MESSAGES_EN,
  it: ENCOURAGING_MESSAGES_EN,
  pt: ENCOURAGING_MESSAGES_EN,
  ru: ENCOURAGING_MESSAGES_EN,
  tr: ENCOURAGING_MESSAGES_EN,
  id: ENCOURAGING_MESSAGES_EN,
  hi: ENCOURAGING_MESSAGES_EN,
  zh: ENCOURAGING_MESSAGES_EN,
  ja: ENCOURAGING_MESSAGES_EN,
  ko: ENCOURAGING_MESSAGES_EN,
  ur: ENCOURAGING_MESSAGES_AR,
};

export const SUPPORTED_LANGUAGES: Array<{
  code: LanguageCode;
  nativeName: string;
  shortLabel: string;
  dir: 'ltr' | 'rtl';
}> = [
  {code: 'en', nativeName: 'English', shortLabel: 'EN', dir: 'ltr'},
  {code: 'ar', nativeName: 'العربية', shortLabel: 'AR', dir: 'rtl'},
  {code: 'es', nativeName: 'Español', shortLabel: 'ES', dir: 'ltr'},
  {code: 'fr', nativeName: 'Français', shortLabel: 'FR', dir: 'ltr'},
  {code: 'de', nativeName: 'Deutsch', shortLabel: 'DE', dir: 'ltr'},
  {code: 'it', nativeName: 'Italiano', shortLabel: 'IT', dir: 'ltr'},
  {code: 'pt', nativeName: 'Português', shortLabel: 'PT', dir: 'ltr'},
  {code: 'ru', nativeName: 'Русский', shortLabel: 'RU', dir: 'ltr'},
  {code: 'tr', nativeName: 'Türkçe', shortLabel: 'TR', dir: 'ltr'},
  {code: 'id', nativeName: 'Indonesia', shortLabel: 'ID', dir: 'ltr'},
  {code: 'hi', nativeName: 'हिन्दी', shortLabel: 'HI', dir: 'ltr'},
  {code: 'zh', nativeName: '中文', shortLabel: 'ZH', dir: 'ltr'},
  {code: 'ja', nativeName: '日本語', shortLabel: 'JA', dir: 'ltr'},
  {code: 'ko', nativeName: '한국어', shortLabel: 'KO', dir: 'ltr'},
  {code: 'ur', nativeName: 'اردو', shortLabel: 'UR', dir: 'rtl'},
];

const loadedSet = new Set<LanguageCode>(['en', 'ar']);
let loadedExtraMessages = false;
const listeners = new Set<() => void>();

export function subscribeI18n(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notifyI18n(): void {
  listeners.forEach((fn) => fn());
}

async function importLanguageModule(code: Exclude<LanguageCode, 'en' | 'ar'>): Promise<TranslationDict> {
  switch (code) {
    case 'es':
      return (await import('./es')).es;
    case 'fr':
      return (await import('./fr')).fr;
    case 'de':
      return (await import('./de')).de;
    case 'it':
      return (await import('./it')).it;
    case 'pt':
      return (await import('./pt')).pt;
    case 'ru':
      return (await import('./ru')).ru;
    case 'tr':
      return (await import('./tr')).tr;
    case 'id':
      return (await import('./id')).id;
    case 'hi':
      return (await import('./hi')).hi;
    case 'zh':
      return (await import('./zh')).zh;
    case 'ja':
      return (await import('./ja')).ja;
    case 'ko':
      return (await import('./ko')).ko;
    case 'ur':
      return (await import('./ur')).ur;
  }
}

export async function ensureLanguageLoaded(code: LanguageCode): Promise<void> {
  if (loadedSet.has(code) && (code === 'en' || code === 'ar' || loadedExtraMessages)) {
    return;
  }
  if (code !== 'en' && code !== 'ar') {
    const [dict, extraMsgs] = await Promise.all([
      loadedSet.has(code) ? Promise.resolve(TRANSLATIONS[code]) : importLanguageModule(code),
      loadedExtraMessages ? Promise.resolve(null) : import('./messages_extra'),
    ]);
    TRANSLATIONS[code] = dict;
    loadedSet.add(code);
    if (extraMsgs && !loadedExtraMessages) {
      const entries = Object.entries(extraMsgs.EXTRA_ENCOURAGING_MESSAGES) as Array<
        [Exclude<LanguageCode, 'en' | 'ar'>, Record<CreatureMood, string[]>]
      >;
      for (const [k, msgs] of entries) {
        ENCOURAGING_MESSAGES[k] = msgs;
      }
      loadedExtraMessages = true;
    }
    notifyI18n();
  }
}

export function getLanguageDirection(code: LanguageCode): 'ltr' | 'rtl' {
  return SUPPORTED_LANGUAGES.find((l) => l.code === code)?.dir ?? 'ltr';
}

export function detectDeviceLanguage(): LanguageCode {
  if (typeof navigator === 'undefined') return 'en';
  const lang = (navigator.language || 'en').toLowerCase();
  if (lang.startsWith('ar')) return 'ar';
  if (lang.startsWith('ur')) return 'ur';
  if (lang.startsWith('es')) return 'es';
  if (lang.startsWith('fr')) return 'fr';
  if (lang.startsWith('de')) return 'de';
  if (lang.startsWith('it')) return 'it';
  if (lang.startsWith('pt')) return 'pt';
  if (lang.startsWith('ru')) return 'ru';
  if (lang.startsWith('tr')) return 'tr';
  if (lang.startsWith('id') || lang.startsWith('ms')) return 'id';
  if (lang.startsWith('hi')) return 'hi';
  if (lang.startsWith('zh')) return 'zh';
  if (lang.startsWith('ja')) return 'ja';
  if (lang.startsWith('ko')) return 'ko';
  return 'en';
}

export function interpolate(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    vars[key] !== undefined ? String(vars[key]) : `{${key}}`,
  );
}

export function getDailyEncouragingMessage(
  language: LanguageCode,
  mood: CreatureMood,
  dateKey: string,
  completedCount: number,
): string {
  const pool = ENCOURAGING_MESSAGES[language]?.[mood] ?? ENCOURAGING_MESSAGES.en[mood];
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) % 100000;
  }
  const index = (hash + completedCount) % pool.length;
  return pool[index];
}
