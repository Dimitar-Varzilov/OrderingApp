import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CatalogService } from '../../services/catalog.service';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { ROUTE_PATHS } from '../../constants/api.constants';

@Component({
  selector: 'app-catalog-detail',
  template: `
    <div style="padding:1rem">
      @if (item(); as it) {
      <mat-card>
        <mat-card-title>{{ it.name }}</mat-card-title>
        <mat-card-content>
          <div>Price: {{ it.price }}</div>
          <div>Mode: {{ it.priceMode }}</div>
        </mat-card-content>
        <mat-card-actions>
          <button mat-button (click)="back()">Back</button>
        </mat-card-actions>
      </mat-card>
      }
    </div>
  `,
  imports: [MatCardModule, MatButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly svc = inject(CatalogService);

  private readonly id = Number(this.route.snapshot.paramMap.get('id'));
  private readonly ref = this.svc.getByIdResource(this.id);

  readonly item = computed(() => this.ref.value?.() ?? null);

  back() {
    void this.router.navigate(['/catalog']);
  }
}
