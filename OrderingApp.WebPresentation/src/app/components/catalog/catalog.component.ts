import { Component, signal, computed, ChangeDetectionStrategy, inject } from '@angular/core';
import { CatalogService } from '../../services/catalog.service';
import { DecimalPipe } from '@angular/common';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.component.html',
  imports: [DecimalPipe, MatButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogComponent {
  private readonly svc = inject(CatalogService);
  private readonly router = inject(Router);
  private readonly _items = this.svc.getAll();

  readonly items = this._items.value.asReadonly();

  constructor() {
    this.load();
  }

  private load() {
    this._items.reload();
  }

  goToCreate() {
    void this.router.navigate(['/catalog/create']);
  }
}
