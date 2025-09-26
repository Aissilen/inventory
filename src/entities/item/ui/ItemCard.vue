<template>
  <UICard class="item-card">
    <div class="item-card__row">
      <div class="item-card__header">
        <img
          :src="icon"
          alt=""
          class="item-card__icon"
        />
        <div class="item-card__name">{{ name }}</div>
      </div>

      <div class="item-card__stats">⚖️ {{ weight.toFixed(1) }}</div>

      <div class="item-card__controls">
        <UIButton
          variant="primary"
          size="small"
          @click="$emit('add')"
        >
          +
        </UIButton>
      </div>
    </div>
  </UICard>
</template>

<script setup lang="ts">
  import { UIButton, UICard } from '@/shared/ui';

  defineProps<{
    name: string;
    icon: string;
    weight: number;
  }>();
</script>

<style scoped>
  .item-card__row {
    display: grid;
    grid-template-columns: 1fr auto auto; /* имя, вес, кнопка */
    align-items: center;
    gap: var(--spacing-sm);
  }

  .item-card__header {
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
    min-width: 0;
  }

  .item-card__icon {
    width: 36px;
    height: 36px;
    object-fit: contain;
    border-radius: var(--radius-sm);
    background: var(--color-surface-alt);
    flex-shrink: 0;
  }

  .item-card__name {
    font-weight: 600;
    font-size: 14px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .item-card__stats {
    font-size: 13px;
    color: var(--color-text-secondary);
    text-align: right;
    flex-shrink: 0;
    width: 60px;
    font-family: monospace;
  }

  .item-card__controls {
    flex-shrink: 0;
    display: flex;
    align-items: center;
  }
</style>
