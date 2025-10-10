import { CatalogItem } from './catalog-item.model';

export interface OrderItem {
  Id: number;
  CatalogItem: CatalogItem;
  Quantity: number;
  UnitPrice: number; // price converted to order currency at time of adding
  Currency: string;
}

// Backend OrderItemResponse shape
export interface OrderItemResponse {
  Id: number;
  Name: string;
  Quantity: number;
  Price: number; // unit price in order currency
}
