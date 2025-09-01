import { Routes } from '@angular/router';
import { roleGuard } from '@core/guards/role.guard';

export const SUPPLIERS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./suppliers-list/suppliers-list.component').then(m => m.SuppliersListComponent),
    canActivate: [() => roleGuard(['ADMIN', 'MANAGER', 'CLERK'])]
  }
];
