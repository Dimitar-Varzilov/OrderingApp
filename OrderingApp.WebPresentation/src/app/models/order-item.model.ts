import { CatalogItem } from './catalog-item.model';
import { Order } from './order.model';

export interface OrderItem {
  id: number;
  orderId: number;
  catalogItemId: number;
  catalogItem: CatalogItem;
  order: Order;
  quantity: number;
  price: number; // price converted to order currency at time of adding
  currency: string;
}

// Backend OrderItemResponse shape
export interface OrderItemResponse {
  id: number;
  name: string;
  quantity: number;
  price: number; // unit price in order currency
}
