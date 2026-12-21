import { defineComponent } from 'vue';
import { setActivePinia, createPinia, storeToRefs } from 'pinia';
import { describe, test, expect, vi, beforeEach, afterEach } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import * as themeUtils from '@/utils/themeUtils';
import { ThemeAppearance } from '@/constant/theme';
import { useThemeAppearanceStore } from '@/stores/themeAppearance';
import { useInitializeThemeAppearance } from './useInitializeThemeAppearance';

const TestComponent = defineComponent({
  setup() {
    const themeAppearanceStore = useThemeAppearanceStore();
    const { themeAppearance } = storeToRefs(themeAppearanceStore);

    useInitializeThemeAppearance();

    return {
      themeAppearance,
    };
  },
  render() {
    return null;
  },
});

describe('test useInitializeThemeAppearance composable', () => {
  const getUserThemeAppearanceSpy = vi
    .spyOn(themeUtils, 'getUserThemeAppearance')
    .mockImplementation(() => undefined);
  const getPrefersColorSchemeSpy = vi
    .spyOn(themeUtils, 'getPrefersColorScheme')
    .mockImplementation(() => undefined);
  let activeWrapper: { unmount: () => void } | undefined;

  beforeEach(() => {
    setActivePinia(createPinia());
    document.documentElement.classList.remove('dark');
  });

  afterEach(() => {
    activeWrapper?.unmount();
    activeWrapper = undefined;
    document.documentElement.classList.remove('dark');
    vi.clearAllMocks();
  });

  test('get theme appearance when component mounted', async () => {
    getPrefersColorSchemeSpy.mockImplementation(() => ThemeAppearance.Dark);
    const wrapper = mount(TestComponent);
    activeWrapper = wrapper;

    await flushPromises();

    expect(getUserThemeAppearanceSpy).toHaveBeenCalledOnce();
    expect(getPrefersColorSchemeSpy).toHaveBeenCalledOnce();
    expect(wrapper.vm.themeAppearance).toBe(ThemeAppearance.Dark);
  });

  test('removes dark class on beforeprint and restores it on afterprint', async () => {
    document.documentElement.classList.add('dark');
    const wrapper = mount(TestComponent);
    activeWrapper = wrapper;

    await flushPromises();

    window.dispatchEvent(new Event('beforeprint'));
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    window.dispatchEvent(new Event('afterprint'));
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  test('keeps dark class absent across print events in light mode', async () => {
    const wrapper = mount(TestComponent);
    activeWrapper = wrapper;

    await flushPromises();

    window.dispatchEvent(new Event('beforeprint'));
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    window.dispatchEvent(new Event('afterprint'));
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  test('stops mutating html classList on beforeprint after unmount', async () => {
    const wrapper = mount(TestComponent);

    await flushPromises();
    wrapper.unmount();

    document.documentElement.classList.add('dark');
    window.dispatchEvent(new Event('beforeprint'));

    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });
});
