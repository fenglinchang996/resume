import { DEFAULT_LANGUAGE, Lang, USER_LANGUAGE_KEY } from '@/constant/language';

export function isLang(language: string): language is Lang {
  return Object.values(Lang).includes(language as Lang);
}

export function getUserLanguage(): Lang | null {
  const userLang = window.localStorage.getItem(USER_LANGUAGE_KEY);
  if (userLang && isLang(userLang)) {
    return userLang;
  }
  return null;
}

export function setUserLanguage(selectedLanguage: Lang): void {
  window.localStorage.setItem(USER_LANGUAGE_KEY, selectedLanguage);
}

export function detectBrowserLanguage(): Lang | null {
  const candidates = navigator.languages?.length
    ? navigator.languages
    : navigator.language
      ? [navigator.language]
      : [];

  for (const rawLang of candidates) {
    const normalized = rawLang.trim().toLowerCase();
    if (normalized.startsWith('zh')) {
      return Lang.ZHT;
    }
    if (normalized.startsWith('en')) {
      return Lang.EN;
    }
  }

  return null;
}

export function resolveInitialLanguage(): Lang {
  return getUserLanguage() ?? detectBrowserLanguage() ?? DEFAULT_LANGUAGE;
}
