import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-order-detail',
  template: `
    <div style="padding:1rem">
      @if (order(); as o) {
      <mat-card>
        <mat-card-title>Order #{{ o.id }}</mat-card-title>
        <mat-card-content>
          @for (oi of o.items; track $index) {
          <div>{{ oi.catalogItem.name }} — {{ oi.quantity }}</div>
          }
          <div>Subtotal: {{ o.subtotal | currency : o.currency }}</div>
          <div>VAT: {{ o.vatAmount | currency : o.currency }}</div>
          <div>Total: {{ o.total | currency : o.currency }}</div>
        </mat-card-content>
        <mat-card-actions>
          <button mat-button (click)="back()">Back</button>
        </mat-card-actions>
      </mat-card>
      }
    </div>
  `,
  imports: [MatCardModule, MatButtonModule, CurrencyPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly svc = inject(OrderService);

  private readonly id = Number(this.route.snapshot.paramMap.get('id'));
  private readonly ref = this.svc.getOrderByIdResource(this.id);

  readonly order = computed(() => this.ref.value?.() ?? null);

  constructor() {
    this.ref.reload();
  }

  back() {
    void this.router.navigate(['/order']);
  }
}
