import { Component, signal, computed, ChangeDetectionStrategy, inject } from '@angular/core';
import { CatalogService } from '../../services/catalog.service';
import { CatalogItem } from '../../models/catalog-item.model';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.component.html',
  imports: [DecimalPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogComponent {
  private readonly svc = inject(CatalogService);
  private readonly _items = signal<CatalogItem[]>([]);

  readonly items = computed(() => this._items());

  constructor() {
    this.load();
  }

  load() {
    this.svc.getAll().subscribe((r) => this._items.set(r));
  }
}
