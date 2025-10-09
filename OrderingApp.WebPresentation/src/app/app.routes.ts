import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { CatalogComponent } from './components/catalog/catalog.component';
import { OrderComponent } from './components/order/order.component';

export const ROUTE_PATHS = {
  home: '',
  catalog: 'catalog',
  order: 'order',
} as const;

export const routes: Routes = [
  { path: ROUTE_PATHS.home, component: HomeComponent },
  { path: ROUTE_PATHS.catalog, component: CatalogComponent },
  { path: ROUTE_PATHS.order, component: OrderComponent },
];
