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

  private readonly pageRef = signal<any | null>(null);
  readonly items = computed(() => this.pageRef()?.items ?? []);

  constructor() {
    this.load();
  }

  load(page = 1, pageSize = 10) {
    this.svc.getPaged({ pageNumber: page, pageSize }).subscribe((r) => this.pageRef.set(r));
  }

  goToCreate() {
    void this.router.navigate(['/catalog/create']);
  }
}
