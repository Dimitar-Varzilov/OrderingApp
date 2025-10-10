import { Component, signal, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { DecimalPipe, CurrencyPipe } from '@angular/common';
import { ROUTE_PATHS } from '../../constants/api.constants';
import { CatalogService } from '../../services/catalog.service';
import { OrderService } from '../../services/order.service';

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

  private readonly catalogRef = this.catalogService.getAll();
  private readonly ordersRef = this.orderService.getAll();

  // expose recent items (take last 5)
  readonly recentCatalog = computed(() => {
    const items = this.catalogRef.value?.() ?? [];
    return Array.isArray(items) ? items.slice(-5).reverse() : [];
  });

  readonly recentOrders = computed(() => {
    const orders = this.ordersRef.value?.() ?? [];
    return Array.isArray(orders) ? orders.slice(-5).reverse() : [];
  });

  private readonly catalogCountRef = this.catalogService.getCount();
  private readonly ordersCountRef = this.orderService.getCount();

  readonly catalogCount = computed(() => {
    // prefer the dedicated count endpoint value when available
    const c = this.catalogCountRef.value;
    if (typeof c === 'number' && c >= 0) return c;
    return this.catalogRef.value?.length ?? 0;
  });

  readonly ordersCount = computed(() => {
    const c = this.ordersCountRef.value;
    if (typeof c === 'number' && c >= 0) return c;
    return this.ordersRef.value?.length ?? 0;
  });

  goTo(route: string) {
    void this.router.navigate([route]);
  }

  refresh() {
    // simple refresh: navigate to the same route to re-trigger guards/resolvers
    void this.router.navigate([this.router.url]);
  }
}
