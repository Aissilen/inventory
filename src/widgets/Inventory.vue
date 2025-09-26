<template>
  <div class="inventory-widget">
    <h2>Инвентарь</h2>

    <div class="inventory-list">
      <InventoryCard
        v-for="inv in inventoryItems"
        :key="inv.id"
        :name="getItemById(inv.id)?.name || ''"
        :icon="getItemById(inv.id)?.icon || ''"
        :weight="getItemById(inv.id)?.weight || 0"
        :quantity="inv.quantity"
        @increment="increment(inv.id)"
        @decrement="decrement(inv.id)"
        @remove="removeItem(inv.id)"
      />
    </div>

    <div class="inventory-summary">
      Всего предметов: {{ totalQuantity }}, Общий вес:
      {{ totalWeight.toFixed(1) }}
    </div>
  </div>
</template>

<script setup lang="ts">
  import { storeToRefs } from 'pinia';
  import { useInventoryStore, InventoryCard } from '@/entities/inventory';
  import { useItemsStore } from '@/entities/item';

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

  .inventory-summary {
    margin-top: var(--spacing-md);
    font-weight: 600;
    text-align: right;
    color: var(--color-text);
    border-top: 1px solid var(--color-secondary-hover);
    padding-top: var(--spacing-sm);
  }
</style>
