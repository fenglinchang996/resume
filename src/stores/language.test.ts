import { describe, test, expect, beforeEach, vi, afterEach } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import * as LanguageUtils from '@/utils/languageUtils';
import { DEFAULT_LANGUAGE, Lang, LANGUAGE_OPTIONS } from '@/constant/language';
import { useLanguageStore } from './language';

describe('Language Store', () => {
  const setUserLanguageSpy = vi
    .spyOn(LanguageUtils, 'setUserLanguage')
    .mockImplementation(() => undefined);
  const resolveInitialLanguageSpy = vi
    .spyOn(LanguageUtils, 'resolveInitialLanguage')
    .mockImplementation(() => DEFAULT_LANGUAGE);

  beforeEach(() => {
    setActivePinia(createPinia());
    document.documentElement.lang = '';
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  test('initial language from resolver', () => {
    const store = useLanguageStore();

    expect(resolveInitialLanguageSpy).toHaveBeenCalledOnce();
    expect(store.language).toEqual(LANGUAGE_OPTIONS[DEFAULT_LANGUAGE]);
    expect(document.documentElement.lang).toBe('en');
  });

  test('initial language ZHT when resolver returns ZHT', () => {
    resolveInitialLanguageSpy.mockReturnValueOnce(Lang.ZHT);
    const store = useLanguageStore();

    expect(store.language).toEqual(LANGUAGE_OPTIONS.ZHT);
    expect(document.documentElement.lang).toBe('zh-Hant');
  });

  test('switch language', () => {
    const store = useLanguageStore();

    store.switchLanguage(Lang.ZHT);

    expect(setUserLanguageSpy).toHaveBeenCalledWith(Lang.ZHT);
    expect(store.language).toEqual(LANGUAGE_OPTIONS.ZHT);
    expect(document.documentElement.lang).toBe('zh-Hant');

    store.switchLanguage(Lang.EN);

    expect(setUserLanguageSpy).toHaveBeenCalledWith(Lang.EN);
    expect(store.language).toEqual(LANGUAGE_OPTIONS.EN);
    expect(document.documentElement.lang).toBe('en');
  });
});
