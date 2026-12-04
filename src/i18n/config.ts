import { SupportedLanguage } from './translations';

export const BASE_URL = 'https://www.driedseafoodglobal.com';

export const DEFAULT_LOCALE: SupportedLanguage = 'en';

export const ALL_LOCALES: readonly SupportedLanguage[] = [
  'en',
  'id',
  'zh',
  'ja',
  'ko',
  'ar',
  'es',
  'fr',
  'de',
  'vi',
  'ru'
] as const;

export const NON_DEFAULT_LOCALES: readonly SupportedLanguage[] = ALL_LOCALES.filter(
  (l) => l !== DEFAULT_LOCALE
);

export const RTL_LOCALES: readonly SupportedLanguage[] = ['ar'];

export const OG_LOCALE_MAP: Record<SupportedLanguage, string> = {
  en: 'en_US',
  id: 'id_ID',
  zh: 'zh_CN',
  ja: 'ja_JP',
  ko: 'ko_KR',
  ar: 'ar_SA',
  es: 'es_ES',
  fr: 'fr_FR',
  de: 'de_DE',
  vi: 'vi_VN',
  ru: 'ru_RU'
};

export const INTL_LOCALE_MAP: Record<SupportedLanguage, string> = {
  en: 'en-US',
  id: 'id-ID',
  zh: 'zh-CN',
  ja: 'ja-JP',
  ko: 'ko-KR',
  ar: 'ar-SA',
  es: 'es-ES',
  fr: 'fr-FR',
  de: 'de-DE',
  vi: 'vi-VN',
  ru: 'ru-RU'
};

export function isSupportedLocale(value: string | null | undefined): value is SupportedLanguage {
  if (!value) return false;
  return (ALL_LOCALES as readonly string[]).includes(value.toLowerCase());
}

export interface ParsedLocalePath {
  lang: SupportedLanguage;
  langPrefix: string;
  subPath: string;
  isExplicitEn: boolean;
}

/**
 * Safely extracts locale prefix and normalized subPath from a URL pathname.
 * Never corrupts root locale segments like /ja or /ja/ into /a.
 */
export function parseLocalePath(pathname: string): ParsedLocalePath {
  const raw = (pathname || '/').split('?')[0].split('#')[0];
  const collapsed = raw.replace(/\/+/g, '/').replace(/\/+$/, '') || '/';

  const match = collapsed.match(/^\/(en|id|zh|ja|ko|ar|es|fr|de|vi|ru)(?:\/(.*))?$/i);
  if (match) {
    const matchedCode = match[1].toLowerCase() as SupportedLanguage;
    const remainder = match[2] ? `/${match[2]}` : '/';
    const cleanSub = remainder === '/index.html' ? '/' : remainder;

    if (matchedCode === 'en') {
      return {
        lang: 'en',
        langPrefix: '',
        subPath: cleanSub,
        isExplicitEn: true
      };
    }

    return {
      lang: matchedCode,
      langPrefix: `/${matchedCode}`,
      subPath: cleanSub,
      isExplicitEn: false
    };
  }

  return {
    lang: 'en',
    langPrefix: '',
    subPath: collapsed === '/index.html' ? '/' : collapsed,
    isExplicitEn: false
  };
}

/**
 * Builds a clean localized pathname while preserving subpath, optional non-lang search string, and hash.
 * Admin routes remain unprefixed.
 */
export function buildLocalizedPath(
  targetLang: SupportedLanguage,
  currentPath: string = '/',
  search: string = '',
  hash: string = ''
): string {
  // Handle incoming hash/query inside currentPath safely if passed inline
  let rawPath = currentPath || '/';
  let inlineQuery = '';
  let inlineHash = '';

  const hashIdx = rawPath.indexOf('#');
  if (hashIdx >= 0) {
    inlineHash = rawPath.slice(hashIdx);
    rawPath = rawPath.slice(0, hashIdx);
  }
  const queryIdx = rawPath.indexOf('?');
  if (queryIdx >= 0) {
    inlineQuery = rawPath.slice(queryIdx);
    rawPath = rawPath.slice(0, queryIdx);
  }

  const { subPath } = parseLocalePath(rawPath);
  const effectiveSearch = search || inlineQuery;
  const effectiveHash = hash || inlineHash;

  let cleanSearch = '';
  if (effectiveSearch) {
    const params = new URLSearchParams(
      effectiveSearch.startsWith('?') ? effectiveSearch.slice(1) : effectiveSearch
    );
    params.delete('lang');
    const serialized = params.toString();
    if (serialized) cleanSearch = `?${serialized}`;
  }

  // Keep admin dashboard unprefixed
  if (subPath === '/admin' || subPath.startsWith('/admin/')) {
    return `${subPath}${cleanSearch}${effectiveHash}`;
  }

  let localizedPathname: string;
  if (targetLang === DEFAULT_LOCALE) {
    localizedPathname = subPath || '/';
  } else {
    localizedPathname = subPath === '/' ? `/${targetLang}/` : `/${targetLang}${subPath}`;
  }

  return `${localizedPathname}${cleanSearch}${effectiveHash}`;
}

export function buildCanonicalUrl(lang: SupportedLanguage, subPath: string = '/'): string {
  const path = buildLocalizedPath(lang, subPath);
  return `${BASE_URL}${path}`;
}

export function formatLocalizedDate(
  isoDate: string | undefined,
  fallbackText: string,
  lang: SupportedLanguage
): string {
  if (!isoDate) return fallbackText;
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return fallbackText;
  try {
    return new Intl.DateTimeFormat(INTL_LOCALE_MAP[lang] || 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(parsed);
  } catch {
    return fallbackText;
  }
}
