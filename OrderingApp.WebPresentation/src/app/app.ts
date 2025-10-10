import { Component, signal, inject } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';
import { ROUTE_PATHS } from './constants/api.constants';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatToolbar, MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('OrderingApp.WebPresentation');
  private readonly router = inject(Router);
  readonly ROUTE_PATHS = ROUTE_PATHS;

  navigateTo(path: string) {
    void this.router.navigate([path]);
  }
}
