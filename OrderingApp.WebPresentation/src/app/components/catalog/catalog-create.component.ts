import { Component, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { CatalogService } from '../../services/catalog.service';
import { PriceMode } from '../../models/price-mode.enum';
import { BaseCatalogItem, CatalogItem } from '../../models/catalog-item.model';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpResourceRef } from '@angular/common/http';
import { ROUTE_PATHS } from '../../constants/api.constants';

@Component({
  selector: 'app-catalog-create',
  template: `
    <div style="padding:1rem;max-width:600px">
      <h2>Create Catalog Item</h2>

      <form
        [formGroup]="form"
        (ngSubmit)="submit()"
        style="display:flex;flex-direction:column;gap:0.75rem"
      >
        <mat-form-field appearance="outline">
          <mat-label>Name</mat-label>
          <input matInput formControlName="name" />
          @if (form.controls.name.hasError('required')) {
          <mat-error>Name is required</mat-error>
          } @if (form.controls.name.hasError('maxlength')) {
          <mat-error>Name is too long</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Price</mat-label>
          <input matInput formControlName="price" type="number" step="0.01" />
          @if (form.controls.price.hasError('required')) {
          <mat-error>Price is required</mat-error>
          } @if (form.controls.price.hasError('min')) {
          <mat-error>Price must be >= 0</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Price Mode</mat-label>
          <mat-select formControlName="priceMode">
            <mat-option [value]="PriceMode.PerItem">PerItem</mat-option>
            <mat-option [value]="PriceMode.PerKg">PerKg</mat-option>
            <mat-option [value]="PriceMode.PerLiter">PerLiter</mat-option>
          </mat-select>
        </mat-form-field>

        <div style="display:flex;align-items:center;gap:0.5rem;margin-top:0.5rem">
          <button
            mat-raised-button
            color="primary"
            type="submit"
            [disabled]="creating() || form.invalid"
          >
            Create
          </button>
          <button mat-button type="button" (click)="cancel()">Cancel</button>
          @if (creating()) {
          <mat-progress-spinner diameter="24" mode="indeterminate"></mat-progress-spinner>
          }
        </div>
      </form>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
  ],
})
export class CatalogCreateComponent {
  private readonly catalogService = inject(CatalogService);
  private readonly router = inject(Router);

  private readonly snackBar = inject(MatSnackBar);

  readonly PriceMode = PriceMode;

  form = new FormGroup({
    name: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(200)],
    }),
    price: new FormControl<number | null>(null, {
      validators: [Validators.required, Validators.min(0)],
    }),
    priceMode: new FormControl<PriceMode>(PriceMode.PerItem, { nonNullable: true }),
  });

  creating = signal(false);
  private createRef?: HttpResourceRef<CatalogItem | undefined>;

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { name, price, priceMode } = this.form.getRawValue();
    const body: BaseCatalogItem = {
      name: name.trim(),
      price: Number(price),
      priceMode: priceMode,
    };

    // optimistic UI: show loading immediately and trigger POST resource
    this.creating.set(true);
    this.createRef = this.catalogService.createCatalogItem(body);
    // trigger the POST
    this.createRef.reload();

    // watch the resource value and react when result arrives or error occurs
    computed(() => {
      const created = this.createRef?.value();
      const status =
        typeof this.createRef?.statusCode === 'function' ? this.createRef?.statusCode() : undefined;

      if (created) {
        this.creating.set(false);
        this.snackBar.open('Catalog item created', undefined, { duration: 3000 });
        void this.router.navigate([ROUTE_PATHS.catalog]);
        return;
      }

      // if a status code is available and indicates error, surface it
      if (typeof status === 'number' && status >= 400) {
        this.creating.set(false);
        this.snackBar.open('Failed to create catalog item (server error)', undefined, {
          duration: 5000,
        });
      }
    });
  }

  cancel() {
    void this.router.navigate([ROUTE_PATHS.home]);
  }
}
