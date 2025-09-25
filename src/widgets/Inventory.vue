<template>
  <div class="inventory-widget">
    <h2>Инвентарь</h2>
    <div
      v-for="inv in inventoryItems"
      :key="inv.id"
      class="responsive-card"
    >
      <img
        :src="getItem(inv.id)?.icon"
        alt=""
        class="responsive-card__icon"
      />
      <div class="inventory-info">
        <div class="inventory-name">{{ getItem(inv.id)?.name }}</div>
        <div class="inventory-quantity">Кол-во: {{ inv.quantity }}</div>
        <div class="inventory-weight">
          Вес: {{ (getItem(inv.id)?.weight || 0) * inv.quantity }}
        </div>
      </div>
      <div class="responsive-card__controls">
        <UIButton
          variant="secondary"
          size="large"
          @click="decrement(inv.id)"
        >
          -
        </UIButton>
        <UIButton
          variant="secondary"
          size="large"
          @click="increment(inv.id)"
        >
          +
        </UIButton>
        <UIButton
          variant="danger"
          size="large"
          @click="remove(inv.id)"
        >
          x
        </UIButton>
      </div>
    </div>

    <div class="inventory-summary">
      Всего предметов: {{ totalQuantity }}, Общий вес: {{ totalWeight }}
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, onMounted } from 'vue';
  import { storeToRefs } from 'pinia';
  import { useInventoryStore } from '@/entities/inventory';
  import { useItemsStore } from '@/entities/item';
  import { UIButton } from '@shared/ui';

  const inventoryStore = useInventoryStore();
  const itemsStore = useItemsStore();

  const { items: inventoryItems } = storeToRefs(inventoryStore);
  const { items: allItems } = storeToRefs(itemsStore);

  onMounted(async () => {
    await Promise.all([itemsStore.loadItems(), inventoryStore.loadInventory()]);
  });

  function getItem(id: string) {
    return allItems.value.find((i) => i.id === id);
  }

  function increment(id: string) {
    inventoryStore.increment(id);
  }

  function decrement(id: string) {
    inventoryStore.decrement(id);
  }

  function remove(id: string) {
    inventoryStore.removeItem(id);
  }

  const totalQuantity = computed(() =>
    inventoryItems.value.reduce((acc, i) => acc + i.quantity, 0),
  );

  const totalWeight = computed(() =>
    inventoryItems.value.reduce(
      (acc, i) => acc + (getItem(i.id)?.weight || 0) * i.quantity,
      0,
    ),
  );
</script>

<style scoped>
  .inventory-widget {
    flex: 1;
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 12px;
    background: #fafafa;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  }

  .inventory-widget h2 {
    margin-bottom: 12px;
    font-size: 18px;
    color: #333;
  }

  .inventory-info {
    flex: 1;
  }

  .inventory-name {
    font-weight: 600;
    color: #222;
  }

  .inventory-quantity,
  .inventory-weight {
    font-size: 12px;
    color: #666;
    margin-top: 2px;
  }

  .inventory-summary {
    margin-top: 12px;
    font-weight: bold;
    text-align: right;
    color: #333;
  }
</style>
