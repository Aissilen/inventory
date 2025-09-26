<template>
  <div class="inventory-page">
    <Items />
    <Inventory />
  </div>
</template>

<script setup lang="ts">
  import { onMounted } from 'vue';
  import Items from '@widgets/Items.vue';
  import Inventory from '@widgets/Inventory.vue';
  import { useInventoryStore } from '@entities/inventory';
  import { useItemsStore } from '@entities/item';

  const inventoryStore = useInventoryStore();
  const itemsStore = useItemsStore();

  onMounted(async () => {
    // Загружаем инвентарь и список предметов
    await Promise.all([inventoryStore.loadInventory(), itemsStore.loadItems()]);
  });
</script>

<style scoped>
  .inventory-page {
    display: grid;
    grid-template-columns: 320px 1fr;
    gap: var(--spacing-lg);
    padding: var(--spacing-lg);

    width: 100%;
    box-sizing: border-box;
    overflow-x: hidden;

    background: var(--color-bg);
    min-height: 100vh;
    color: var(--color-text);
    padding-bottom: calc(80px + var(--spacing-lg));
  }

  @media (max-width: 1024px) {
    .inventory-page {
      grid-template-columns: 1fr;
      gap: var(--spacing-md);
      padding: var(--spacing-md);
      padding-bottom: calc(80px + var(--spacing-md));
    }
  }
</style>
