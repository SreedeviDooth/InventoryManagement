import { Routes } from '@angular/router';
import { roleGuard } from '@core/guards/role.guard';

export const FINANCIAL_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./financial-list/financial-list.component').then(m => m.FinancialListComponent),
    canActivate: [() => roleGuard(['ADMIN', 'MANAGER', 'CLERK'])]
  }
];
