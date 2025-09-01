import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';

@Component({
  selector: 'app-help',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatExpansionModule],
  template: `
    <div class="p-6 space-y-6">
      <!-- Header -->
      <div class="text-center">
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Help & Support</h1>
        <p class="text-gray-600 dark:text-gray-400 mt-2">Get help with using the Inventory Management System</p>
      </div>

      <!-- Quick Help Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <mat-card class="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer" (click)="scrollToSection('getting-started')">
          <div class="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <mat-icon class="text-blue-600 dark:text-blue-400 text-2xl">play_circle</mat-icon>
          </div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Getting Started</h3>
          <p class="text-gray-600 dark:text-gray-400">Learn the basics of the system</p>
        </mat-card>

        <mat-card class="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer" (click)="scrollToSection('inventory')">
          <div class="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <mat-icon class="text-green-600 dark:text-green-400 text-2xl">inventory</mat-icon>
          </div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Inventory Management</h3>
          <p class="text-gray-600 dark:text-gray-400">Manage your inventory items</p>
        </mat-card>

        <mat-card class="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer" (click)="scrollToSection('orders')">
          <div class="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <mat-icon class="text-purple-600 dark:text-purple-400 text-2xl">shopping_cart</mat-icon>
          </div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Orders & Sales</h3>
          <p class="text-gray-600 dark:text-gray-400">Handle orders and sales</p>
        </mat-card>
      </div>

      <!-- Help Sections -->
      <div class="space-y-6">
        <!-- Getting Started -->
        <mat-card id="getting-started" class="p-6">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <mat-icon class="mr-2 text-blue-600">play_circle</mat-icon>
            Getting Started
          </h2>
          
          <mat-expansion-panel class="mb-4">
            <mat-expansion-panel-header>
              <mat-panel-title>How to Login</mat-panel-title>
            </mat-expansion-panel-header>
            <p class="text-gray-600 dark:text-gray-400">
              1. Navigate to the login page<br>
              2. Enter your email and password<br>
              3. Click "Sign In" to access the system
            </p>
          </mat-expansion-panel>

          <mat-expansion-panel class="mb-4">
            <mat-expansion-panel-header>
              <mat-panel-title>Dashboard Overview</mat-panel-title>
            </mat-expansion-panel-header>
            <p class="text-gray-600 dark:text-gray-400">
              The dashboard provides an overview of your inventory, recent activities, and quick access to common functions.
            </p>
          </mat-expansion-panel>

          <mat-expansion-panel class="mb-4">
            <mat-expansion-panel-header>
              <mat-panel-title>Navigation Basics</mat-panel-title>
            </mat-expansion-panel-header>
            <p class="text-gray-600 dark:text-gray-400">
              Use the sidebar to navigate between different sections. The toolbar provides quick access to search, quick actions, help, and settings.
            </p>
          </mat-expansion-panel>
        </mat-card>

        <!-- Inventory Management -->
        <mat-card id="inventory" class="p-6">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <mat-icon class="mr-2 text-green-600">inventory</mat-icon>
            Inventory Management
          </h2>
          
          <mat-expansion-panel class="mb-4">
            <mat-expansion-panel-header>
              <mat-panel-title>Adding New Items</mat-panel-title>
            </mat-expansion-panel-header>
            <p class="text-gray-600 dark:text-gray-400">
              1. Go to Inventory → Items<br>
              2. Click "Add New Item"<br>
              3. Fill in the required information<br>
              4. Click "Save" to add the item
            </p>
          </mat-expansion-panel>

          <mat-expansion-panel class="mb-4">
            <mat-expansion-panel-header>
              <mat-panel-title>Managing Stock Levels</mat-panel-title>
            </mat-expansion-panel-header>
            <p class="text-gray-600 dark:text-gray-400">
              Monitor stock levels, set reorder points, and track stock movements to maintain optimal inventory levels.
            </p>
          </mat-expansion-panel>
        </mat-card>

        <!-- Orders & Sales -->
        <mat-card id="orders" class="p-6">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <mat-icon class="mr-2 text-purple-600">shopping_cart</mat-icon>
            Orders & Sales
          </h2>
          
          <mat-expansion-panel class="mb-4">
            <mat-expansion-panel-header>
              <mat-panel-title>Creating Sales Orders</mat-panel-title>
            </mat-expansion-panel-header>
            <p class="text-gray-600 dark:text-gray-400">
              1. Go to Sales Orders<br>
              2. Click "Create New Order"<br>
              3. Select customer and add items<br>
              4. Process the order
            </p>
          </mat-expansion-panel>

          <mat-expansion-panel class="mb-4">
            <mat-expansion-panel-header>
              <mat-panel-title>Purchase Orders</mat-panel-title>
            </mat-expansion-panel-header>
            <p class="text-gray-600 dark:text-gray-400">
              Create purchase orders to replenish inventory from suppliers and track procurement activities.
            </p>
          </mat-expansion-panel>

          <mat-expansion-panel class="mb-4">
            <mat-expansion-panel-header>
              <mat-panel-title>Order Management</mat-panel-title>
            </mat-expansion-panel-header>
            <p class="text-gray-600 dark:text-gray-400">
              Track order status, manage fulfillment, and handle customer inquiries from the Orders dashboard.
            </p>
          </mat-expansion-panel>
        </mat-card>

        <!-- Reports & Analytics -->
        <mat-card id="reports" class="p-6">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <mat-icon class="mr-2 text-orange-600">analytics</mat-icon>
            Reports & Analytics
          </h2>
          
          <mat-expansion-panel class="mb-4">
            <mat-expansion-panel-header>
              <mat-panel-title>Generating Reports</mat-panel-title>
            </mat-expansion-panel-header>
            <p class="text-gray-600 dark:text-gray-400">
              1. Go to Reports section<br>
              2. Select report type (Inventory, Sales, Financial)<br>
              3. Set date range and filters<br>
              4. Generate and export reports
            </p>
          </mat-expansion-panel>

          <mat-expansion-panel class="mb-4">
            <mat-expansion-panel-header>
              <mat-panel-title>Dashboard Analytics</mat-panel-title>
            </mat-expansion-panel-header>
            <p class="text-gray-600 dark:text-gray-400">
              View real-time analytics, charts, and KPIs on the dashboard to monitor business performance.
            </p>
          </mat-expansion-panel>
        </mat-card>

        <!-- User Management -->
        <mat-card id="users" class="p-6">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <mat-icon class="mr-2 text-indigo-600">people</mat-icon>
            User Management
          </h2>
          
          <mat-expansion-panel class="mb-4">
            <mat-expansion-panel-header>
              <mat-panel-title>User Roles & Permissions</mat-panel-title>
            </mat-expansion-panel-header>
            <p class="text-gray-600 dark:text-gray-400">
              Different user roles have different access levels:<br>
              • Admin: Full system access<br>
              • Manager: Inventory and order management<br>
              • Clerk: Basic operations<br>
              • Viewer: Read-only access
            </p>
          </mat-expansion-panel>

          <mat-expansion-panel class="mb-4">
            <mat-expansion-panel-header>
              <mat-panel-title>Account Settings</mat-panel-title>
            </mat-expansion-panel-header>
            <p class="text-gray-600 dark:text-gray-400">
              Manage your profile, change password, and configure notification preferences in the Settings section.
            </p>
          </mat-expansion-panel>
        </mat-card>
      </div>

      <!-- FAQ Section -->
      <mat-card class="p-6">
        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
          <mat-icon class="mr-2 text-yellow-600">help</mat-icon>
          Frequently Asked Questions
        </h2>
        
        <div class="space-y-4">
          <mat-expansion-panel>
            <mat-expansion-panel-header>
              <mat-panel-title>How do I reset my password?</mat-panel-title>
            </mat-expansion-panel-header>
            <p class="text-gray-600 dark:text-gray-400">
              Contact your system administrator to reset your password. You can also use the "Forgot Password" link on the login page.
            </p>
          </mat-expansion-panel>

          <mat-expansion-panel>
            <mat-expansion-panel-header>
              <mat-panel-title>Can I export my data?</mat-panel-title>
            </mat-expansion-panel-header>
            <p class="text-gray-600 dark:text-gray-400">
              Yes, you can export data in various formats (CSV, Excel, PDF) from the Reports section or individual item lists.
            </p>
          </mat-expansion-panel>

          <mat-expansion-panel>
            <mat-expansion-panel-header>
              <mat-panel-title>How do I set up low stock alerts?</mat-panel-title>
            </mat-expansion-panel-header>
            <p class="text-gray-600 dark:text-gray-400">
              Set reorder points for items in the Inventory section. The system will automatically alert you when stock falls below these levels.
            </p>
          </mat-expansion-panel>

          <mat-expansion-panel>
            <mat-expansion-panel-header>
              <mat-panel-title>Is the system mobile-friendly?</mat-panel-title>
            </mat-expansion-panel-header>
            <p class="text-gray-600 dark:text-gray-400">
              Yes, the system is fully responsive and works on all devices including smartphones and tablets.
            </p>
          </mat-expansion-panel>
        </div>
      </mat-card>

      <!-- Troubleshooting Guide -->
      <mat-card class="p-6">
        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
          <mat-icon class="mr-2 text-red-600">build</mat-icon>
          Troubleshooting Guide
        </h2>
        
        <div class="space-y-4">
          <div class="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
            <h3 class="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Common Issues & Solutions</h3>
            <ul class="text-yellow-700 dark:text-yellow-300 space-y-2 text-sm">
              <li><strong>Page not loading:</strong> Check your internet connection and refresh the page</li>
              <li><strong>Can't save changes:</strong> Ensure you have the required permissions for your role</li>
              <li><strong>Search not working:</strong> Try clearing your browser cache or using different search terms</li>
              <li><strong>Slow performance:</strong> Close other browser tabs and clear browser cache</li>
            </ul>
          </div>
        </div>
      </mat-card>

      <!-- Contact Support -->
      <mat-card class="p-6 bg-blue-50 dark:bg-blue-900/20">
        <div class="text-center">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Need More Help?</h3>
          <p class="text-gray-600 dark:text-gray-400 mb-4">Contact our support team for additional assistance</p>
          <div class="flex justify-center space-x-4">
            <button 
              mat-raised-button 
              color="primary"
              (click)="contactSupport()"
              class="text-white"
            >
              <mat-icon class="mr-2">support_agent</mat-icon>
              Contact Support
            </button>
            <button 
              mat-stroked-button
              (click)="openDocumentation()"
              class="text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600"
            >
              <mat-icon class="mr-2">description</mat-icon>
              Documentation
            </button>
          </div>
        </div>
      </mat-card>

      <!-- Keyboard Shortcuts -->
      <mat-card class="p-6">
        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
          <mat-icon class="mr-2 text-green-600">keyboard</mat-icon>
          Keyboard Shortcuts
        </h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="space-y-2">
            <div class="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-800 rounded">
              <span class="font-medium">Search</span>
              <kbd class="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded text-sm">Ctrl + K</kbd>
            </div>
            <div class="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-800 rounded">
              <span class="font-medium">New Item</span>
              <kbd class="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded text-sm">Ctrl + N</kbd>
            </div>
            <div class="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-800 rounded">
              <span class="font-medium">Save</span>
              <kbd class="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded text-sm">Ctrl + S</kbd>
            </div>
          </div>
          <div class="space-y-2">
            <div class="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-800 rounded">
              <span class="font-medium">Refresh</span>
              <kbd class="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded text-sm">F5</kbd>
            </div>
            <div class="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-800 rounded">
              <span class="font-medium">Help</span>
              <kbd class="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded text-sm">F1</kbd>
            </div>
            <div class="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-800 rounded">
              <span class="font-medium">Settings</span>
              <kbd class="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded text-sm">Ctrl + ,</kbd>
            </div>
          </div>
        </div>
      </mat-card>

      <!-- Quick Tips -->
      <mat-card class="p-6">
        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
          <mat-icon class="mr-2 text-teal-600">lightbulb</mat-icon>
          Quick Tips
        </h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div class="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <mat-icon class="text-blue-600 dark:text-blue-400 mb-2">star</mat-icon>
            <h3 class="font-semibold text-blue-800 dark:text-blue-200 mb-2">Favorites</h3>
            <p class="text-blue-700 dark:text-blue-300 text-sm">Pin frequently used items to your dashboard for quick access.</p>
          </div>
          
          <div class="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
            <mat-icon class="text-green-600 dark:text-green-400 mb-2">notifications</mat-icon>
            <h3 class="font-semibold text-green-800 dark:text-green-200 mb-2">Alerts</h3>
            <p class="text-green-700 dark:text-green-300 text-sm">Set up custom alerts for low stock, overdue orders, and more.</p>
          </div>
          
          <div class="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
            <mat-icon class="text-purple-600 dark:text-purple-400 mb-2">trending_up</mat-icon>
            <h3 class="font-semibold text-purple-800 dark:text-purple-200 mb-2">Analytics</h3>
            <p class="text-purple-700 dark:text-purple-300 text-sm">Use the analytics dashboard to track trends and make data-driven decisions.</p>
          </div>
        </div>
      </mat-card>
    </div>
  `,
  styles: []
})
export class HelpComponent {
  constructor(private router: Router) {}

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  contactSupport(): void {
    // Navigate to support contact page or open email
    window.open('mailto:support@inventory.com?subject=Help Request', '_blank');
  }

  openDocumentation(): void {
    // Open documentation in new tab
    window.open('https://docs.inventory-management.com', '_blank');
  }
}
