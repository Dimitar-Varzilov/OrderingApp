import { Injectable, inject, Injector, runInInjectionContext } from '@angular/core';
import { httpResource, HttpResourceRef } from '@angular/common/http';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseCatalogItem, CatalogItem } from '../models/catalog-item.model';
import { CATALOG_ENDPOINTS } from '../constants/api.constants';
import { buildHttpResourceRequest } from '../utils/http.utils';
import { HttpParamsBuilder } from '../utils/http-params.utils';
import { CatalogQueryParameters } from '../models/pagination.model';
import { PagedResult } from '../models/pagination.model';

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly http = inject(HttpClient);
  private readonly injector = inject(Injector);
  /**
   * Get a single catalog item by id as HttpResourceRef
   */
  getByIdResource(id: string | number): HttpResourceRef<CatalogItem | undefined> {
    return runInInjectionContext(this.injector, () =>
      httpResource<CatalogItem | undefined>(
        () => buildHttpResourceRequest(`${CATALOG_ENDPOINTS.BASE}/${id}`, 'GET'),
        { defaultValue: undefined }
      )
    );
  }
  /**
   * Get all catalog items (optionally with query parameters)
   * Returns an HttpResourceRef so callers can use .reload() and .value()
   */
  getAll(parameters: CatalogQueryParameters = {}): HttpResourceRef<CatalogItem[]> {
    const params = HttpParamsBuilder.fromQueryParams(parameters);
    return runInInjectionContext(this.injector, () =>
      httpResource<CatalogItem[]>(
        () => buildHttpResourceRequest(CATALOG_ENDPOINTS.BASE, 'GET', undefined, { params }),
        { defaultValue: [] }
      )
    );
  }

  getCount(): HttpResourceRef<number> {
    return runInInjectionContext(this.injector, () =>
      httpResource<number>(() => CATALOG_ENDPOINTS.COUNT, { defaultValue: 0 })
    );
  }

  createCatalogItem(item: BaseCatalogItem): HttpResourceRef<CatalogItem | undefined> {
    return runInInjectionContext(this.injector, () =>
      httpResource(() => buildHttpResourceRequest(CATALOG_ENDPOINTS.CREATE, 'POST', item))
    );
  }

  /**
   * Adapter that returns Observable<PagedResult<CatalogItem>> for use by PaginatedDataService
   */
  getPaged(parameters: CatalogQueryParameters): Observable<PagedResult<CatalogItem>> {
    const params = HttpParamsBuilder.fromQueryParams(parameters);
    return this.http.get<PagedResult<CatalogItem>>(CATALOG_ENDPOINTS.BASE, { params });
  }
}
