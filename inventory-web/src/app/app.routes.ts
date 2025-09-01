import { Routes } from '@angular/router';
import { authGuard } from '@core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('@features/auth/auth.routes').then(m => m.AUTH_ROUTES)
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('@layout/components/shell/shell.component').then(m => m.ShellComponent),
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () => import('@features/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'inventory',
        loadChildren: () => import('@features/inventory/inventory.routes').then(m => m.INVENTORY_ROUTES)
      },
      {
        path: 'purchase-orders',
        loadChildren: () => import('@features/purchase-orders/purchase-orders.routes').then(m => m.PURCHASE_ORDERS_ROUTES)
      },
      {
        path: 'sales-orders',
        loadChildren: () => import('@features/sales-orders/sales-orders.routes').then(m => m.SALES_ORDERS_ROUTES)
      },
      {
        path: 'returns',
        loadChildren: () => import('@features/returns/returns.routes').then(m => m.RETURNS_ROUTES)
      },
      {
        path: 'suppliers',
        loadChildren: () => import('@features/suppliers/suppliers.routes').then(m => m.SUPPLIERS_ROUTES)
      },
      {
        path: 'customers',
        loadChildren: () => import('@features/customers/customers.routes').then(m => m.CUSTOMERS_ROUTES)
      },
      {
        path: 'warehouses',
        loadChildren: () => import('@features/warehouses/warehouses.routes').then(m => m.WAREHOUSES_ROUTES)
      },
      {
        path: 'reports',
        loadChildren: () => import('@features/reports/reports.routes').then(m => m.REPORTS_ROUTES)
      },
      {
        path: 'financial',
        loadChildren: () => import('@features/financial/financial.routes').then(m => m.FINANCIAL_ROUTES)
      },
      {
        path: 'lease-agreements',
        loadChildren: () => import('@features/lease-agreements/lease-agreements.routes').then(m => m.LEASE_AGREEMENTS_ROUTES)
      },
      {
        path: 'settings',
        loadChildren: () => import('@features/settings/settings.routes').then(m => m.SETTINGS_ROUTES)
      },
      {
        path: 'search',
        loadComponent: () => import('@features/search/search.component').then(m => m.SearchComponent)
      },
      {
        path: 'help',
        loadComponent: () => import('@features/help/help.component').then(m => m.HelpComponent)
      },
      {
        path: 'notifications',
        loadComponent: () => import('@features/notifications/notifications.component').then(m => m.NotificationsComponent)
      },
      {
        path: 'about',
        loadComponent: () => import('@features/about/about.component').then(m => m.AboutComponent)
      }
    ]
  },

];






