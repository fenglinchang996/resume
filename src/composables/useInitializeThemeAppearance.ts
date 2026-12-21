import { onMounted, onUnmounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useThemeAppearanceStore } from '@/stores/themeAppearance';
import { ThemeAppearance } from '@/constant/theme';
import {
  getPrefersColorScheme,
  getUserThemeAppearance,
} from '@/utils/themeUtils';

export const useInitializeThemeAppearance = () => {
  const themeStore = useThemeAppearanceStore();
  const { themeAppearance } = storeToRefs(themeStore);
  let wasDarkBeforePrint = false;

  const handleBeforePrint = () => {
    if (document.documentElement.classList.contains('dark')) {
      wasDarkBeforePrint = true;
      document.documentElement.classList.remove('dark');
    }
  };

  const handleAfterPrint = () => {
    if (wasDarkBeforePrint) {
      document.documentElement.classList.add('dark');
      wasDarkBeforePrint = false;
    }
  };

  onMounted(() => {
    themeAppearance.value =
      getUserThemeAppearance() ||
      getPrefersColorScheme() ||
      ThemeAppearance.Light;
    window.addEventListener('beforeprint', handleBeforePrint);
    window.addEventListener('afterprint', handleAfterPrint);
  });

  onUnmounted(() => {
    window.removeEventListener('beforeprint', handleBeforePrint);
    window.removeEventListener('afterprint', handleAfterPrint);
  });
};
