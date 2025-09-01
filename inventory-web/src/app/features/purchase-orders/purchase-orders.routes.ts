import { Routes } from '@angular/router';
import { roleGuard } from '@core/guards/role.guard';

export const PURCHASE_ORDERS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./purchase-orders-list/purchase-orders-list.component').then(m => m.PurchaseOrdersListComponent),
    canActivate: [() => roleGuard(['ADMIN', 'MANAGER', 'CLERK'])]
  },
  {
    path: 'new',
    loadComponent: () => import('./purchase-order-form/purchase-order-form.component').then(m => m.PurchaseOrderFormComponent),
    canActivate: [() => roleGuard(['ADMIN', 'MANAGER', 'CLERK'])]
  },
  {
    path: 'edit/:id',
    loadComponent: () => import('./purchase-order-form/purchase-order-form.component').then(m => m.PurchaseOrderFormComponent),
    canActivate: [() => roleGuard(['ADMIN', 'MANAGER', 'CLERK'])]
  }
];



