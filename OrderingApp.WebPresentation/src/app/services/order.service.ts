import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Order } from '../models/order.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/orders';
  private readonly currentOrder$ = new BehaviorSubject<Order | null>(null);

  createOrder(currency: string): Observable<Order> {
    return this.http.post<Order>(this.baseUrl, { currency });
  }

  setCurrentOrder(order: Order | null) {
    this.currentOrder$.next(order);
  }

  getCurrentOrder() {
    return this.currentOrder$.asObservable();
  }

  addItem(orderId: number, catalogItemId: number, quantity: number, exchangeRate: number) {
    return this.http.post(`${this.baseUrl}/add-item`, {
      orderId,
      catalogItemId,
      quantity,
      exchangeRate,
    });
  }

  getOrder(orderId: number): Observable<Order> {
    return this.http.get<Order>(`${this.baseUrl}/${orderId}`);
  }
}
