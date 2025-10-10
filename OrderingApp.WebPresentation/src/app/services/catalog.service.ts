import { Injectable, inject } from '@angular/core';
import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { BaseCatalogItem, CatalogItem } from '../models/catalog-item.model';
import { CATALOG_ENDPOINTS } from '../constants/api.constants';
import { buildHttpResourceRequest } from '../utils/http.utils';

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly http = inject(HttpClient);
  getAll(): HttpResourceRef<CatalogItem[]> {
    return httpResource<CatalogItem[]>(() => CATALOG_ENDPOINTS.BASE, {
      defaultValue: [],
    });
  }

  getCount(): HttpResourceRef<number> {
    return httpResource<number>(() => CATALOG_ENDPOINTS.COUNT, {
      defaultValue: 0,
    });
  }

  create(item: BaseCatalogItem): HttpResourceRef<CatalogItem | undefined> {
    return httpResource(() => buildHttpResourceRequest(CATALOG_ENDPOINTS.CREATE, 'POST', item));
  }
}
