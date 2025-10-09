import { CatalogItem } from './catalog-item.model';

export interface OrderItem {
  id: number;
  catalogItem: CatalogItem;
  quantity: number;
  unitPrice: number; // price converted to order currency at time of adding
  currency: string;
}

// Backend OrderItemResponse shape
export interface OrderItemResponse {
  id: number;
  name: string;
  quantity: number;
  price: number; // unit price in order currency
}
