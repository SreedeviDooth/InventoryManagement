import { Routes } from '@angular/router';
import { roleGuard } from '@core/guards/role.guard';

export const SALES_ORDERS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => {
      console.log('Loading SalesOrdersLandingComponent...');
      return import('./sales-orders-landing/sales-orders-landing.component').then(m => {
        console.log('SalesOrdersLandingComponent loaded successfully:', m.SalesOrdersLandingComponent);
        return m.SalesOrdersLandingComponent;
      });
    }
    // canActivate: [roleGuard(['ADMIN', 'MANAGER', 'CLERK', 'VIEWER'])] // Temporarily removed for testing
  },
  {
    path: 'new',
    loadComponent: () => import('./sales-order-form/sales-order-form.component').then(m => m.SalesOrderFormComponent)
    // canActivate: [roleGuard(['ADMIN', 'MANAGER', 'CLERK'])] // Temporarily removed for testing
  }
];
