import { Routes } from '@angular/router';
import { roleGuard } from '@core/guards/role.guard';

export const WAREHOUSES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./warehouses-list/warehouses-list.component').then(m => m.WarehousesListComponent),
    canActivate: [() => roleGuard(['ADMIN', 'MANAGER', 'CLERK'])]
  }
];
