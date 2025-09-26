<template>
  <button
    :class="['btn', variant, size]"
    v-bind="$attrs"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
  interface ButtonProps {
    variant?: 'primary' | 'secondary' | 'danger';
    size?: 'small' | 'large';
  }

  defineProps<ButtonProps>();
</script>

<style scoped>
  .btn {
    border: none;
    border-radius: var(--radius-sm);
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s, transform 0.1s;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    padding: 0 var(--spacing-sm);
    user-select: none;
    font-family: var(--font-family);
  }

  /* Ховер-анимация */
  .btn:hover {
    transform: translateY(-1px);
  }
  .btn:active {
    transform: translateY(0);
  }

  /* 🎨 Цвета */
  .btn.primary {
    background-color: var(--color-primary);
    color: #fff;
  }
  .btn.primary:hover {
    background-color: var(--color-primary-hover);
  }

  .btn.secondary {
    background-color: var(--color-secondary);
    color: var(--color-text);
  }
  .btn.secondary:hover {
    background-color: var(--color-secondary-hover);
  }

  .btn.danger {
    background-color: var(--color-danger);
    color: #fff;
  }
  .btn.danger:hover {
    background-color: var(--color-danger-hover);
  }

  /* 📐 Размеры */
  .btn.small {
    min-width: 32px;
    min-height: 32px;
    font-size: 14px;
    padding: 0 8px;
  }
  .btn.large {
    min-width: 48px;
    min-height: 48px;
    font-size: 16px;
    padding: 0 12px;
  }
</style>
