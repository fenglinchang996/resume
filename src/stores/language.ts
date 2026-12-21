import { ref } from 'vue';
import { defineStore } from 'pinia';
import type { Language } from '@/types/language';
import { Lang, LANGUAGE_OPTIONS } from '@/constant/language';
import {
  resolveInitialLanguage,
  setUserLanguage,
} from '@/utils/languageUtils';

export const useLanguageStore = defineStore('language', () => {
  const language = ref<Language>(LANGUAGE_OPTIONS[resolveInitialLanguage()]);
  document.documentElement.lang = language.value.htmlLang;

  function switchLanguage(lang: Lang) {
    language.value = LANGUAGE_OPTIONS[lang];
    document.documentElement.lang = language.value.htmlLang;
    setUserLanguage(lang);
  }

  return { language, switchLanguage };
});
