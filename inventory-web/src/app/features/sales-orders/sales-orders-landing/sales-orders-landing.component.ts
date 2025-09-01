import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-sales-orders-landing',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  template: `
    <div class="p-6 space-y-6">
      <!-- Header -->
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Sales Orders</h1>
          <p class="text-gray-600 dark:text-gray-400 mt-2">Manage customer orders, track sales, and process transactions</p>
        </div>
        
        <div class="flex space-x-3">
          <button 
            mat-raised-button 
            color="primary" 
            class="flex items-center space-x-2"
            (click)="createNewOrder()"
          >
            <mat-icon>add</mat-icon>
            <span>Create New Order</span>
          </button>
          
          <button 
            mat-stroked-button 
            class="flex items-center space-x-2"
            (click)="viewAllOrders()"
          >
            <mat-icon>list</mat-icon>
            <span>View All Orders</span>
          </button>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Orders</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">89</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-blue-600 dark:text-blue-400">receipt</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Orders</p>
              <p class="text-2xl font-bold text-yellow-600">12</p>
            </div>
            <div class="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-yellow-600 dark:text-yellow-400">pending</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Completed Today</p>
              <p class="text-2xl font-bold text-green-600">8</p>
            </div>
            <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-green-600 dark:text-green-400">check_circle</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Revenue</p>
              <p class="text-2xl font-bold text-green-600">$23,450</p>
            </div>
            <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-green-600 dark:text-green-400">attach_money</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Active Customers</p>
              <p class="text-2xl font-bold text-purple-600">34</p>
            </div>
            <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-purple-600 dark:text-purple-400">people</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Order Value</p>
              <p class="text-2xl font-bold text-indigo-600">$263</p>
            </div>
            <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-indigo-600 dark:text-indigo-400">trending_up</mat-icon>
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
            (click)="createNewOrder()"
          >
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-lg flex items-center justify-center bg-blue-100 dark:bg-blue-900">
                <mat-icon class="text-blue-600 dark:text-blue-400">add_shopping_cart</mat-icon>
              </div>
              <div class="flex-1">
                <h4 class="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  Create New Order
                </h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">Start a new sales order</p>
              </div>
              <mat-icon class="text-gray-400 group-hover:text-blue-500 transition-colors">arrow_forward</mat-icon>
            </div>
          </div>

          <div 
            class="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-all duration-200 cursor-pointer group"
            (click)="viewAllOrders()"
          >
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-lg flex items-center justify-center bg-green-100 dark:bg-green-900">
                <mat-icon class="text-green-600 dark:text-green-400">list</mat-icon>
              </div>
              <div class="flex-1">
                <h4 class="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  View All Orders
                </h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">Browse and manage orders</p>
              </div>
              <mat-icon class="text-gray-400 group-hover:text-blue-500 transition-colors">arrow_forward</mat-icon>
            </div>
          </div>

          <div 
            class="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-all duration-200 cursor-pointer group"
            (click)="viewPendingOrders()"
          >
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-lg flex items-center justify-center bg-yellow-100 dark:bg-yellow-900">
                <mat-icon class="text-yellow-600 dark:text-yellow-400">pending</mat-icon>
              </div>
              <div class="flex-1">
                <h4 class="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  Pending Orders
                </h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">Review pending orders</p>
              </div>
              <mat-icon class="text-gray-400 group-hover:text-blue-500 transition-colors">arrow_forward</mat-icon>
            </div>
          </div>
        </div>
      </mat-card>

      <!-- Recent Orders -->
      <mat-card class="p-6">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Recent Orders</h3>
          <button 
            mat-stroked-button 
            size="small"
            (click)="viewAllOrders()"
          >
            View All
          </button>
        </div>
        
        <div class="space-y-3">
          <div class="flex items-center space-x-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
            <div class="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
              <mat-icon class="text-green-600 dark:text-green-400 text-sm">check_circle</mat-icon>
            </div>
            <div class="flex-1">
              <p class="text-sm text-gray-900 dark:text-white">Order #SO-2024-016 completed</p>
              <p class="text-xs text-gray-500 dark:text-gray-400">2 hours ago - $450.00</p>
            </div>
          </div>
          
          <div class="flex items-center space-x-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
            <div class="w-8 h-8 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center">
              <mat-icon class="text-yellow-600 dark:text-yellow-400 text-sm">pending</mat-icon>
            </div>
            <div class="flex-1">
              <p class="text-sm text-gray-900 dark:text-white">Order #SO-2024-017 pending approval</p>
              <p class="text-xs text-gray-500 dark:text-gray-400">4 hours ago - $320.00</p>
            </div>
          </div>
          
          <div class="flex items-center space-x-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
            <div class="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
              <mat-icon class="text-blue-600 dark:text-blue-400 text-sm">shopping_cart</mat-icon>
            </div>
            <div class="flex-1">
              <p class="text-sm text-gray-900 dark:text-white">Order #SO-2024-018 created</p>
              <p class="text-xs text-gray-500 dark:text-gray-400">6 hours ago - $180.00</p>
            </div>
          </div>
        </div>
      </mat-card>
    </div>
  `,
  styles: []
})
export class SalesOrdersLandingComponent implements OnInit {
  constructor(private router: Router) {}

  ngOnInit(): void {
    console.log('SalesOrdersLandingComponent loaded successfully!');
    console.log('Current route:', this.router.url);
  }

  createNewOrder(): void {
    this.router.navigate(['/sales-orders/new']);
  }

  viewAllOrders(): void {
    this.router.navigate(['/sales-orders']);
  }

  viewPendingOrders(): void {
    this.router.navigate(['/sales-orders']);
  }
}
