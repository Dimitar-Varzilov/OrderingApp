import { Component, signal, computed, ChangeDetectionStrategy, inject } from '@angular/core';
import { OrderService } from '../../services/order.service';
import { CatalogService } from '../../services/catalog.service';
import { Order } from '../../models/order.model';
import { CatalogItem } from '../../models/catalog-item.model';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  imports: [
    ReactiveFormsModule,
    CurrencyPipe,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderComponent {
  private readonly orderSvc = inject(OrderService);
  private readonly catalogSvc = inject(CatalogService);
  private readonly router = inject(Router);

  private readonly _order = signal<Order | null>(null);
  private readonly _catalog = signal<CatalogItem[]>([]);
  readonly order = computed(() => this._order());
  readonly catalog = computed(() => this._catalog());

  currencyForm = new FormGroup({
    currency: new FormControl('USD'),
  });

  addItemForm = new FormGroup({
    itemId: new FormControl<number | null>(null, {
      nonNullable: false,
      validators: [Validators.required],
    }),
    qty: new FormControl<number | null>(1, {
      nonNullable: false,
      validators: [Validators.required, Validators.min(1)],
    }),
  });

  constructor() {
    this.loadCatalog();
  }

  private loadCatalog() {
    this.catalogSvc
      .getPaged({ pageNumber: 1, pageSize: 100 })
      .subscribe((r) => this._catalog.set(r.items ?? []));
  }

  onCurrencySubmit() {
    const currency = this.currencyForm.value.currency;
    if (currency) {
      this.createOrder(currency);
    }
  }

  createOrder(currency: string) {
    const ref = this.orderSvc.createOrder(currency);
    ref.reload();
    computed(() => this._order.set(ref.value?.() ?? null));
  }

  submitAddItem() {
    if (this.addItemForm.invalid) {
      this.addItemForm.markAllAsTouched();
      return;
    }

    const order = this._order();
    if (!order) return;

    const itemId = this.addItemForm.value.itemId as number;
    const qty = Number(this.addItemForm.value.qty ?? 1);
    if (!itemId) return;

    const res = this.orderSvc.addItemResource(order.id, itemId, qty, 1);
    res.reload();
    this.reload();
    this.addItemForm.controls.qty.setValue(1);
  }

  goToCreate() {
    void this.router.navigate(['/order/create']);
  }

  addItem(item: CatalogItem, qty: number) {
    const order = this._order();
    if (!order) return;
    const fx = 1;
    const res = this.orderSvc.addItemResource(order.id, item.id, qty, fx);
    res.reload();
    this.reload();
  }

  reload() {
    const order = this._order();
    if (!order) return;
    const ref = this.orderSvc.getOrderByIdResource(order.id);
    ref.reload();
    computed(() => this._order.set(ref.value?.() ?? null));
  }
}
