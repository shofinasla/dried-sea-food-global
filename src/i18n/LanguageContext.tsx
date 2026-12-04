import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  SupportedLanguage,
  SUPPORTED_LANGUAGES,
  LanguageOption,
  TRANSLATIONS,
  TranslationSchema
} from './translations';
import {
  ALL_LOCALES,
  BASE_URL,
  DEFAULT_LOCALE,
  OG_LOCALE_MAP,
  RTL_LOCALES,
  buildCanonicalUrl,
  buildLocalizedPath,
  isSupportedLocale,
  parseLocalePath
} from './config';
import { UiCopy, getUiCopy } from './uiCopy';

export { buildLocalizedPath, parseLocalePath } from './config';

interface LanguageContextType {
  currentLang: SupportedLanguage;
  langPrefix: string;
  subPath: string;
  setLanguage: (lang: SupportedLanguage) => void;
  t: TranslationSchema;
  ui: UiCopy;
  dir: 'ltr' | 'rtl';
  currentLanguageOption: LanguageOption;
  availableLanguages: LanguageOption[];
  getLocalizedPath: (targetLang: SupportedLanguage, customPath?: string, customSearch?: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const getLanguageFromPathname = (pathname: string): SupportedLanguage => {
  return parseLocalePath(pathname).lang;
};

function detectInitialState(): { lang: SupportedLanguage; pathname: string } {
  if (typeof window === 'undefined') {
    return { lang: DEFAULT_LOCALE, pathname: '/' };
  }

  const rawPathname = window.location.pathname || '/';
  const rawSearch = window.location.search || '';
  const rawHash = window.location.hash || '';
  const parsed = parseLocalePath(rawPathname);

  // Migrate legacy ?lang=<code> safely without dropping subpath, ?commodity=..., or #hash
  const urlParams = new URLSearchParams(rawSearch);
  const queryLang = urlParams.get('lang');
  if (queryLang && isSupportedLocale(queryLang)) {
    const cleanTarget = buildLocalizedPath(queryLang, rawPathname, rawSearch, rawHash);
    window.history.replaceState({}, '', cleanTarget);
    return { lang: queryLang, pathname: cleanTarget.split('?')[0].split('#')[0] };
  }

  // Normalize explicit /en or /en/* cleanly to canonical English path (/ or /*)
  if (parsed.isExplicitEn) {
    const cleanTarget = buildLocalizedPath('en', rawPathname, rawSearch, rawHash);
    window.history.replaceState({}, '', cleanTarget);
    return { lang: 'en', pathname: cleanTarget.split('?')[0].split('#')[0] };
  }

  // Strict URL-driven source of truth: '/' -> 'en', '/ja/' -> 'ja', etc.
  return { lang: parsed.lang, pathname: rawPathname };
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [{ lang: currentLang, pathname: trackedPathname }, setRouteState] = useState<{
    lang: SupportedLanguage;
    pathname: string;
  }>(() => detectInitialState());

  const parsedCurrent = parseLocalePath(trackedPathname);

  // Helper to get localized path preserving current subpath or building target subpath
  const getLocalizedPath = useCallback(
    (targetLang: SupportedLanguage, customPath?: string, customSearch?: string) => {
      if (typeof window === 'undefined') {
        return buildLocalizedPath(targetLang, customPath || '/');
      }
      const basePath = customPath ?? window.location.pathname;
      const baseSearch = customSearch ?? (customPath === undefined ? window.location.search : '');
      const baseHash = customPath === undefined ? window.location.hash : '';
      return buildLocalizedPath(targetLang, basePath, baseSearch, baseHash);
    },
    []
  );

  // Safe language switch updating browser URL in-place while preserving current subpath & query params
  const setLanguage = useCallback((lang: SupportedLanguage) => {
    if (typeof window === 'undefined') {
      setRouteState({ lang, pathname: lang === DEFAULT_LOCALE ? '/' : `/${lang}/` });
      return;
    }

    try {
      localStorage.setItem('dsg_lang', lang);
    } catch {
      // Ignore storage failures
    }

    const targetUrl = buildLocalizedPath(
      lang,
      window.location.pathname,
      window.location.search,
      window.location.hash
    );
    const nextPathname = targetUrl.split('?')[0].split('#')[0];

    window.history.pushState({}, '', targetUrl);
    setRouteState({ lang, pathname: nextPathname });
    window.dispatchEvent(new PopStateEvent('popstate'));
  }, []);

  // Listen to browser navigation (Back / Forward / programmatic pushState popstate)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handlePopState = () => {
      const nextPathname = window.location.pathname || '/';
      const parsed = parseLocalePath(nextPathname);
      if (parsed.isExplicitEn) {
        const cleanTarget = buildLocalizedPath(
          'en',
          nextPathname,
          window.location.search,
          window.location.hash
        );
        window.history.replaceState({}, '', cleanTarget);
        setRouteState({
          lang: 'en',
          pathname: cleanTarget.split('?')[0].split('#')[0]
        });
        return;
      }
      setRouteState({ lang: parsed.lang, pathname: nextPathname });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const currentLanguageOption =
    SUPPORTED_LANGUAGES.find((l) => l.code === currentLang) || SUPPORTED_LANGUAGES[0];
  const dir: 'ltr' | 'rtl' = RTL_LOCALES.includes(currentLang) ? 'rtl' : 'ltr';
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const ui = getUiCopy(currentLang);

  // Sync HTML attributes, Canonical URL, 11 Hreflang alternates + x-default, and OG URL/locale
  useEffect(() => {
    if (typeof document === 'undefined') return;

    document.documentElement.lang = currentLang;
    document.documentElement.dir = dir;

    const activeSubPath = parsedCurrent.subPath || '/';
    const canonicalUrl = buildCanonicalUrl(currentLang, activeSubPath);

    let canonicalLink =
      document.querySelector('link#meta-canonical') ||
      document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('id', 'meta-canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const updateHreflang = (hreflang: string, href: string) => {
      let el = document.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`);
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', 'alternate');
        el.setAttribute('hreflang', hreflang);
        document.head.appendChild(el);
      }
      el.setAttribute('href', href);
    };

    updateHreflang('x-default', `${BASE_URL}${activeSubPath}`);
    ALL_LOCALES.forEach((code) => {
      updateHreflang(code, buildCanonicalUrl(code, activeSubPath));
    });

    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) {
      ogLocale.setAttribute('content', OG_LOCALE_MAP[currentLang] || 'en_US');
    }

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute('content', canonicalUrl);
    }

    const twitterUrl = document.querySelector('meta[name="twitter:url"]');
    if (twitterUrl) {
      twitterUrl.setAttribute('content', canonicalUrl);
    }
  }, [currentLang, dir, parsedCurrent.subPath]);

  return (
    <LanguageContext.Provider
      value={{
        currentLang,
        langPrefix: parsedCurrent.langPrefix,
        subPath: parsedCurrent.subPath,
        setLanguage,
        t,
        ui,
        dir,
        currentLanguageOption,
        availableLanguages: SUPPORTED_LANGUAGES,
        getLocalizedPath
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
};
