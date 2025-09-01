import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { HasRoleDirective } from '@/app/shared/directives/has-role.directive';

@Component({
  selector: 'app-inventory-landing',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, HasRoleDirective],
  template: `
    <div class="p-6 space-y-6">
      <!-- Header -->
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Inventory Management</h1>
          <p class="text-gray-600 dark:text-gray-400 mt-2">Manage your inventory, track stock levels, and monitor movements</p>
        </div>
        
        <div class="flex space-x-3">
          <button 
            mat-raised-button 
            color="primary" 
            class="flex items-center space-x-2 text-white"
            (click)="addNewItem()"
            *hasRole="['ADMIN','MANAGER','CLERK']"
          >
            <mat-icon>add</mat-icon>
            <span>Add New Item</span>
          </button>
          
          <button 
            mat-stroked-button 
            class="flex items-center space-x-2 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600"
            (click)="adjustStock()"
            *hasRole="['ADMIN','MANAGER','CLERK']"
          >
            <mat-icon>swap_horiz</mat-icon>
            <span>Adjust Stock</span>
          </button>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Items</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">156</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-blue-600 dark:text-blue-400">inventory</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Low Stock</p>
              <p class="text-2xl font-bold text-yellow-600">8</p>
            </div>
            <div class="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-yellow-600 dark:text-yellow-400">warning</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Out of Stock</p>
              <p class="text-2xl font-bold text-red-600">3</p>
            </div>
            <div class="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-red-600 dark:text-red-400">error</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Value</p>
              <p class="text-2xl font-bold text-green-600">$45,680</p>
            </div>
            <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-green-600 dark:text-green-400">attach_money</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Categories</p>
              <p class="text-2xl font-bold text-purple-600">12</p>
            </div>
            <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-purple-600 dark:text-purple-400">category</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Suppliers</p>
              <p class="text-2xl font-bold text-indigo-600">24</p>
            </div>
            <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-indigo-600 dark:text-indigo-400">business</mat-icon>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <mat-card class="p-6">
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">Quick Actions</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div 
            class="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-all duration-200 cursor-pointer group"
            (click)="navigateTo('/inventory/items')"
          >
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-lg flex items-center justify-center bg-blue-100 dark:bg-blue-900">
                <mat-icon class="text-blue-600 dark:text-blue-400">inventory</mat-icon>
              </div>
              <div class="flex-1">
                <h4 class="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  Manage Items
                </h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">View and manage inventory items</p>
              </div>
              <mat-icon class="text-gray-400 group-hover:text-blue-500 transition-colors">arrow_forward</mat-icon>
            </div>
          </div>

          <div 
            class="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-all duration-200 cursor-pointer group"
            (click)="navigateTo('/inventory/categories')"
          >
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-lg flex items-center justify-center bg-green-100 dark:bg-green-900">
                <mat-icon class="text-green-600 dark:text-green-400">category</mat-icon>
              </div>
              <div class="flex-1">
                <h4 class="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  Categories
                </h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">Organize items by categories</p>
              </div>
              <mat-icon class="text-gray-400 group-hover:text-blue-500 transition-colors">arrow_forward</mat-icon>
            </div>
          </div>

          <div 
            class="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-all duration-200 cursor-pointer group"
            (click)="navigateTo('/inventory/stock-movements')"
          >
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-lg flex items-center justify-center bg-yellow-100 dark:bg-yellow-900">
                <mat-icon class="text-yellow-600 dark:text-yellow-400">swap_horiz</mat-icon>
              </div>
              <div class="flex-1">
                <h4 class="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  Stock Movements
                </h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">Track stock changes and movements</p>
              </div>
              <mat-icon class="text-gray-400 group-hover:text-blue-500 transition-colors">arrow_forward</mat-icon>
            </div>
          </div>
        </div>
      </mat-card>

      <!-- Recent Activity -->
      <mat-card class="p-6">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Recent Activity</h3>
          <button 
            mat-stroked-button 
            size="small"
            (click)="viewAllActivity()"
            class="text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600"
          >
            View All
          </button>
        </div>
        
        <div class="space-y-3">
          <div class="flex items-center space-x-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
            <div class="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
              <mat-icon class="text-green-600 dark:text-green-400 text-sm">add</mat-icon>
            </div>
            <div class="flex-1">
              <p class="text-sm text-gray-900 dark:text-white">New item "Laptop Charger" added to inventory</p>
              <p class="text-xs text-gray-500 dark:text-gray-400">2 hours ago by John Doe</p>
            </div>
          </div>
          
          <div class="flex items-center space-x-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
            <div class="w-8 h-8 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center">
              <mat-icon class="text-yellow-600 dark:text-yellow-400 text-sm">warning</mat-icon>
            </div>
            <div class="flex-1">
              <p class="text-sm text-gray-900 dark:text-white">Low stock alert for "Wireless Mouse"</p>
              <p class="text-xs text-gray-500 dark:text-gray-400">4 hours ago by System</p>
            </div>
          </div>
          
          <div class="flex items-center space-x-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
            <div class="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
              <mat-icon class="text-blue-600 dark:text-blue-400 text-sm">swap_horiz</mat-icon>
            </div>
            <div class="flex-1">
              <p class="text-sm text-gray-900 dark:text-white">Stock adjusted for "USB Cable"</p>
              <p class="text-xs text-gray-500 dark:text-gray-400">6 hours ago by Mike Johnson</p>
            </div>
          </div>
        </div>
      </mat-card>
    </div>
  `,
  styles: []
})
export class InventoryLandingComponent {
  constructor(private router: Router) {
    console.log('InventoryLandingComponent constructor called!');
  }

  addNewItem(): void {
    this.router.navigate(['/inventory/items/new']);
  }

  adjustStock(): void {
    this.router.navigate(['/inventory/stock-movements']);
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  viewAllActivity(): void {
    this.router.navigate(['/inventory/stock-movements']);
  }
}
