import { Routes } from '@angular/router';
import { roleGuard } from '@core/guards/role.guard';

export const INVENTORY_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => {
      console.log('Loading InventoryLandingComponent...');
      return import('@features/inventory/inventory-landing/inventory-landing.component').then(m => {
        console.log('InventoryLandingComponent loaded successfully:', m.InventoryLandingComponent);
        return m.InventoryLandingComponent;
      });
    }
  },
  {
    path: 'items',
    loadComponent: () => import('./items/items-list/items-list.component').then(m => m.ItemsListComponent)
  },
  {
    path: 'items/new',
    loadComponent: () => import('./items/item-form/item-form.component').then(m => m.ItemFormComponent)
  },
  {
    path: 'categories',
    loadComponent: () => import('./categories/categories-list/categories-list.component').then(m => m.CategoriesListComponent)
  },
  {
    path: 'stock-movements',
    loadComponent: () => import('./stock-movements/stock-movements-list/stock-movements-list.component').then(m => m.StockMovementsListComponent)
  }
];






