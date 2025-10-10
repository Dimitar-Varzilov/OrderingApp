import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { CatalogComponent } from './components/catalog/catalog.component';
import { OrderComponent } from './components/order/order.component';
import { CatalogCreateComponent } from './components/catalog/catalog-create.component';
import { OrderCreateComponent } from './components/order/order-create.component';
import { CatalogDetailComponent } from './components/catalog/catalog-detail.component';
import { OrderDetailComponent } from './components/order/order-detail.component';
import { ROUTE_PATHS } from './constants/api.constants';

export const routes: Routes = [
  { path: ROUTE_PATHS.home, component: HomeComponent },
  { path: ROUTE_PATHS.catalog, component: CatalogComponent },
  { path: ROUTE_PATHS.catalogCreate, component: CatalogCreateComponent },
  { path: ROUTE_PATHS.catalogDetail, component: CatalogDetailComponent },
  { path: ROUTE_PATHS.order, component: OrderComponent },
  { path: ROUTE_PATHS.orderCreate, component: OrderCreateComponent },
  { path: ROUTE_PATHS.orderDetail, component: OrderDetailComponent },
];
