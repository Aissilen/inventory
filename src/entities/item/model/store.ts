import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Item } from './types';
import { loadWithLocalStorage } from '@/shared/utils';
import { fetchItems } from '../api';

export const useItemsStore = defineStore('items', () => {
  const items = ref<Item[]>([]);

  async function loadItems() {
    items.value = await loadWithLocalStorage('allItems', fetchItems);
  }

  function getItemById(id: string) {
    return items.value.find((i) => i.id === id);
  }

  return {
    items,
    loadItems,
    getItemById,
  };
});
