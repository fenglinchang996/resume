import { beforeEach, describe, test, expect } from 'vitest';
import { nextTick } from 'vue';
import { mount } from '@vue/test-utils';
import { createTestingPinia } from '@pinia/testing';
import PdfDownload from './PdfDownload.vue';
import { Lang } from '@/constant/language';
import { useLanguageStore } from '@/stores/language';

describe('PdfDownload Component', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  test('links to the active language PDF and updates on language switch', async () => {
    const wrapper = mount(PdfDownload, {
      global: {
        plugins: [createTestingPinia({ stubActions: false })],
      },
    });

    const link = wrapper.get('a');
    expect(link.attributes('href')).toBe('/resume-en.pdf');
    expect(link.attributes('download')).toBe('Feng-Lin_Chang_Resume_EN.pdf');
    expect(link.attributes('title')).toBe('Download PDF');
    expect(link.attributes('aria-label')).toBe('Download PDF');

    useLanguageStore().switchLanguage(Lang.ZHT);
    await nextTick();

    expect(link.attributes('href')).toBe('/resume-zh.pdf');
    expect(link.attributes('download')).toBe('Feng-Lin_Chang_Resume_ZHT.pdf');
    expect(link.attributes('title')).toBe('下載 PDF');
    expect(link.attributes('aria-label')).toBe('下載 PDF');
  });
});
