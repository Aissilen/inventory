<template>
  <div class="items-widget">
    <h2>Все предметы</h2>

    <div class="items-list">
      <UICard
        v-for="item in items"
        :key="item.id"
        class="item-card"
      >
        <div class="item-card__row">
          <div class="item-card__header">
            <img
              :src="item.icon"
              alt=""
              class="item-card__icon"
            />
            <div class="item-card__name">{{ item.name }}</div>
          </div>

          <div class="item-card__stats">⚖️ {{ item.weight }}</div>

          <div class="item-card__controls">
            <UIButton
              variant="primary"
              size="small"
              @click="addItem(item.id)"
            >
              +
            </UIButton>
          </div>
        </div>
      </UICard>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { storeToRefs } from 'pinia';
  import { useItemsStore } from '@/entities/item';
  import { useInventoryStore } from '@/entities/inventory';
  import { UIButton, UICard } from '@shared/ui';

  const itemsStore = useItemsStore();
  const inventoryStore = useInventoryStore();

  const { items } = storeToRefs(itemsStore);
  const { addItem } = inventoryStore;
</script>

<style scoped>
  .items-widget {
    width: 100%;
    border-radius: var(--radius-md);
    padding: var(--spacing-md);
    background: var(--color-surface);
    box-shadow: var(--shadow-md);
    color: var(--color-text);
  }

  .items-widget h2 {
    margin-bottom: var(--spacing-md);
    font-size: 22px;
    font-weight: 600;
  }

  .items-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: var(--spacing-md);
  }

  .item-card__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-sm);
  }

  .item-card__header {
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
    min-width: 0; /* чтобы текст не вылазил */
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
    min-width: 50px;
  }

  .item-card__controls {
    flex-shrink: 0;
    display: flex;
    align-items: center;
  }
</style>
