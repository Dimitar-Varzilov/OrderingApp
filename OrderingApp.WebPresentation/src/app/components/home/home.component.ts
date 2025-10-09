import { Component, signal, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { ROUTE_PATHS } from '../../app.routes';

@Component({
  selector: 'app-home',
  imports: [MatButtonModule],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  readonly ROUTE_PATHS = signal(ROUTE_PATHS);
  private readonly router = inject(Router);

  goTo(route: string) {
    this.router.navigate([route]);
  }
}
