<template>
  <UICard class="inventory-card">
    <div class="inventory-card__header">
      <img
        :src="item?.icon || ''"
        alt=""
        class="inventory-card__icon"
      />
      <div class="inventory-card__name">{{ item?.name || '' }}</div>
    </div>

    <div class="inventory-card__stats">
      <div class="stat">
        📦 Кол-во:
        <b>{{ quantity }}</b>
      </div>
      <div class="stat">
        ⚖️ Вес:
        <b>{{ itemWeight }}</b>
      </div>
    </div>

    <div class="inventory-card__controls">
      <UIButton
        variant="secondary"
        size="small"
        @click="$emit('decrement')"
      >
        -
      </UIButton>
      <UIButton
        variant="secondary"
        size="small"
        @click="$emit('increment')"
      >
        +
      </UIButton>
      <UIButton
        variant="danger"
        size="small"
        @click="$emit('remove')"
      >
        x
      </UIButton>
    </div>
  </UICard>
</template>

<script setup lang="ts">
  import { computed } from 'vue';
  import { UIButton, UICard } from '@/shared/ui';
  import { useItemsStore } from '@/entities/item';

  interface InventoryCardProps {
    id: string;
    quantity: number;
  }

  const props = defineProps<InventoryCardProps>();

  defineEmits<{
    (e: 'increment'): void;
    (e: 'decrement'): void;
    (e: 'remove'): void;
  }>();

  const itemsStore = useItemsStore();
  const item = itemsStore.getItemById(props.id);

  const itemWeight = computed(() =>
    ((item?.weight || 0) * props.quantity).toFixed(1),
  );
</script>

<style scoped>
  .inventory-card__header {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    margin-bottom: var(--spacing-sm);
  }

  .inventory-card__icon {
    width: 40px;
    height: 40px;
    object-fit: contain;
    border-radius: var(--radius-sm);
    background: var(--color-surface-alt);
  }

  .inventory-card__name {
    font-weight: 600;
    flex: 1;
  }

  .inventory-card__stats {
    display: flex;
    justify-content: space-between;
    font-size: 14px;
    color: var(--color-text-secondary);
    margin-bottom: var(--spacing-sm);
  }

  .inventory-card__controls {
    display: flex;
    justify-content: flex-end;
    gap: var(--spacing-sm);
  }

  .stat b {
    font-weight: 600;
  }
</style>
