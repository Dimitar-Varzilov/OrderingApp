import { Component, ChangeDetectionStrategy, Input, Output, EventEmitter } from '@angular/core';
import { CatalogItem } from '../../models/catalog-item.model';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { ROUTE_PATHS } from '../../constants/api.constants';

@Component({
  selector: 'app-catalog-card',
  template: `
    <mat-card>
      <mat-card-title>{{ item.name }}</mat-card-title>
      <mat-card-content>
        <div>Price: {{ item.price }}</div>
        <div>Mode: {{ item.priceMode }}</div>
      </mat-card-content>
      <mat-card-actions>
        <button mat-button (click)="goDetail()">Details</button>
      </mat-card-actions>
    </mat-card>
  `,
  imports: [MatCardModule, MatButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogCardComponent {
  @Input() item!: CatalogItem;
  @Output() detail = new EventEmitter<CatalogItem>();
  goDetail() {
    this.detail.emit(this.item);
  }
}
