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
    border-radius: 6px;
    font-weight: bold;
    cursor: pointer;
    transition: background 0.2s, transform 0.1s;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    padding: 0 12px;
    user-select: none;
  }

  .btn:hover {
    transform: translateY(-1px);
  }

  .btn:active {
    transform: translateY(0);
  }

  .btn.primary {
    background-color: #4caf50;
    color: white;
  }

  .btn.primary:hover {
    background-color: #45a049;
  }

  .btn.secondary {
    background-color: #e0e0e0;
    color: #333;
  }

  .btn.secondary:hover {
    background-color: #d5d5d5;
  }

  .btn.danger {
    background-color: #f44336;
    color: white;
  }

  .btn.danger:hover {
    background-color: #da190b;
  }

  /* Размеры */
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
