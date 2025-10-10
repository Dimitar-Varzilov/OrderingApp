import { Component, ChangeDetectionStrategy, Input, Output, EventEmitter } from '@angular/core';
import { Order } from '../../models/order.model';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-order-card',
  template: `
    <mat-card>
      <mat-card-title>Order #{{ order.id }}</mat-card-title>
      <mat-card-content>
        <div>Total: {{ order.total | currency : order.currency }}</div>
      </mat-card-content>
      <mat-card-actions>
        <button mat-button (click)="view()">View</button>
      </mat-card-actions>
    </mat-card>
  `,
  imports: [MatCardModule, MatButtonModule, CurrencyPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderCardComponent {
  @Input() order!: Order;
  @Output() viewOrder = new EventEmitter<Order>();
  view() {
    this.viewOrder.emit(this.order);
  }
}
