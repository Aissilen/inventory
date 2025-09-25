import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Item } from './types';
import { loadWithLocalStorage } from '@/shared/utils';
import { fetchItems } from '../api';

export const useItemsStore = defineStore('items', () => {
  const items = ref<Item[]>([]);

  async function loadItems() {
    console.log('loadItems');

    items.value = await loadWithLocalStorage('allItems', fetchItems);
    console.log(items.value);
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
