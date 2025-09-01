import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { ThemeService } from '@core/services/theme.service';
import { ToastComponent } from '@shared/components/toast/toast.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, ToastComponent],
  template: `
    <div [attr.data-theme]="theme()" class="min-h-screen">
      <router-outlet></router-outlet>
      <app-toast></app-toast>
    </div>
  `,
  styles: []
})
export class AppComponent implements OnInit {
  theme = signal<'light' | 'dark'>('light');

  constructor(private themeService: ThemeService) {}

  ngOnInit(): void {
    this.themeService.theme$.subscribe(theme => {
      this.theme.set(theme);
    });
  }
}
