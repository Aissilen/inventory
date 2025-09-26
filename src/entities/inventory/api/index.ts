import type { InventoryItem } from '../model/types';

const mockInventory: InventoryItem[] = [
  { id: 'sword', quantity: 1 },
  { id: 'potion', quantity: 3 },
];

export function fetchInventory(): Promise<InventoryItem[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('получили', mockInventory);
      resolve(mockInventory);
    }, 500);
  });
}

export function updateInventory(newInv: InventoryItem[]): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Обновили', newInv);
      resolve();
    }, 500);
  });
}
