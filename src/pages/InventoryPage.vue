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
    display: flex;
    gap: 16px;
    padding: 16px;
    flex-wrap: wrap;
  }

  /* Адаптивность для мобильных */
  @media (max-width: 768px) {
    .inventory-page {
      flex-direction: column;
      gap: 12px;
      padding: 12px;
    }
  }
</style>
