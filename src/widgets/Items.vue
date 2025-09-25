<template>
  <div class="items-widget">
    <h2>Все предметы</h2>
    <div
      v-for="item in items"
      :key="item.id"
      class="responsive-card"
    >
      <img
        :src="item.icon"
        alt=""
        class="responsive-card__icon"
      />
      <div class="item-info">
        <div class="item-name">{{ item.name }}</div>
        <div class="item-weight">Вес: {{ item.weight }}</div>
      </div>
      <div class="responsive-card__controls">
        <UIButton
          variant="primary"
          size="large"
          @click="add(item.id)"
        >
          +
        </UIButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { onMounted } from 'vue';
  import { storeToRefs } from 'pinia';
  import { useItemsStore } from '@/entities/item';
  import { useInventoryStore } from '@/entities/inventory';
  import { UIButton } from '@shared/ui';

  const itemsStore = useItemsStore();
  const inventoryStore = useInventoryStore();
  const { items } = storeToRefs(itemsStore);

  onMounted(async () => {
    await itemsStore.loadItems();
  });

  const add = (id: string) => {
    inventoryStore.addItem(id);
  };
</script>

<style scoped>
  .items-widget {
    width: 100%;
    max-width: 320px;
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 12px;
    background: #fafafa;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  }

  .items-widget h2 {
    margin-bottom: 12px;
    font-size: 18px;
    color: #333;
  }

  .item-info {
    flex: 1;
  }

  .item-name {
    font-weight: 600;
    color: #222;
  }

  .item-weight {
    font-size: 12px;
    color: #666;
    margin-top: 2px;
  }
</style>
