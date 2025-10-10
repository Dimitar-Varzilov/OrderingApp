import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-order-create',
  template: `
    <div style="padding:1rem;max-width:400px">
      <h2>Create Order</h2>

      <label>
        Currency
        <input #currency type="text" value="USD" />
      </label>

      <div style="margin-top:1rem">
        <button (click)="create(currency.value)">Create</button>
        <button (click)="cancel()">Cancel</button>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderCreateComponent {
  private readonly orderService = inject(OrderService);
  private readonly router = inject(Router);

  create(currency: string) {
    // create order - use createOrder resource
    this.orderService.createOrder(currency || 'USD');
    void this.router.navigate(['/order']);
  }

  cancel() {
    void this.router.navigate(['/']);
  }
}
