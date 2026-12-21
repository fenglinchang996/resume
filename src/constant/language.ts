import type { Language } from '@/types/language';

export enum Lang {
  EN = 'EN',
  ZHT = 'ZHT',
}

export const LANGUAGE_OPTIONS: Record<Lang, Language> = {
  EN: { text: 'English', value: Lang.EN, htmlLang: 'en' },
  ZHT: { text: '繁體中文', value: Lang.ZHT, htmlLang: 'zh-Hant' },
};

export const USER_LANGUAGE_KEY = 'user-language';

export const DEFAULT_LANGUAGE = Lang.EN;
