import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Order, GetOrderResponse } from '../models/order.model';
import { ORDERS_ENDPOINTS } from '../constants/api.constants';
import { buildHttpResourceRequest } from '../utils/http.utils';

@Injectable({ providedIn: 'root' })
export class OrderService {
  createOrder(currency: string): HttpResourceRef<GetOrderResponse | undefined> {
    return httpResource<GetOrderResponse>(() =>
      buildHttpResourceRequest(ORDERS_ENDPOINTS.CREATE, 'POST', { currency })
    );
  }

  // httpResource-based variant for reactive resource usage
  createOrderResource(currency: string): HttpResourceRef<GetOrderResponse | undefined> {
    return httpResource(() =>
      buildHttpResourceRequest(ORDERS_ENDPOINTS.CREATE, 'POST', { currency })
    );
  }

  addItem(orderId: number, catalogItemId: number, quantity: number, exchangeRate: number) {
    return httpResource(() =>
      buildHttpResourceRequest(ORDERS_ENDPOINTS.ADD_ITEM, 'POST', {
        orderId,
        catalogItemId,
        quantity,
        exchangeRate,
      })
    );
  }

  // httpResource-based variant for add-item
  addItemResource(
    orderId: number,
    catalogItemId: number,
    quantity: number,
    exchangeRate: number
  ): HttpResourceRef<any> {
    return httpResource(() =>
      buildHttpResourceRequest(ORDERS_ENDPOINTS.ADD_ITEM, 'POST', {
        orderId,
        catalogItemId,
        quantity,
        exchangeRate,
      })
    );
  }
  // httpResource-based variant for reactive retrieval
  getOrderResource(orderId: number): HttpResourceRef<GetOrderResponse | undefined> {
    return httpResource<GetOrderResponse>(() => ORDERS_ENDPOINTS.GET_BY_ID(orderId));
  }

  // get all orders (list) so callers can compute counts
  getAll(): HttpResourceRef<GetOrderResponse[]> {
    return httpResource<GetOrderResponse[]>(() => ORDERS_ENDPOINTS.BASE, {
      defaultValue: [],
    });
  }

  getCount(): HttpResourceRef<number> {
    return httpResource<number>(() => ORDERS_ENDPOINTS.COUNT, {
      defaultValue: 0,
    });
  }
}
