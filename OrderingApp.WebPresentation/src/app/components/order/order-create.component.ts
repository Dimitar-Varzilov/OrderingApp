import { Component, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { CatalogService } from '../../services/catalog.service';
import { PaginationFactory } from '../../services/pagination-factory.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { CatalogItem } from '../../models/catalog-item.model';
import { CatalogQueryParameters, PagedResult } from '../../models';
import { CURRENCIES } from '../../constants/currencies.constants';
import { PriceMode } from '../../models/price-mode.enum';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { KeyValuePipe } from '@angular/common';

@Component({
  selector: 'app-order-create',
  templateUrl: './order-create.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatCheckboxModule,
    MatButtonModule,
    KeyValuePipe,
  ],
})
export class OrderCreateComponent {
  private readonly orderService = inject(OrderService);
  private readonly catalogService = inject(CatalogService);
  private readonly paginationFactory = inject(PaginationFactory);
  private readonly router = inject(Router);

  readonly CURRENCIES = CURRENCIES;

  orderForm = new FormGroup({
    currency: new FormControl<string>('USD', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    selectedItemIds: new FormControl<number[]>([], { nonNullable: true }),
  });

  filterPerItem = signal(false);

  private readonly catalogPaginated = this.paginationFactory.create<
    CatalogItem,
    CatalogQueryParameters
  >((params) => this.catalogService.getPaged(params));

  readonly catalogItems = toSignal(this.catalogPaginated.data$, {
    initialValue: [] as CatalogItem[],
  });

  readonly filteredCatalog = computed(() => {
    const items = this.catalogItems();
    if (!items) return [] as CatalogItem[];
    return this.filterPerItem() ? items.filter((i) => i.priceMode === PriceMode.PerItem) : items;
  });

  constructor() {
    this.catalogPaginated.load();
  }

  create() {
    const currency = this.orderForm.controls.currency.value || 'USD';
    const selected = this.orderForm.controls.selectedItemIds.value ?? [];
    if (!selected || selected.length === 0) {
      this.orderForm.controls.selectedItemIds.setErrors({ required: true });
      return;
    }

    const createRef = this.orderService.createOrder(currency);
    createRef.reload();

    const addWhenCreated = () => {
      const created = createRef.value?.();
      if (!created || !created.id) return;
      const orderId = created.id;

      for (const itemId of selected) {
        const res = this.orderService.addItemResource(orderId, itemId, 1, 1);
        res.reload();
      }

      void this.router.navigate(['/order']);
    };

    const watch = () => {
      const created = createRef.value?.();
      if (created && (created as any).Id) {
        addWhenCreated();
      } else {
        setTimeout(watch, 200);
      }
    };

    watch();
  }

  cancel() {
    void this.router.navigate(['/']);
  }
}
