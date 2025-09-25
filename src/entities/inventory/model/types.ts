// import type { Item } from "@entities/item";

// export interface InventoryItem extends Item {
//   quantity: number;
// }

export interface InventoryItem {
  id: string; // ссылается на Item.id
  quantity: number;
}
