import { OrderItem } from './order-item.model';

export interface Order {
  id: number;
  currency: string;
  items: OrderItem[];
}
