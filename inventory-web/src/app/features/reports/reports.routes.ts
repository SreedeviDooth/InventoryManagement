import { Routes } from '@angular/router';
import { roleGuard } from '@core/guards/role.guard';

export const REPORTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => {
      console.log('Loading ReportsLandingComponent...');
      return import('@features/reports/reports-landing/reports-landing.component').then(m => {
        console.log('ReportsLandingComponent loaded successfully:', m.ReportsLandingComponent);
        return m.ReportsLandingComponent;
      }).catch(error => {
        console.error('Error loading ReportsLandingComponent:', error);
        throw error;
      });
    }
    // canActivate: [roleGuard(['ADMIN', 'MANAGER', 'CLERK', 'VIEWER'])] // Temporarily removed for testing
  },
  {
    path: 'analytics',
    loadComponent: () => import('./analytics/analytics.component').then(m => m.AnalyticsComponent)
    // canActivate: [roleGuard(['ADMIN', 'MANAGER', 'CLERK', 'VIEWER'])] // Temporarily removed for testing
  },
  {
    path: 'new',
    loadComponent: () => import('./report-form/report-form.component').then(m => m.ReportFormComponent)
    // canActivate: [roleGuard(['ADMIN', 'MANAGER', 'CLERK'])] // Temporarily removed for testing
  }
];
