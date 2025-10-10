import { Component, signal, computed, ChangeDetectionStrategy, inject } from '@angular/core';
import { HttpResourceRef } from '@angular/common/http';
import { OrderService } from '../../services/order.service';
import { CatalogService } from '../../services/catalog.service';
import { GetOrderResponse } from '../../models/order.model';
import { CatalogItem } from '../../models/catalog-item.model';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  imports: [ReactiveFormsModule, CurrencyPipe, MatButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderComponent {
  private readonly orderSvc = inject(OrderService);
  private readonly catalogSvc = inject(CatalogService);
  private readonly router = inject(Router);

  private readonly _order = signal<GetOrderResponse | null>(null);
  private orderRef?: HttpResourceRef<GetOrderResponse | undefined>;

  readonly order = computed(() => this._order());
  readonly catalog = this.catalogSvc.getAll().value.asReadonly();

  currencyForm = new FormGroup({
    currency: new FormControl('USD'),
  });

  constructor() {
    // catalog resource auto-loads; catalog is derived from its value signal
  }

  goToCreate() {
    void this.router.navigate(['/order/create']);
  }

  onCurrencySubmit() {
    const currency = this.currencyForm.value.currency;
    if (currency) {
      this.createOrder(currency);
    }
  }

  createOrder(currency: string) {
    this.orderRef = this.orderSvc.createOrder(currency);
    // trigger the POST
    this.orderRef.reload();
    // keep _order in sync with the resource value
    computed(() => this._order.set(this.orderRef?.value() ?? null));
  }

  addItem(item: CatalogItem, qty: number) {
    const order = this._order();
    if (!order) return;
    const fx = 1;
    const res = this.orderSvc.addItemResource(order.Id, item.id, qty, fx);
    res.reload();
    // after add, refresh the order resource
    this.reload();
  }

  reload() {
    const order = this._order();
    if (!order) return;
    this.orderRef = this.orderSvc.getOrderResource(order.Id);
    this.orderRef.reload();
    computed(() => this._order.set(this.orderRef?.value() ?? null));
  }
}
