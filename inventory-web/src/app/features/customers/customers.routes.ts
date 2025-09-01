import { Routes } from '@angular/router';
import { roleGuard } from '@core/guards/role.guard';

export const CUSTOMERS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./customers-list/customers-list.component').then(m => m.CustomersListComponent),
    canActivate: [() => roleGuard(['ADMIN', 'MANAGER', 'CLERK'])]
  }
];
