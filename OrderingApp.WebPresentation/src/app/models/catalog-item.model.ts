import { PriceMode } from './price-mode.enum';

export interface BaseCatalogItem {
  name: string;
  price: number; // price in base currency
  priceMode: PriceMode;
}

export interface CatalogItem extends BaseCatalogItem {
  id: number;
}
