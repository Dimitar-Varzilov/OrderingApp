import { OrderItem, OrderItemResponse } from './order-item.model';

export interface Order {
  id: number;
  currency: string;
  items: OrderItem[]; // client-side order representation kept loose
  total: number;
  subtotal: number;
  vatAmount: number;
}
