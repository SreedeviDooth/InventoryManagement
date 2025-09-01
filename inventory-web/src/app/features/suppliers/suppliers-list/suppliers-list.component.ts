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
  selector: 'app-suppliers-list',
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
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Suppliers Management</h1>
          <p class="text-gray-600 dark:text-gray-400">Manage supplier relationships, track performance, and maintain vendor database</p>
        </div>
        
        <div class="flex space-x-3">
          <button 
            mat-raised-button 
            color="primary" 
            class="flex items-center space-x-2"
            (click)="createNewSupplier()"
          >
            <mat-icon>add</mat-icon>
            <span>Add Supplier</span>
          </button>
          
          <button 
            mat-stroked-button 
            class="flex items-center space-x-2"
            (click)="exportSuppliers()"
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
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Suppliers</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ getTotalSuppliers() }}</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-blue-600 dark:text-blue-400">business</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Active Suppliers</p>
              <p class="text-2xl font-bold text-green-600">{{ getActiveSuppliers() }}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-green-600 dark:text-green-400">check_circle</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Approval</p>
              <p class="text-2xl font-bold text-yellow-600">{{ getPendingSuppliers() }}</p>
            </div>
            <div class="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-yellow-600 dark:text-yellow-400">pending</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Spend</p>
              <p class="text-2xl font-bold text-purple-600">{{ getTotalSpend() | currency:'USD':'symbol':'1.2-2' }}</p>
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
              <mat-option value="pending">Pending</mat-option>
              <mat-option value="suspended">Suspended</mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field class="w-full">
            <mat-label>Category</mat-label>
            <mat-select [(ngModel)]="selectedCategory" (selectionChange)="applyFilters()">
              <mat-option value="">All Categories</mat-option>
              <mat-option value="electronics">Electronics</mat-option>
              <mat-option value="office_supplies">Office Supplies</mat-option>
              <mat-option value="furniture">Furniture</mat-option>
              <mat-option value="software">Software</mat-option>
              <mat-option value="services">Services</mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field class="w-full">
            <mat-label>Rating</mat-label>
            <mat-select [(ngModel)]="selectedRating" (selectionChange)="applyFilters()">
              <mat-option value="">All Ratings</mat-option>
              <mat-option value="5">5 Stars</mat-option>
              <mat-option value="4">4+ Stars</mat-option>
              <mat-option value="3">3+ Stars</mat-option>
              <mat-option value="2">2+ Stars</mat-option>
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

      <!-- Suppliers Table -->
      <mat-card class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Suppliers List</h3>
          <div class="flex space-x-2">
            <button 
              mat-stroked-button 
              size="small"
              (click)="refreshSuppliers()"
            >
              <mat-icon>refresh</mat-icon>
              Refresh
            </button>
          </div>
        </div>
        
        <div class="overflow-x-auto">
          <table mat-table [dataSource]="filteredSuppliers()" matSort class="w-full">
            <!-- Company Name Column -->
            <ng-container matColumnDef="companyName">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Company Name</th>
              <td mat-cell *matCellDef="let supplier">
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <mat-icon class="text-blue-600 dark:text-blue-400 text-sm">{{ getSupplierIcon(supplier.category) }}</mat-icon>
                  </div>
                  <div>
                    <p class="font-medium text-gray-900 dark:text-white">{{ supplier.companyName }}</p>
                    <p class="text-sm text-gray-500 dark:text-gray-400">{{ supplier.contactPerson }}</p>
                  </div>
                </div>
              </td>
            </ng-container>

            <!-- Contact Info Column -->
            <ng-container matColumnDef="contactInfo">
              <th mat-header-cell *matHeaderCellDef>Contact Info</th>
              <td mat-cell *matCellDef="let supplier">
                <div class="space-y-1">
                  <p class="text-sm text-gray-900 dark:text-white">{{ supplier.email }}</p>
                  <p class="text-sm text-gray-500 dark:text-gray-400">{{ supplier.phone }}</p>
                </div>
              </td>
            </ng-container>

            <!-- Category Column -->
            <ng-container matColumnDef="category">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Category</th>
              <td mat-cell *matCellDef="let supplier">
                <span class="px-2 py-1 text-xs rounded-full" [ngClass]="getCategoryBadgeColor(supplier.category)">
                  {{ supplier.category }}
                </span>
              </td>
            </ng-container>

            <!-- Status Column -->
            <ng-container matColumnDef="status">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Status</th>
              <td mat-cell *matCellDef="let supplier">
                <span class="px-2 py-1 text-xs rounded-full" [ngClass]="getStatusBadgeColor(supplier.status)">
                  {{ supplier.status }}
                </span>
              </td>
            </ng-container>

            <!-- Rating Column -->
            <ng-container matColumnDef="rating">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Rating</th>
              <td mat-cell *matCellDef="let supplier">
                <div class="flex items-center space-x-1">
                  <span class="text-sm font-medium text-gray-900 dark:text-white">{{ supplier.rating }}</span>
                  <mat-icon class="text-yellow-500 text-sm">star</mat-icon>
                </div>
              </td>
            </ng-container>

            <!-- Total Orders Column -->
            <ng-container matColumnDef="totalOrders">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Orders</th>
              <td mat-cell *matCellDef="let supplier">
                <span class="font-medium text-gray-900 dark:text-white">{{ supplier.totalOrders }}</span>
              </td>
            </ng-container>

            <!-- Total Spend Column -->
            <ng-container matColumnDef="totalSpend">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Total Spend</th>
              <td mat-cell *matCellDef="let supplier">
                <span class="font-medium text-gray-900 dark:text-white">{{ supplier.totalSpend | currency:'USD':'symbol':'1.2-2' }}</span>
              </td>
            </ng-container>

            <!-- Actions Column -->
            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let supplier">
                <div class="flex space-x-2">
                  <button 
                    mat-icon-button 
                    size="small"
                    class="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                    (click)="viewSupplier(supplier)"
                    matTooltip="View Details"
                  >
                    <mat-icon>visibility</mat-icon>
                  </button>
                  
                  <button 
                    mat-icon-button 
                    size="small"
                    class="text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20"
                    (click)="editSupplier(supplier)"
                    matTooltip="Edit Supplier"
                  >
                    <mat-icon>edit</mat-icon>
                  </button>
                  
                  <button 
                    mat-icon-button 
                    size="small"
                    class="text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20"
                    (click)="viewOrders(supplier)"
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
                    <button mat-menu-item (click)="activateSupplier(supplier)">
                      <mat-icon>check_circle</mat-icon>
                      <span>Activate</span>
                    </button>
                    <button mat-menu-item (click)="suspendSupplier(supplier)">
                      <mat-icon>pause_circle</mat-icon>
                      <span>Suspend</span>
                    </button>
                    <button mat-menu-item (click)="viewPerformance(supplier)">
                      <mat-icon>analytics</mat-icon>
                      <span>Performance</span>
                    </button>
                    <button mat-menu-item (click)="deleteSupplier(supplier)">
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
            aria-label="Select page of suppliers">
          </mat-paginator>
        </div>

        <!-- Empty State -->
        <div *ngIf="filteredSuppliers().length === 0" class="text-center py-8">
          <mat-icon class="text-gray-400 text-6xl mb-4">business</mat-icon>
          <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-2">No Suppliers Found</h4>
          <p class="text-gray-500 dark:text-gray-400 mb-4">Try adjusting your filters or add a new supplier</p>
          <button 
            mat-raised-button 
            color="primary"
            (click)="createNewSupplier()"
          >
            <mat-icon>add</mat-icon>
            Add First Supplier
          </button>
        </div>
      </mat-card>

      <!-- Performance Summary -->
      <mat-card class="p-6">
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">Performance Summary</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="text-center">
            <div class="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-3">
              <mat-icon class="text-blue-600 dark:text-blue-400 text-2xl">trending_up</mat-icon>
            </div>
            <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-1">Top Performer</h4>
            <p class="text-sm text-gray-500 dark:text-gray-400">{{ getTopPerformer()?.companyName || 'N/A' }}</p>
            <p class="text-lg font-bold text-blue-600">{{ getTopPerformer()?.rating || 0 }}/5</p>
          </div>
          
          <div class="text-center">
            <div class="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-3">
              <mat-icon class="text-green-600 dark:text-green-400 text-2xl">shopping_cart</mat-icon>
            </div>
            <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-1">Most Orders</h4>
            <p class="text-sm text-gray-500 dark:text-gray-400">{{ getMostOrders()?.companyName || 'N/A' }}</p>
            <p class="text-lg font-bold text-green-600">{{ getMostOrders()?.totalOrders || 0 }} orders</p>
          </div>
          
          <div class="text-center">
            <div class="w-16 h-16 bg-purple-100 dark:bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <mat-icon class="text-purple-600 dark:text-purple-400 text-2xl">attach_money</mat-icon>
            </div>
            <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-1">Highest Spender</h4>
            <p class="text-sm text-gray-500 dark:text-gray-400">{{ getHighestSpender()?.companyName || 'N/A' }}</p>
            <p class="text-lg font-bold text-purple-600">{{ getHighestSpender()?.totalSpend | currency:'USD':'symbol':'1.2-2' }}</p>
          </div>
        </div>
      </mat-card>
    </div>
  `,
  styles: []
})
export class SuppliersListComponent implements OnInit {
  // Filter properties
  selectedStatus = signal<string>('');
  selectedCategory = signal<string>('');
  selectedRating = signal<string>('');

  // Sample suppliers data
  suppliers = signal<Supplier[]>([
    {
      id: '1',
      companyName: 'TechCorp Solutions',
      contactPerson: 'John Smith',
      email: 'john.smith@techcorp.com',
      phone: '+1 (555) 123-4567',
      category: 'electronics',
      status: 'active',
      rating: 4.8,
      totalOrders: 156,
      totalSpend: 125000.00,
      address: '123 Tech Street, Silicon Valley, CA',
      website: 'www.techcorp.com',
      contractStart: new Date('2023-01-15'),
      contractEnd: new Date('2025-01-15'),
      paymentTerms: 'Net 30',
      notes: 'Reliable supplier for electronic components'
    },
    {
      id: '2',
      companyName: 'OfficeMax Supplies',
      contactPerson: 'Sarah Johnson',
      email: 'sarah.j@officemax.com',
      phone: '+1 (555) 234-5678',
      category: 'office_supplies',
      status: 'active',
      rating: 4.5,
      totalOrders: 89,
      totalSpend: 45000.00,
      address: '456 Office Ave, Business District, NY',
      website: 'www.officemax.com',
      contractStart: new Date('2023-03-20'),
      contractEnd: new Date('2024-03-20'),
      paymentTerms: 'Net 45',
      notes: 'Quality office supplies with fast delivery'
    },
    {
      id: '3',
      companyName: 'Furniture World',
      contactPerson: 'Mike Davis',
      email: 'mike.davis@furnitureworld.com',
      phone: '+1 (555) 345-6789',
      category: 'furniture',
      status: 'pending',
      rating: 4.2,
      totalOrders: 23,
      totalSpend: 18000.00,
      address: '789 Furniture Lane, Design Center, TX',
      website: 'www.furnitureworld.com',
      contractStart: new Date('2024-01-10'),
      contractEnd: new Date('2026-01-10'),
      paymentTerms: 'Net 60',
      notes: 'Premium furniture supplier, pending approval'
    },
    {
      id: '4',
      companyName: 'Software Solutions Inc',
      contactPerson: 'Lisa Chen',
      email: 'lisa.chen@softwaresolutions.com',
      phone: '+1 (555) 456-7890',
      category: 'software',
      status: 'active',
      rating: 4.9,
      totalOrders: 67,
      totalSpend: 89000.00,
      address: '321 Software Blvd, Tech Park, WA',
      website: 'www.softwaresolutions.com',
      contractStart: new Date('2022-11-05'),
      contractEnd: new Date('2025-11-05'),
      paymentTerms: 'Net 30',
      notes: 'Leading software licensing and support'
    },
    {
      id: '5',
      companyName: 'ServicePro Consulting',
      contactPerson: 'David Wilson',
      email: 'david.wilson@servicepro.com',
      phone: '+1 (555) 567-8901',
      category: 'services',
      status: 'suspended',
      rating: 3.8,
      totalOrders: 34,
      totalSpend: 28000.00,
      address: '654 Service Road, Consulting Hub, IL',
      website: 'www.servicepro.com',
      contractStart: new Date('2023-06-12'),
      contractEnd: new Date('2024-06-12'),
      paymentTerms: 'Net 30',
      notes: 'IT consulting services, currently suspended'
    }
  ]);

  filteredSuppliers = signal<Supplier[]>([]);
  displayedColumns = ['companyName', 'contactInfo', 'category', 'status', 'rating', 'totalOrders', 'totalSpend', 'actions'];

  constructor(
    private router: Router,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = this.suppliers();

    // Filter by status
    if (this.selectedStatus()) {
      filtered = filtered.filter(supplier => supplier.status === this.selectedStatus());
    }

    // Filter by category
    if (this.selectedCategory()) {
      filtered = filtered.filter(supplier => supplier.category === this.selectedCategory());
    }

    // Filter by rating
    if (this.selectedRating()) {
      const minRating = parseInt(this.selectedRating());
      filtered = filtered.filter(supplier => supplier.rating >= minRating);
    }

    this.filteredSuppliers.set(filtered);
  }

  createNewSupplier(): void {
    this.router.navigate(['/suppliers/new']);
  }

  exportSuppliers(): void {
    console.log('Exporting suppliers...');
    this.toastService.info('Exporting suppliers...');
  }

  refreshSuppliers(): void {
    this.applyFilters();
    this.toastService.success('Suppliers refreshed successfully!');
  }

  viewSupplier(supplier: Supplier): void {
    console.log('Viewing supplier:', supplier.companyName);
    this.router.navigate(['/suppliers/view', supplier.id]);
  }

  editSupplier(supplier: Supplier): void {
    console.log('Editing supplier:', supplier.companyName);
    this.router.navigate(['/suppliers/edit', supplier.id]);
  }

  viewOrders(supplier: Supplier): void {
    console.log('Viewing orders for supplier:', supplier.companyName);
    this.router.navigate(['/suppliers/orders', supplier.id]);
  }

  activateSupplier(supplier: Supplier): void {
    console.log('Activating supplier:', supplier.companyName);
    // Update status logic would go here
    this.toastService.success(`Supplier ${supplier.companyName} activated successfully!`);
  }

  suspendSupplier(supplier: Supplier): void {
    console.log('Suspending supplier:', supplier.companyName);
    // Update status logic would go here
    this.toastService.success(`Supplier ${supplier.companyName} suspended successfully!`);
  }

  viewPerformance(supplier: Supplier): void {
    console.log('Viewing performance for supplier:', supplier.companyName);
    this.router.navigate(['/suppliers/performance', supplier.id]);
  }

  deleteSupplier(supplier: Supplier): void {
    console.log('Deleting supplier:', supplier.companyName);
    // Delete logic would go here
    this.toastService.success(`Supplier ${supplier.companyName} deleted successfully!`);
  }

  // Helper methods for UI styling
  getSupplierIcon(category: string): string {
    const icons: { [key: string]: string } = {
      electronics: 'devices',
      office_supplies: 'description',
      furniture: 'chair',
      software: 'computer',
      services: 'support_agent'
    };
    return icons[category] || 'business';
  }

  getCategoryBadgeColor(category: string): string {
    const colors: { [key: string]: string } = {
      electronics: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
      office_supplies: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
      furniture: 'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200',
      software: 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200',
      services: 'bg-teal-100 dark:bg-teal-900 text-teal-800 dark:text-teal-200'
    };
    return colors[category] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  }

  getStatusBadgeColor(status: string): string {
    const colors: { [key: string]: string } = {
      active: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
      inactive: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200',
      pending: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
      suspended: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
    };
    return colors[status] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  }

  // Stats calculation methods
  getTotalSuppliers(): number {
    return this.suppliers().length;
  }

  getActiveSuppliers(): number {
    return this.suppliers().filter(supplier => supplier.status === 'active').length;
  }

  getPendingSuppliers(): number {
    return this.suppliers().filter(supplier => supplier.status === 'pending').length;
  }

  getTotalSpend(): number {
    return this.suppliers().reduce((sum, supplier) => sum + supplier.totalSpend, 0);
  }

  // Performance analysis methods
  getTopPerformer(): Supplier | null {
    const suppliers = this.suppliers();
    if (suppliers.length === 0) return null;
    return suppliers.reduce((top, current) => 
      current.rating > top.rating ? current : top
    );
  }

  getMostOrders(): Supplier | null {
    const suppliers = this.suppliers();
    if (suppliers.length === 0) return null;
    return suppliers.reduce((most, current) => 
      current.totalOrders > most.totalOrders ? current : most
    );
  }

  getHighestSpender(): Supplier | null {
    const suppliers = this.suppliers();
    if (suppliers.length === 0) return null;
    return suppliers.reduce((highest, current) => 
      current.totalSpend > highest.totalSpend ? current : highest
    );
  }
}

// Supplier interface
interface Supplier {
  id: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  category: string;
  status: string;
  rating: number;
  totalOrders: number;
  totalSpend: number;
  address: string;
  website: string;
  contractStart: Date;
  contractEnd: Date;
  paymentTerms: string;
  notes: string;
}
