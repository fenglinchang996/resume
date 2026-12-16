import { describe, test, expect, afterEach, vi } from 'vitest';
import {
  detectBrowserLanguage,
  getUserLanguage,
  resolveInitialLanguage,
  setUserLanguage,
} from './languageUtils';
import { DEFAULT_LANGUAGE, Lang } from '@/constant/language';

describe('test language utils', () => {
  afterEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  describe('test getUserLanguage', () => {
    test('should be no user-set language', () => {
      expect(getUserLanguage()).toBeNull();
    });

    test('should get user language ZHT setting', () => {
      setUserLanguage(Lang.ZHT);

      expect(getUserLanguage()).toBe(Lang.ZHT);
    });
  });

  describe('test setUserLanguage', () => {
    test('should persist EN explicitly in local storage', () => {
      setUserLanguage(Lang.EN);

      expect(getUserLanguage()).toBe(Lang.EN);
    });

    test('should set user language to ZHT', () => {
      setUserLanguage(Lang.ZHT);

      expect(getUserLanguage()).toBe(Lang.ZHT);
    });
  });

  describe('test detectBrowserLanguage', () => {
    test('detects zh-TW as ZHT', () => {
      vi.spyOn(window.navigator, 'languages', 'get').mockReturnValue([
        'zh-TW',
        'en-US',
      ]);

      expect(detectBrowserLanguage()).toBe(Lang.ZHT);
    });

    test('detects zh-Hant and zh-HK as ZHT', () => {
      vi.spyOn(window.navigator, 'languages', 'get').mockReturnValue([
        'zh-Hant',
      ]);
      expect(detectBrowserLanguage()).toBe(Lang.ZHT);

      vi.spyOn(window.navigator, 'languages', 'get').mockReturnValue(['zh-HK']);
      expect(detectBrowserLanguage()).toBe(Lang.ZHT);
    });

    test('respects preference order when en comes before zh', () => {
      vi.spyOn(window.navigator, 'languages', 'get').mockReturnValue([
        'en-US',
        'zh-TW',
      ]);

      expect(detectBrowserLanguage()).toBe(Lang.EN);
    });

    test('skips unsupported languages to find first supported one', () => {
      vi.spyOn(window.navigator, 'languages', 'get').mockReturnValue([
        'ja-JP',
        'zh-TW',
      ]);

      expect(detectBrowserLanguage()).toBe(Lang.ZHT);
    });

    test('falls back to navigator.language when navigator.languages is empty', () => {
      vi.spyOn(window.navigator, 'languages', 'get').mockReturnValue([]);
      vi.spyOn(window.navigator, 'language', 'get').mockReturnValue('zh-TW');

      expect(detectBrowserLanguage()).toBe(Lang.ZHT);
    });

    test('returns null when no supported language matches', () => {
      vi.spyOn(window.navigator, 'languages', 'get').mockReturnValue([
        'ja-JP',
        'fr-FR',
      ]);
      expect(detectBrowserLanguage()).toBeNull();

      vi.spyOn(window.navigator, 'languages', 'get').mockReturnValue([]);
      vi.spyOn(window.navigator, 'language', 'get').mockReturnValue('');
      expect(detectBrowserLanguage()).toBeNull();
    });
  });

  describe('test resolveInitialLanguage', () => {
    test('prefers saved user language over browser language', () => {
      vi.spyOn(window.navigator, 'languages', 'get').mockReturnValue(['zh-TW']);
      setUserLanguage(Lang.EN);

      expect(resolveInitialLanguage()).toBe(Lang.EN);
    });

    test('uses browser language when no saved language exists', () => {
      vi.spyOn(window.navigator, 'languages', 'get').mockReturnValue(['zh-TW']);

      expect(resolveInitialLanguage()).toBe(Lang.ZHT);
    });

    test('falls back to default language when browser language is unsupported', () => {
      vi.spyOn(window.navigator, 'languages', 'get').mockReturnValue(['ja-JP']);

      expect(resolveInitialLanguage()).toBe(DEFAULT_LANGUAGE);
    });
  });
});
