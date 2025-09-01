import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastService } from '@shared/services/toast.service';

@Component({
  selector: 'app-customers-list',
  standalone: true,
  imports: [
    CommonModule, 
    MatCardModule, 
    MatButtonModule, 
    MatIconModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatChipsModule,
    MatMenuModule,
    MatDialogModule,
    MatSnackBarModule,
    MatTooltipModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatProgressBarModule,
    FormsModule,
    ReactiveFormsModule
  ],
  template: `
    <div class="p-6 space-y-6">
      <!-- Header -->
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Customer Management</h1>
          <p class="text-gray-600 dark:text-gray-400">Manage customer relationships, track sales, and maintain client database</p>
        </div>
        
        <div class="flex space-x-3">
          <button 
            mat-raised-button 
            color="primary" 
            class="flex items-center space-x-2"
            (click)="createNewCustomer()"
          >
            <mat-icon>add</mat-icon>
            <span>Add Customer</span>
          </button>
          
          <button 
            mat-stroked-button 
            class="flex items-center space-x-2"
            (click)="exportCustomers()"
          >
            <mat-icon>download</mat-icon>
            <span>Export</span>
          </button>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Customers</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ getTotalCustomers() }}</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-blue-600 dark:text-blue-400">people</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Active Customers</p>
              <p class="text-2xl font-bold text-green-600">{{ getActiveCustomers() }}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-green-600 dark:text-green-400">check_circle</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">New This Month</p>
              <p class="text-2xl font-bold text-yellow-600">{{ getNewCustomersThisMonth() }}</p>
            </div>
            <div class="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-yellow-600 dark:text-yellow-400">new_releases</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Revenue</p>
              <p class="text-2xl font-bold text-purple-600">{{ getTotalRevenue() | currency:'USD':'symbol':'1.2-2' }}</p>
            </div>
            <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-purple-600 dark:text-purple-400">attach_money</mat-icon>
            </div>
          </div>
        </div>
      </div>

      <!-- Filters -->
      <mat-card class="p-6">
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">Filters</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <mat-form-field class="w-full">
            <mat-label>Status</mat-label>
            <mat-select [(ngModel)]="selectedStatus" (selectionChange)="applyFilters()">
              <mat-option value="">All Status</mat-option>
              <mat-option value="active">Active</mat-option>
              <mat-option value="inactive">Inactive</mat-option>
              <mat-option value="vip">VIP</mat-option>
              <mat-option value="prospect">Prospect</mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field class="w-full">
            <mat-label>Customer Type</mat-label>
            <mat-select [(ngModel)]="selectedCustomerType" (selectionChange)="applyFilters()">
              <mat-option value="">All Types</mat-option>
              <mat-option value="individual">Individual</mat-option>
              <mat-option value="business">Business</mat-option>
              <mat-option value="enterprise">Enterprise</mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field class="w-full">
            <mat-label>Location</mat-label>
            <mat-select [(ngModel)]="selectedLocation" (selectionChange)="applyFilters()">
              <mat-option value="">All Locations</mat-option>
              <mat-option value="north_america">North America</mat-option>
              <mat-option value="europe">Europe</mat-option>
              <mat-option value="asia">Asia</mat-option>
              <mat-option value="other">Other</mat-option>
            </mat-select>
          </mat-form-field>

          <div class="flex items-end">
            <button 
              mat-raised-button 
              color="primary" 
              class="w-full"
              (click)="applyFilters()"
            >
              <mat-icon>filter_list</mat-icon>
              Apply Filters
            </button>
          </div>
        </div>
      </mat-card>

      <!-- Customers Table -->
      <mat-card class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Customers List</h3>
          <div class="flex space-x-2">
            <button 
              mat-stroked-button 
              size="small"
              (click)="refreshCustomers()"
            >
              <mat-icon>refresh</mat-icon>
              Refresh
            </button>
          </div>
        </div>
        
        <div class="overflow-x-auto">
          <table mat-table [dataSource]="filteredCustomers()" matSort class="w-full">
            <!-- Customer Info Column -->
            <ng-container matColumnDef="customerInfo">
              <th mat-header-cell *matHeaderCellDef>Customer Info</th>
              <td mat-cell *matCellDef="let customer">
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <mat-icon class="text-blue-600 dark:text-blue-400 text-sm">{{ getCustomerIcon(customer.customerType) }}</mat-icon>
                  </div>
                  <div>
                    <p class="font-medium text-gray-900 dark:text-white">{{ customer.name }}</p>
                    <p class="text-sm text-gray-500 dark:text-gray-400">{{ customer.email }}</p>
                  </div>
                </div>
              </td>
            </ng-container>

            <!-- Contact Details Column -->
            <ng-container matColumnDef="contactDetails">
              <th mat-header-cell *matHeaderCellDef>Contact Details</th>
              <td mat-cell *matCellDef="let customer">
                <div class="space-y-1">
                  <p class="text-sm text-gray-900 dark:text-white">{{ customer.phone }}</p>
                  <p class="text-sm text-gray-500 dark:text-gray-400">{{ customer.company }}</p>
                </div>
              </td>
            </ng-container>

            <!-- Customer Type Column -->
            <ng-container matColumnDef="customerType">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Type</th>
              <td mat-cell *matCellDef="let customer">
                <span class="px-2 py-1 text-xs rounded-full" [ngClass]="getCustomerTypeBadgeColor(customer.customerType)">
                  {{ customer.customerType }}
                </span>
              </td>
            </ng-container>

            <!-- Status Column -->
            <ng-container matColumnDef="status">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Status</th>
              <td mat-cell *matCellDef="let customer">
                <span class="px-2 py-1 text-xs rounded-full" [ngClass]="getStatusBadgeColor(customer.status)">
                  {{ customer.status }}
                </span>
              </td>
            </ng-container>

            <!-- Location Column -->
            <ng-container matColumnDef="location">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Location</th>
              <td mat-cell *matCellDef="let customer">
                <span class="px-2 py-1 text-xs rounded-full" [ngClass]="getLocationBadgeColor(customer.location)">
                  {{ customer.location }}
                </span>
              </td>
            </ng-container>

            <!-- Total Orders Column -->
            <ng-container matColumnDef="totalOrders">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Orders</th>
              <td mat-cell *matCellDef="let customer">
                <span class="font-medium text-gray-900 dark:text-white">{{ customer.totalOrders }}</span>
              </td>
            </ng-container>

            <!-- Total Spent Column -->
            <ng-container matColumnDef="totalSpent">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Total Spent</th>
              <td mat-cell *matCellDef="let customer">
                <span class="font-medium text-gray-900 dark:text-white">{{ customer.totalSpent | currency:'USD':'symbol':'1.2-2' }}</span>
              </td>
            </ng-container>

            <!-- Last Order Column -->
            <ng-container matColumnDef="lastOrder">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Last Order</th>
              <td mat-cell *matCellDef="let customer">
                <span class="text-sm text-gray-600 dark:text-gray-400">{{ customer.lastOrderDate | date:'short' }}</span>
              </td>
            </ng-container>

            <!-- Actions Column -->
            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let customer">
                <div class="flex space-x-2">
                  <button 
                    mat-icon-button 
                    size="small"
                    class="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                    (click)="viewCustomer(customer)"
                    matTooltip="View Details"
                  >
                    <mat-icon>visibility</mat-icon>
                  </button>
                  
                  <button 
                    mat-icon-button 
                    size="small"
                    class="text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20"
                    (click)="editCustomer(customer)"
                    matTooltip="Edit Customer"
                  >
                    <mat-icon>edit</mat-icon>
                  </button>
                  
                  <button 
                    mat-icon-button 
                    size="small"
                    class="text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20"
                    (click)="viewOrders(customer)"
                    matTooltip="View Orders"
                  >
                    <mat-icon>shopping_cart</mat-icon>
                  </button>
                  
                  <button 
                    mat-icon-button 
                    [matMenuTriggerFor]="menu"
                    size="small"
                    class="text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
                    matTooltip="More Actions"
                  >
                    <mat-icon>more_vert</mat-icon>
                  </button>
                  
                  <mat-menu #menu="matMenu">
                    <button mat-menu-item (click)="activateCustomer(customer)">
                      <mat-icon>check_circle</mat-icon>
                      <span>Activate</span>
                    </button>
                    <button mat-menu-item (click)="deactivateCustomer(customer)">
                      <mat-icon>pause_circle</mat-icon>
                      <span>Deactivate</span>
                    </button>
                    <button mat-menu-item (click)="upgradeToVIP(customer)">
                      <mat-icon>star</mat-icon>
                      <span>Upgrade to VIP</span>
                    </button>
                    <button mat-menu-item (click)="viewAnalytics(customer)">
                      <mat-icon>analytics</mat-icon>
                      <span>Analytics</span>
                    </button>
                    <button mat-menu-item (click)="deleteCustomer(customer)">
                      <mat-icon>delete</mat-icon>
                      <span>Delete</span>
                    </button>
                  </mat-menu>
                </div>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row" class="hover:bg-gray-50 dark:hover:bg-gray-800"></tr>
          </table>

          <mat-paginator 
            [pageSizeOptions]="[5, 10, 25, 50]" 
            showFirstLastButtons
            aria-label="Select page of customers">
          </mat-paginator>
        </div>

        <!-- Empty State -->
        <div *ngIf="filteredCustomers().length === 0" class="text-center py-8">
          <mat-icon class="text-gray-400 text-6xl mb-4">people</mat-icon>
          <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-2">No Customers Found</h4>
          <p class="text-gray-500 dark:text-gray-400 mb-4">Try adjusting your filters or add a new customer</p>
          <button 
            mat-raised-button 
            color="primary"
            (click)="createNewCustomer()"
          >
            <mat-icon>add</mat-icon>
            Add First Customer
          </button>
        </div>
      </mat-card>

      <!-- Customer Insights -->
      <mat-card class="p-6">
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">Customer Insights</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="text-center">
            <div class="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-3">
              <mat-icon class="text-blue-600 dark:text-blue-400 text-2xl">trending_up</mat-icon>
            </div>
            <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-1">Top Spender</h4>
            <p class="text-sm text-gray-500 dark:text-gray-400">{{ getTopSpender()?.name || 'N/A' }}</p>
            <p class="text-lg font-bold text-blue-600">{{ getTopSpender()?.totalSpent | currency:'USD':'symbol':'1.2-2' }}</p>
          </div>
          
          <div class="text-center">
            <div class="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-3">
              <mat-icon class="text-green-600 dark:text-green-400 text-2xl">shopping_cart</mat-icon>
            </div>
            <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-1">Most Orders</h4>
            <p class="text-sm text-gray-500 dark:text-gray-400">{{ getMostOrders()?.name || 'N/A' }}</p>
            <p class="text-lg font-bold text-green-600">{{ getMostOrders()?.totalOrders || 0 }} orders</p>
          </div>
          
          <div class="text-center">
            <div class="w-16 h-16 bg-purple-100 dark:bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <mat-icon class="text-purple-600 dark:text-purple-400 text-2xl">star</mat-icon>
            </div>
            <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-1">VIP Customers</h4>
            <p class="text-sm text-gray-500 dark:text-gray-400">{{ getVIPCustomersCount() }} customers</p>
            <p class="text-lg font-bold text-purple-600">{{ getVIPCustomersRevenue() | currency:'USD':'symbol':'1.2-2' }}</p>
          </div>
        </div>
      </mat-card>
    </div>
  `,
  styles: []
})
export class CustomersListComponent implements OnInit {
  // Filter properties
  selectedStatus = signal<string>('');
  selectedCustomerType = signal<string>('');
  selectedLocation = signal<string>('');

  // Sample customers data
  customers = signal<Customer[]>([
    {
      id: '1',
      name: 'John Smith',
      email: 'john.smith@email.com',
      phone: '+1 (555) 123-4567',
      company: 'TechCorp Solutions',
      customerType: 'business',
      status: 'active',
      location: 'north_america',
      totalOrders: 45,
      totalSpent: 12500.00,
      lastOrderDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      address: '123 Business Ave, Tech District, CA',
      notes: 'Regular customer, prefers premium products'
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '+1 (555) 234-5678',
      company: 'OfficeMax Inc',
      customerType: 'enterprise',
      status: 'vip',
      location: 'north_america',
      totalOrders: 156,
      totalSpent: 89000.00,
      lastOrderDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      address: '456 Corporate Blvd, Business Center, NY',
      notes: 'VIP customer, high-value orders'
    },
    {
      id: '3',
      name: 'Mike Davis',
      email: 'mike.davis@email.com',
      phone: '+1 (555) 345-6789',
      company: 'StartupXYZ',
      customerType: 'business',
      status: 'active',
      location: 'europe',
      totalOrders: 23,
      totalSpent: 8500.00,
      lastOrderDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
      address: '789 Innovation Street, Tech Hub, London',
      notes: 'Growing startup, increasing order volume'
    },
    {
      id: '4',
      name: 'Lisa Chen',
      email: 'lisa.chen@email.com',
      phone: '+1 (555) 456-7890',
      company: 'Individual',
      customerType: 'individual',
      status: 'active',
      location: 'asia',
      totalOrders: 12,
      totalSpent: 3200.00,
      lastOrderDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
      address: '321 Personal Lane, Residential Area, Tokyo',
      notes: 'Individual customer, occasional orders'
    },
    {
      id: '5',
      name: 'David Wilson',
      email: 'david.wilson@email.com',
      phone: '+1 (555) 567-8901',
      company: 'Global Enterprises',
      customerType: 'enterprise',
      status: 'prospect',
      location: 'other',
      totalOrders: 3,
      totalSpent: 1500.00,
      lastOrderDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000), // 15 days ago
      address: '654 International Road, Global Business Park, Dubai',
      notes: 'Prospect customer, evaluating our services'
    },
    {
      id: '6',
      name: 'Emma Thompson',
      email: 'emma.thompson@email.com',
      phone: '+1 (555) 678-9012',
      company: 'Creative Studios',
      customerType: 'business',
      status: 'inactive',
      location: 'north_america',
      totalOrders: 8,
      totalSpent: 2100.00,
      lastOrderDate: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000), // 45 days ago
      address: '987 Creative Way, Arts District, LA',
      notes: 'Inactive customer, no recent orders'
    }
  ]);

  filteredCustomers = signal<Customer[]>([]);
  displayedColumns = ['customerInfo', 'contactDetails', 'customerType', 'status', 'location', 'totalOrders', 'totalSpent', 'lastOrder', 'actions'];

  constructor(
    private router: Router,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = this.customers();

    // Filter by status
    if (this.selectedStatus()) {
      filtered = filtered.filter(customer => customer.status === this.selectedStatus());
    }

    // Filter by customer type
    if (this.selectedCustomerType()) {
      filtered = filtered.filter(customer => customer.customerType === this.selectedCustomerType());
    }

    // Filter by location
    if (this.selectedLocation()) {
      filtered = filtered.filter(customer => customer.location === this.selectedLocation());
    }

    this.filteredCustomers.set(filtered);
  }

  createNewCustomer(): void {
    this.router.navigate(['/customers/new']);
  }

  exportCustomers(): void {
    console.log('Exporting customers...');
    this.toastService.info('Exporting customers...');
  }

  refreshCustomers(): void {
    this.applyFilters();
    this.toastService.success('Customers refreshed successfully!');
  }

  viewCustomer(customer: Customer): void {
    console.log('Viewing customer:', customer.name);
    this.router.navigate(['/customers/view', customer.id]);
  }

  editCustomer(customer: Customer): void {
    console.log('Editing customer:', customer.name);
    this.router.navigate(['/customers/edit', customer.id]);
  }

  viewOrders(customer: Customer): void {
    console.log('Viewing orders for customer:', customer.name);
    this.router.navigate(['/customers/orders', customer.id]);
  }

  activateCustomer(customer: Customer): void {
    console.log('Activating customer:', customer.name);
    // Update status logic would go here
    this.toastService.success(`Customer ${customer.name} activated successfully!`);
  }

  deactivateCustomer(customer: Customer): void {
    console.log('Deactivating customer:', customer.name);
    // Update status logic would go here
    this.toastService.success(`Customer ${customer.name} deactivated successfully!`);
  }

  upgradeToVIP(customer: Customer): void {
    console.log('Upgrading customer to VIP:', customer.name);
    // Upgrade logic would go here
    this.toastService.success(`Customer ${customer.name} upgraded to VIP successfully!`);
  }

  viewAnalytics(customer: Customer): void {
    console.log('Viewing analytics for customer:', customer.name);
    this.router.navigate(['/customers/analytics', customer.id]);
  }

  deleteCustomer(customer: Customer): void {
    console.log('Deleting customer:', customer.name);
    // Delete logic would go here
    this.toastService.success(`Customer ${customer.name} deleted successfully!`);
  }

  // Helper methods for UI styling
  getCustomerIcon(customerType: string): string {
    const icons: { [key: string]: string } = {
      individual: 'person',
      business: 'business',
      enterprise: 'domain'
    };
    return icons[customerType] || 'person';
  }

  getCustomerTypeBadgeColor(customerType: string): string {
    const colors: { [key: string]: string } = {
      individual: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
      business: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
      enterprise: 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200'
    };
    return colors[customerType] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  }

  getStatusBadgeColor(status: string): string {
    const colors: { [key: string]: string } = {
      active: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
      inactive: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200',
      vip: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
      prospect: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
    };
    return colors[status] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  }

  getLocationBadgeColor(location: string): string {
    const colors: { [key: string]: string } = {
      north_america: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
      europe: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
      asia: 'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200',
      other: 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200'
    };
    return colors[location] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  }

  // Stats calculation methods
  getTotalCustomers(): number {
    return this.customers().length;
  }

  getActiveCustomers(): number {
    return this.customers().filter(customer => customer.status === 'active' || customer.status === 'vip').length;
  }

  getNewCustomersThisMonth(): number {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    return this.customers().filter(customer => customer.lastOrderDate >= startOfMonth).length;
  }

  getTotalRevenue(): number {
    return this.customers().reduce((sum, customer) => sum + customer.totalSpent, 0);
  }

  // Performance analysis methods
  getTopSpender(): Customer | null {
    const customers = this.customers();
    if (customers.length === 0) return null;
    return customers.reduce((top, current) => 
      current.totalSpent > top.totalSpent ? current : top
    );
  }

  getMostOrders(): Customer | null {
    const customers = this.customers();
    if (customers.length === 0) return null;
    return customers.reduce((most, current) => 
      current.totalOrders > most.totalOrders ? current : most
    );
  }

  getVIPCustomersCount(): number {
    return this.customers().filter(customer => customer.status === 'vip').length;
  }

  getVIPCustomersRevenue(): number {
    return this.customers()
      .filter(customer => customer.status === 'vip')
      .reduce((sum, customer) => sum + customer.totalSpent, 0);
  }
}

// Customer interface
interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  customerType: string;
  status: string;
  location: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: Date;
  address: string;
  notes: string;
}
