import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatMenuModule],
  template: `
    <div class="p-6 space-y-6">
      <!-- Header -->
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Notifications Center</h1>
          <p class="text-gray-600 dark:text-gray-400 mt-2">Manage and view all your system notifications</p>
        </div>
        
        <div class="flex space-x-3">
          <button 
            mat-stroked-button 
            (click)="markAllAsRead()"
            class="flex items-center space-x-2 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600"
          >
            <mat-icon>done_all</mat-icon>
            <span>Mark All Read</span>
          </button>
          
          <button 
            mat-raised-button 
            color="primary"
            (click)="refreshNotifications()"
            class="flex items-center space-x-2 text-white"
          >
            <mat-icon>refresh</mat-icon>
            <span>Refresh</span>
          </button>
        </div>
      </div>

      <!-- Notification Filters -->
      <mat-card class="p-4">
        <div class="flex flex-wrap gap-2">
          <button 
            *ngFor="let filter of notificationFilters" 
            (click)="toggleFilter(filter)"
            class="px-3 py-1 rounded-full text-sm font-medium transition-colors cursor-pointer flex items-center space-x-2"
            [ngClass]="filter.selected ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'"
          >
            <span>{{ filter.label }}</span>
            <span class="text-xs bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-full">
              {{ filter.count }}
            </span>
          </button>
        </div>
      </mat-card>

      <!-- Notifications List -->
      <div class="space-y-4">
        <div *ngFor="let notification of filteredNotifications" 
             class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition-shadow">
          <div class="flex items-start space-x-4">
            <!-- Notification Icon -->
            <div class="w-12 h-12 rounded-full flex items-center justify-center" 
                 [ngClass]="getNotificationIconClass(notification.type)">
              <mat-icon class="text-white">{{ getNotificationIcon(notification.type) }}</mat-icon>
            </div>
            
            <!-- Notification Content -->
            <div class="flex-1">
              <div class="flex items-start justify-between">
                <div>
                  <h3 class="text-lg font-semibold text-gray-900 dark:text-white">{{ notification.title }}</h3>
                  <p class="text-gray-600 dark:text-gray-400 mt-1">{{ notification.message }}</p>
                  <div class="flex items-center space-x-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
                    <span class="flex items-center">
                      <mat-icon class="text-sm mr-1">schedule</mat-icon>
                      {{ notification.time }}
                    </span>
                    <span class="flex items-center">
                      <mat-icon class="text-sm mr-1">category</mat-icon>
                      {{ notification.category }}
                    </span>
                    <span *ngIf="notification.priority === 'high'" class="text-red-600 font-medium">High Priority</span>
                  </div>
                </div>
                
                <!-- Action Menu -->
                <button 
                  mat-icon-button 
                  [matMenuTriggerFor]="notificationMenu"
                  class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <mat-icon>more_vert</mat-icon>
                </button>
                
                <mat-menu #notificationMenu="matMenu">
                  <button mat-menu-item (click)="markAsRead(notification.id)">
                    <mat-icon>done</mat-icon>
                    <span>Mark as Read</span>
                  </button>
                  <button mat-menu-item (click)="archiveNotification(notification.id)">
                    <mat-icon>archive</mat-icon>
                    <span>Archive</span>
                  </button>
                  <button mat-menu-item (click)="deleteNotification(notification.id)" class="text-red-600">
                    <mat-icon>delete</mat-icon>
                    <span>Delete</span>
                  </button>
                </mat-menu>
              </div>
              
              <!-- Action Buttons -->
              <div class="flex space-x-2 mt-3" *ngIf="notification.actions && notification.actions.length > 0">
                <button 
                  *ngFor="let action of notification.actions"
                  mat-stroked-button 
                  size="small"
                  (click)="performAction(notification, action)"
                  [color]="action.color || 'primary'"
                >
                  <mat-icon class="text-sm mr-1">{{ action.icon }}</mat-icon>
                  {{ action.label }}
                </button>
              </div>
            </div>
            
            <!-- Read Status -->
            <div class="flex flex-col items-center space-y-2">
              <div *ngIf="!notification.read" class="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span class="text-xs text-gray-400">{{ notification.timeAgo }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- No Notifications -->
      <div *ngIf="filteredNotifications.length === 0" class="text-center py-12">
        <mat-icon class="text-6xl text-gray-300 dark:text-gray-600 mb-4">notifications_none</mat-icon>
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">No notifications found</h3>
        <p class="text-gray-600 dark:text-gray-400 mb-4">You're all caught up! Check back later for new updates.</p>
        <button 
          mat-raised-button 
          color="primary"
          (click)="refreshNotifications()"
          class="text-white"
        >
          <mat-icon class="mr-2">refresh</mat-icon>
          Refresh
        </button>
      </div>

      <!-- Load More -->
      <div *ngIf="hasMoreNotifications" class="text-center">
        <button 
          mat-stroked-button 
          (click)="loadMoreNotifications()"
          class="px-8 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600"
        >
          <mat-icon class="mr-2">expand_more</mat-icon>
          Load More Notifications
        </button>
      </div>
    </div>
  `,
  styles: []
})
export class NotificationsComponent implements OnInit {
  notifications: any[] = [];
  filteredNotifications: any[] = [];
  notificationFilters = [
    { label: 'All', selected: true, type: 'all', count: 0 },
    { label: 'Unread', selected: false, type: 'unread', count: 0 },
    { label: 'Alerts', selected: false, type: 'alert', count: 0 },
    { label: 'Updates', selected: false, type: 'update', count: 0 },
    { label: 'Orders', selected: false, type: 'order', count: 0 }
  ];
  hasMoreNotifications = true;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadNotifications();
    this.updateFilterCounts();
  }

  loadNotifications(): void {
    // Simulate loading notifications
    this.notifications = [
      {
        id: '1',
        title: 'Low Stock Alert',
        message: 'Laptop charger stock is below reorder point. Current stock: 5 units',
        type: 'alert',
        category: 'Inventory',
        priority: 'high',
        time: '2 minutes ago',
        timeAgo: '2m',
        read: false,
        actions: [
          { label: 'View Item', icon: 'visibility', color: 'primary', action: 'view' },
          { label: 'Reorder', icon: 'add_shopping_cart', color: 'accent', action: 'reorder' }
        ]
      },
      {
        id: '2',
        title: 'New Order Received',
        message: 'Sales order #SO-2024-016 has been created by John Doe',
        type: 'update',
        category: 'Sales',
        priority: 'medium',
        time: '15 minutes ago',
        timeAgo: '15m',
        read: false,
        actions: [
          { label: 'View Order', icon: 'receipt', color: 'primary', action: 'view' },
          { label: 'Process', icon: 'play_arrow', color: 'accent', action: 'process' }
        ]
      },
      {
        id: '3',
        title: 'System Update Available',
        message: 'A new system update (v1.2.0) is available for installation',
        type: 'update',
        category: 'System',
        priority: 'low',
        time: '1 hour ago',
        timeAgo: '1h',
        read: true,
        actions: [
          { label: 'Update Now', icon: 'system_update', color: 'primary', action: 'update' },
          { label: 'Later', icon: 'schedule', color: 'warn', action: 'later' }
        ]
      },
      {
        id: '4',
        title: 'Payment Received',
        message: 'Payment of $450.00 received for invoice #INV-2024-015',
        type: 'update',
        category: 'Finance',
        priority: 'medium',
        time: '2 hours ago',
        timeAgo: '2h',
        read: true,
        actions: [
          { label: 'View Invoice', icon: 'receipt_long', color: 'primary', action: 'view' }
        ]
      },
      {
        id: '5',
        title: 'Supplier Delivery',
        message: 'Expected delivery from TechCorp for order #PO-2024-008',
        type: 'update',
        category: 'Procurement',
        priority: 'medium',
        time: '3 hours ago',
        timeAgo: '3h',
        read: true,
        actions: [
          { label: 'Track Delivery', icon: 'local_shipping', color: 'primary', action: 'track' }
        ]
      }
    ];
    
    this.filteredNotifications = [...this.notifications];
  }

  updateFilterCounts(): void {
    this.notificationFilters[0].count = this.notifications.length;
    this.notificationFilters[1].count = this.notifications.filter(n => !n.read).length;
    this.notificationFilters[2].count = this.notifications.filter(n => n.type === 'alert').length;
    this.notificationFilters[3].count = this.notifications.filter(n => n.type === 'update').length;
    this.notificationFilters[4].count = this.notifications.filter(n => n.category === 'Sales' || n.category === 'Procurement').length;
  }

  toggleFilter(filter: any): void {
    this.notificationFilters.forEach(f => f.selected = false);
    filter.selected = true;
    this.applyFilter(filter.type);
  }

  applyFilter(filterType: string): void {
    switch (filterType) {
      case 'unread':
        this.filteredNotifications = this.notifications.filter(n => !n.read);
        break;
      case 'alert':
        this.filteredNotifications = this.notifications.filter(n => n.type === 'alert');
        break;
      case 'update':
        this.filteredNotifications = this.notifications.filter(n => n.type === 'update');
        break;
      case 'order':
        this.filteredNotifications = this.notifications.filter(n => 
          n.category === 'Sales' || n.category === 'Procurement'
        );
        break;
      default:
        this.filteredNotifications = [...this.notifications];
    }
  }

  getNotificationIcon(type: string): string {
    switch (type) {
      case 'alert': return 'warning';
      case 'update': return 'info';
      case 'order': return 'shopping_cart';
      default: return 'notifications';
    }
  }

  getNotificationIconClass(type: string): string {
    switch (type) {
      case 'alert': return 'bg-red-500';
      case 'update': return 'bg-blue-500';
      case 'order': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  }

  markAsRead(id: string): void {
    const notification = this.notifications.find(n => n.id === id);
    if (notification) {
      notification.read = true;
      this.updateFilterCounts();
    }
  }

  markAllAsRead(): void {
    this.notifications.forEach(n => n.read = true);
    this.updateFilterCounts();
    this.applyFilter(this.notificationFilters.find(f => f.selected)?.type || 'all');
  }

  archiveNotification(id: string): void {
    this.notifications = this.notifications.filter(n => n.id !== id);
    this.updateFilterCounts();
    this.applyFilter(this.notificationFilters.find(f => f.selected)?.type || 'all');
  }

  deleteNotification(id: string): void {
    if (confirm('Are you sure you want to delete this notification?')) {
      this.notifications = this.notifications.filter(n => n.id !== id);
      this.updateFilterCounts();
      this.applyFilter(this.notificationFilters.find(f => f.selected)?.type || 'all');
    }
  }

  performAction(notification: any, action: any): void {
    switch (action.action) {
      case 'view':
        if (notification.category === 'Inventory') {
          this.router.navigate(['/inventory/items']);
        } else if (notification.category === 'Sales') {
          this.router.navigate(['/sales-orders']);
        } else if (notification.category === 'Finance') {
          this.router.navigate(['/financial']);
        }
        break;
      case 'reorder':
        this.router.navigate(['/purchase-orders/new']);
        break;
      case 'process':
        this.router.navigate(['/sales-orders']);
        break;
      case 'update':
        alert('System update initiated...');
        break;
      case 'track':
        this.router.navigate(['/purchase-orders']);
        break;
    }
    
    // Mark as read after action
    this.markAsRead(notification.id);
  }

  refreshNotifications(): void {
    this.loadNotifications();
    this.updateFilterCounts();
    this.applyFilter(this.notificationFilters.find(f => f.selected)?.type || 'all');
  }

  loadMoreNotifications(): void {
    // Simulate loading more notifications
    alert('Loading more notifications...');
    this.hasMoreNotifications = false;
  }
}
