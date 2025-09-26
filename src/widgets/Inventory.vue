<template>
  <div class="inventory-widget">
    <h2>Инвентарь</h2>

    <div class="inventory-list">
      <UICard
        v-for="inv in inventoryItems"
        :key="inv.id"
        class="inventory-card"
      >
        <div class="inventory-card__header">
          <img
            :src="getItemById(inv.id)?.icon"
            alt=""
            class="inventory-card__icon"
          />
          <div class="inventory-card__name">
            {{ getItemById(inv.id)?.name }}
          </div>
        </div>

        <div class="inventory-card__stats">
          <div class="stat">
            📦 Кол-во:
            <b>{{ inv.quantity }}</b>
          </div>
          <div class="stat">
            ⚖️ Вес:
            <b>
              {{
                ((getItemById(inv.id)?.weight || 0) * inv.quantity).toFixed(1)
              }}
            </b>
          </div>
        </div>

        <div class="inventory-card__controls">
          <UIButton
            variant="secondary"
            size="small"
            @click="decrement(inv.id)"
          >
            -
          </UIButton>
          <UIButton
            variant="secondary"
            size="small"
            @click="increment(inv.id)"
          >
            +
          </UIButton>
          <UIButton
            variant="danger"
            size="small"
            @click="removeItem(inv.id)"
          >
            x
          </UIButton>
        </div>
      </UICard>
    </div>

    <div class="inventory-summary">
      Всего предметов: {{ totalQuantity }}, Общий вес: {{ totalWeight }}
    </div>
  </div>
</template>

<script setup lang="ts">
  import { storeToRefs } from 'pinia';
  import { useInventoryStore } from '@/entities/inventory';
  import { useItemsStore } from '@/entities/item';
  import { UIButton, UICard } from '@shared/ui';

  const inventoryStore = useInventoryStore();
  const itemsStore = useItemsStore();

  const {
    items: inventoryItems,
    totalQuantity,
    totalWeight,
  } = storeToRefs(inventoryStore);

  const { getItemById } = itemsStore;
  const { increment, decrement, removeItem } = inventoryStore;
</script>

<style scoped>
  .inventory-widget {
    width: 100%;
    border-radius: var(--radius-md);
    padding: var(--spacing-md);
    background: var(--color-surface);
    box-shadow: var(--shadow-md);
    color: var(--color-text);
  }

  .inventory-widget h2 {
    margin-bottom: var(--spacing-md);
    font-size: 22px;
    font-weight: 600;
  }

  .inventory-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: var(--spacing-md);
  }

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

  .inventory-summary {
    margin-top: var(--spacing-md);
    font-weight: 600;
    text-align: right;
    color: var(--color-text);
    border-top: 1px solid var(--color-secondary-hover);
    padding-top: var(--spacing-sm);
  }
</style>
