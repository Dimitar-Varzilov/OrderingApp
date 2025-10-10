import { Component, signal, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { DecimalPipe, CurrencyPipe } from '@angular/common';
import { ROUTE_PATHS } from '../../constants/api.constants';
import { CatalogService } from '../../services/catalog.service';
import { OrderService } from '../../services/order.service';
import { PagedResult, Order, CatalogItem } from '../../models';

@Component({
  selector: 'app-home',
  imports: [MatButtonModule, DecimalPipe, CurrencyPipe],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  readonly ROUTE_PATHS = ROUTE_PATHS;
  private readonly router = inject(Router);
  private readonly catalogService = inject(CatalogService);
  private readonly orderService = inject(OrderService);

  private readonly catalogRef = signal<PagedResult<CatalogItem> | undefined>(undefined);
  private readonly ordersRef = signal<PagedResult<Order> | undefined>(undefined);

  private readonly _recentItemsLimit = 5;

  readonly recentCatalog = computed(() => {
    return this.catalogRef()?.items ?? [];
  });

  readonly recentOrders = computed(() => {
    return this.ordersRef()?.items ?? [];
  });

  private readonly catalogCountRef = signal<number>(0);
  private readonly ordersCountRef = signal<number>(0);

  readonly catalogCount = computed(() => {
    // prefer the dedicated count endpoint value when available
    const c = this.catalogCountRef();
    if (typeof c === 'number' && c >= 0) return c;
    return this.catalogRef()?.items?.length ?? 0;
  });

  readonly ordersCount = computed(() => {
    // prefer the dedicated count endpoint value when available
    const c = this.ordersCountRef();
    if (typeof c === 'number' && c >= 0) return c;
    return this.ordersRef()?.items?.length ?? 0;
  });

  constructor() {
    this.load();
  }

  load() {
    this.catalogService
      .getPaged({ pageSize: this._recentItemsLimit })
      .subscribe((r) => this.catalogRef.set(r));
    this.orderService
      .getPaged({ pageSize: this._recentItemsLimit })
      .subscribe((r: PagedResult<Order>) => this.ordersRef.set(r));
    // counts are HttpResourceRef -> read value()
    this.catalogCountRef.set(this.catalogService.getCount().value());
    this.ordersCountRef.set(this.orderService.getCount().value());
  }

  goTo(route: string) {
    void this.router.navigate([route]);
  }

  refresh() {
    this.load();
  }
}
