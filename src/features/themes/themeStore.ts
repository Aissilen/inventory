import { defineStore } from 'pinia';
import { ref, watch } from 'vue';

type Theme = 'light' | 'dark';

export const useThemeStore = defineStore('theme', () => {
  const saved = localStorage.getItem('theme') as Theme | null;
  const theme = ref<Theme>(saved || 'dark');

  watch(
    theme,
    (value) => {
      document.documentElement.setAttribute('data-theme', value);
      localStorage.setItem('theme', value);
    },
    { immediate: true },
  );

  const toggleTheme = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark';
  };

  return { theme, toggleTheme };
});
