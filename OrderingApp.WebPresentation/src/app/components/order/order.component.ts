import { Component, signal, computed, ChangeDetectionStrategy, inject } from '@angular/core';
import { OrderService } from '../../services/order.service';
import { CatalogService } from '../../services/catalog.service';
import { Order } from '../../models/order.model';
import { CatalogItem } from '../../models/catalog-item.model';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  imports: [ReactiveFormsModule, CurrencyPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderComponent {
  private readonly orderSvc = inject(OrderService);
  private readonly catalogSvc = inject(CatalogService);

  private readonly _order = signal<Order | null>(null);
  private readonly _catalog = signal<CatalogItem[]>([]);
  readonly order = computed(() => this._order());
  readonly catalog = computed(() => this._catalog());

  currencyForm = new FormGroup({
    currency: new FormControl('USD'),
  });

  constructor() {
    this.catalogSvc.getAll().subscribe((c) => this._catalog.set(c));
  }

  onCurrencySubmit() {
    const currency = this.currencyForm.value.currency;
    if (currency) {
      this.createOrder(currency);
    }
  }

  createOrder(currency: string) {
    this.orderSvc.createOrder(currency).subscribe((o) => this._order.set(o));
  }

  addItem(item: CatalogItem, qty: number) {
    const order = this._order();
    if (!order) return;
    const fx = 1;
    this.orderSvc.addItem(order.id, item.id, qty, fx).subscribe(() => this.reload());
  }

  reload() {
    const order = this._order();
    if (!order) return;
    this.orderSvc.getOrder(order.id).subscribe((o) => this._order.set(o));
  }
}
