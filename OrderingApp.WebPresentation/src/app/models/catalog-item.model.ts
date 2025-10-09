import { PriceMode } from './price-mode.enum';

export interface CatalogItem {
  id: number;
  name: string;
  price: number; // price in base currency
  priceMode: PriceMode;
}
