import { Routes } from '@angular/router';
import { roleGuard } from '@core/guards/role.guard';

export const LEASE_AGREEMENTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./lease-agreements-list/lease-agreements-list.component').then(m => m.LeaseAgreementsListComponent),
    canActivate: [() => roleGuard(['ADMIN', 'MANAGER', 'CLERK'])]
  }
];
