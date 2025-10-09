import { OrderItem } from './order-item.model';

export interface Order {
  id: number;
  currency: string;
  items: OrderItem[];
}

export interface GetOrderResponse {
  id: number;
  currency: string;
  subtotal: number;
  vatAmount: number;
  total: number;
  orderItems: OrderItemResponse[];
}

export interface OrderItemResponse {
  id: number;
  name: string;
  quantity: number;
  price: number;
}
