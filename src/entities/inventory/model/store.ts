import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { InventoryItem } from './types';
import { loadWithLocalStorage } from '@/shared/utils';
import { fetchInventory, updateInventory } from '../api';
import { useItemsStore } from '../../item';

const storageKey = 'gameInventory';

export const useInventoryStore = defineStore('inventory', () => {
  const itemsStore = useItemsStore();
  const { getItemById } = itemsStore;

  const items = ref<InventoryItem[]>([]);

  const totalQuantity = computed(() =>
    items.value.reduce((acc, i) => acc + i.quantity, 0),
  );

  const totalWeight = computed(() =>
    parseFloat(
      items.value
        .reduce(
          (acc, i) => acc + (getItemById(i.id)?.weight || 0) * i.quantity,
          0,
        )
        .toFixed(1),
    ),
  );

  async function loadInventory() {
    console.log('loadInventory');
    items.value = await loadWithLocalStorage(storageKey, fetchInventory);
    console.log(items.value);
  }

  function addItem(id: string, quantity = 1) {
    const existing = items.value.find((i) => i.id === id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      items.value.push({ id, quantity });
    }
    persist();
  }

  function removeItem(id: string) {
    items.value = items.value.filter((i) => i.id !== id);
    persist();
  }

  function increment(id: string) {
    const item = items.value.find((i) => i.id === id);
    if (item) {
      item.quantity++;
      persist();
    }
  }

  function decrement(id: string) {
    const item = items.value.find((i) => i.id === id);
    if (!item) return;
    item.quantity--;
    if (item.quantity <= 0) removeItem(id);
    else persist();
  }

  async function persist() {
    localStorage.setItem(storageKey, JSON.stringify(items.value));
    await updateInventory(items.value);
  }

  return {
    items,
    totalQuantity,
    totalWeight,
    loadInventory,
    addItem,
    removeItem,
    increment,
    decrement,
  };
});
