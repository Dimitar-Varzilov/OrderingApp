import { CatalogItem } from './catalog-item.model';

export interface OrderItem {
  id: number;
  catalogItem: CatalogItem;
  quantity: number;
  unitPrice: number; // price converted to order currency at time of adding
  currency: string;
}
