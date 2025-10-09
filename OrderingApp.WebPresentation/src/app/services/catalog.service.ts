import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CatalogItem } from '../models/catalog-item.model';

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/catalog';

  getAll(): Observable<CatalogItem[]> {
    return this.http.get<CatalogItem[]>(this.baseUrl);
  }

  create(item: Partial<CatalogItem>) {
    return this.http.post<CatalogItem>(this.baseUrl, item);
  }
}
