import { OrderItemResponse } from './order-item.model';

export interface Order {
  Id: number;
  Currency: string;
  Items: any[]; // client-side order representation kept loose
}

export interface GetOrderResponse {
  Id: number;
  Currency: string;
  Subtotal: number;
  VatAmount: number;
  Total: number;
  OrderItems: OrderItemResponse[];
}
