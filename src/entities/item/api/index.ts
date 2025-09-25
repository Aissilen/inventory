import type { Item } from '../model/types';

const mockItems: Item[] = [
  { id: 'sword', name: 'Меч', icon: '/icons/sword.png', weight: 5 },
  { id: 'shield', name: 'Щит', icon: '/icons/shield.png', weight: 8 },
  { id: 'potion', name: 'Зелье', icon: '/icons/potion.png', weight: 1 },
  { id: 'bow', name: 'Лук', icon: '/icons/bow.png', weight: 3 },
  { id: 'arrow', name: 'Стрела', icon: '/icons/arrow.png', weight: 0.1 },
  { id: 'helmet', name: 'Шлем', icon: '/icons/helmet.png', weight: 4 },
  { id: 'armor', name: 'Доспех', icon: '/icons/armor.png', weight: 12 },
  { id: 'ring', name: 'Кольцо', icon: '/icons/ring.png', weight: 0.05 },
  { id: 'boots', name: 'Ботинки', icon: '/icons/boots.png', weight: 2 },
  { id: 'scroll', name: 'Свиток', icon: '/icons/scroll.png', weight: 0.2 },
];

export function fetchItems(): Promise<Item[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockItems), 500);
  });
}
