<template>
  <div class="items-widget">
    <h2>Все предметы</h2>

    <div class="items-list">
      <ItemCard
        v-for="item in items"
        :key="item.id"
        :name="item.name"
        :icon="item.icon"
        :weight="item.weight"
        @add="addItem(item.id)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
  import { storeToRefs } from 'pinia';
  import { useItemsStore, ItemCard } from '@/entities/item';
  import { useInventoryStore } from '@/entities/inventory';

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
</style>
