import { httpResource, HttpResourceRef } from '@angular/common/http';
import { Injectable, inject, Injector, runInInjectionContext } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order } from '../models/order.model';
import { ORDERS_ENDPOINTS } from '../constants/api.constants';
import { buildHttpResourceRequest } from '../utils/http.utils';
import { HttpParamsBuilder } from '../utils/http-params.utils';
import { OrderQueryParameters } from '../models/pagination.model';
import { PagedResult } from '../models/pagination.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly http = inject(HttpClient);
  private readonly injector = inject(Injector);
  createOrder(currency: string): HttpResourceRef<Order | undefined> {
    return runInInjectionContext(this.injector, () =>
      httpResource<Order>(() =>
        buildHttpResourceRequest(ORDERS_ENDPOINTS.CREATE, 'POST', { Currency: currency })
      )
    );
  }

  addItemResource(orderId: number, catalogItemId: number, quantity: number, exchangeRate: number) {
    return runInInjectionContext(this.injector, () =>
      httpResource(() =>
        buildHttpResourceRequest(ORDERS_ENDPOINTS.ADD_ITEM, 'POST', {
          OrderId: orderId,
          CatalogItemId: catalogItemId,
          Quantity: quantity,
          ExchangeRate: exchangeRate,
        })
      )
    );
  }

  getOrderByIdResource(orderId: number): HttpResourceRef<Order | undefined> {
    return runInInjectionContext(this.injector, () =>
      httpResource<Order>(() => ORDERS_ENDPOINTS.GET_BY_ID(orderId))
    );
  }

  getOrders(
    parameters: OrderQueryParameters = {}
  ): HttpResourceRef<PagedResult<Order> | undefined> {
    const params = HttpParamsBuilder.fromQueryParams(parameters);
    return runInInjectionContext(this.injector, () =>
      httpResource<PagedResult<Order>>(() =>
        buildHttpResourceRequest(ORDERS_ENDPOINTS.BASE, 'GET', undefined, { params })
      )
    );
  }

  getPaged(parameters: OrderQueryParameters = {}): Observable<PagedResult<Order>> {
    const params = HttpParamsBuilder.fromQueryParams(parameters);
    return this.http.get<PagedResult<Order>>(ORDERS_ENDPOINTS.BASE, { params });
  }

  getCount(): HttpResourceRef<number> {
    return runInInjectionContext(this.injector, () =>
      httpResource<number>(() => ORDERS_ENDPOINTS.COUNT, { defaultValue: 0 })
    );
  }
}
