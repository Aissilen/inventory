import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { InventoryItem } from './types';
import { loadWithLocalStorage } from '@/shared/utils';
import { fetchInventory, updateInventory } from '../api';

const storageKey = 'gameInventory';

export const useInventoryStore = defineStore('inventory', () => {
  const items = ref<InventoryItem[]>([]);

  const totalQuantity = computed(() =>
    items.value.reduce((acc, i) => acc + i.quantity, 0),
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
    loadInventory,
    addItem,
    removeItem,
    increment,
    decrement,
  };
});
