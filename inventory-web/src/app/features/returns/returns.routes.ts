import { Routes } from '@angular/router';
import { roleGuard } from '@core/guards/role.guard';

export const RETURNS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./returns-list/returns-list.component').then(m => m.ReturnsListComponent),
    canActivate: [() => roleGuard(['ADMIN', 'MANAGER', 'CLERK'])]
  }
];
