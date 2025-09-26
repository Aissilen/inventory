<template>
  <button
    class="theme-switcher"
    @click="themeStore.toggleTheme()"
  >
    {{ themeStore.theme === 'dark' ? '🌞' : '🌙' }}
  </button>
</template>

<script setup lang="ts">
  import { useThemeStore } from '../themeStore';
  const themeStore = useThemeStore();
</script>

<style scoped>
  .theme-switcher {
    position: fixed;
    bottom: var(--spacing-lg);
    right: var(--spacing-lg);
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: none;
    cursor: pointer;
    font-size: 20px;
    background: var(--color-surface-alt);
    color: var(--color-text);
    box-shadow: var(--shadow-md);
    display: flex;
    justify-content: center;
    align-items: center;
    transition: background-color 0.3s ease, transform 0.1s, color 0.3s ease;
    z-index: 999;
  }

  .theme-switcher:hover {
    transform: translateY(-2px);
    background: var(--color-surface);
  }

  .theme-switcher:active {
    transform: translateY(0);
  }
</style>
