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
  selector: 'app-warehouses-list',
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
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Warehouse Management</h1>
          <p class="text-gray-600 dark:text-gray-400">Manage warehouse locations, track inventory, and monitor storage capacity</p>
        </div>
        
        <div class="flex space-x-3">
          <button 
            mat-raised-button 
            color="primary" 
            class="flex items-center space-x-2"
            (click)="createNewWarehouse()"
          >
            <mat-icon>add</mat-icon>
            <span>Add Warehouse</span>
          </button>
          
          <button 
            mat-stroked-button 
            class="flex items-center space-x-2"
            (click)="exportWarehouses()"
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
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Warehouses</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ getTotalWarehouses() }}</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-blue-600 dark:text-blue-400">warehouse</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Active Warehouses</p>
              <p class="text-2xl font-bold text-green-600">{{ getActiveWarehouses() }}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-green-600 dark:text-green-400">check_circle</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Capacity</p>
              <p class="text-2xl font-bold text-yellow-600">{{ getTotalCapacity() | number:'1.0-0' }} sq ft</p>
            </div>
            <div class="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-yellow-600 dark:text-yellow-400">straighten</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Utilization Rate</p>
              <p class="text-2xl font-bold text-purple-600">{{ getAverageUtilization() | number:'1.1-1' }}%</p>
            </div>
            <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-purple-600 dark:text-purple-400">pie_chart</mat-icon>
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
              <mat-option value="maintenance">Maintenance</mat-option>
              <mat-option value="construction">Under Construction</mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field class="w-full">
            <mat-label>Type</mat-label>
            <mat-select [(ngModel)]="selectedType" (selectionChange)="applyFilters()">
              <mat-option value="">All Types</mat-option>
              <mat-option value="distribution">Distribution Center</mat-option>
              <mat-option value="storage">Storage Facility</mat-option>
              <mat-option value="cold_storage">Cold Storage</mat-option>
              <mat-option value="hazmat">Hazmat Storage</mat-option>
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

      <!-- Warehouses Table -->
      <mat-card class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Warehouses List</h3>
          <div class="flex space-x-2">
            <button 
              mat-stroked-button 
              size="small"
              (click)="refreshWarehouses()"
            >
              <mat-icon>refresh</mat-icon>
              Refresh
            </button>
          </div>
        </div>
        
        <div class="overflow-x-auto">
          <table mat-table [dataSource]="filteredWarehouses()" matSort class="w-full">
            <!-- Warehouse Info Column -->
            <ng-container matColumnDef="warehouseInfo">
              <th mat-header-cell *matHeaderCellDef>Warehouse Info</th>
              <td mat-cell *matCellDef="let warehouse">
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <mat-icon class="text-blue-600 dark:text-blue-400 text-sm">{{ getWarehouseIcon(warehouse.type) }}</mat-icon>
                  </div>
                  <div>
                    <p class="font-medium text-gray-900 dark:text-white">{{ warehouse.name }}</p>
                    <p class="text-sm text-gray-500 dark:text-gray-400">{{ warehouse.code }}</p>
                  </div>
                </div>
              </td>
            </ng-container>

            <!-- Location Column -->
            <ng-container matColumnDef="location">
              <th mat-header-cell *matHeaderCellDef>Location</th>
              <td mat-cell *matCellDef="let warehouse">
                <div class="space-y-1">
                  <p class="text-sm text-gray-900 dark:text-white">{{ warehouse.city }}, {{ warehouse.state }}</p>
                  <p class="text-sm text-gray-500 dark:text-gray-400">{{ warehouse.country }}</p>
                </div>
              </td>
            </ng-container>

            <!-- Type Column -->
            <ng-container matColumnDef="type">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Type</th>
              <td mat-cell *matCellDef="let warehouse">
                <span class="px-2 py-1 text-xs rounded-full" [ngClass]="getTypeBadgeColor(warehouse.type)">
                  {{ warehouse.type }}
                </span>
              </td>
            </ng-container>

            <!-- Status Column -->
            <ng-container matColumnDef="status">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Status</th>
              <td mat-cell *matCellDef="let warehouse">
                <span class="px-2 py-1 text-xs rounded-full" [ngClass]="getStatusBadgeColor(warehouse.status)">
                  {{ warehouse.status }}
                </span>
              </td>
            </ng-container>

            <!-- Capacity Column -->
            <ng-container matColumnDef="capacity">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Capacity</th>
              <td mat-cell *matCellDef="let warehouse">
                <div class="space-y-1">
                  <p class="text-sm font-medium text-gray-900 dark:text-white">{{ warehouse.capacity | number:'1.0-0' }} sq ft</p>
                  <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div class="bg-blue-600 h-2 rounded-full" [style.width.%]="warehouse.utilization"></div>
                  </div>
                  <p class="text-xs text-gray-500 dark:text-gray-400">{{ warehouse.utilization }}% utilized</p>
                </div>
              </td>
            </ng-container>

            <!-- Inventory Column -->
            <ng-container matColumnDef="inventory">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Inventory</th>
              <td mat-cell *matCellDef="let warehouse">
                <div class="space-y-1">
                  <p class="text-sm font-medium text-gray-900 dark:text-white">{{ warehouse.totalItems }} items</p>
                  <p class="text-xs text-gray-500 dark:text-gray-400">{{ warehouse.categories }} categories</p>
                </div>
              </td>
            </ng-container>

            <!-- Manager Column -->
            <ng-container matColumnDef="manager">
              <th mat-header-cell *matHeaderCellDef>Manager</th>
              <td mat-cell *matCellDef="let warehouse">
                <div class="space-y-1">
                  <p class="text-sm text-gray-900 dark:text-white">{{ warehouse.manager }}</p>
                  <p class="text-xs text-gray-500 dark:text-gray-400">{{ warehouse.phone }}</p>
                </div>
              </td>
            </ng-container>

            <!-- Actions Column -->
            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let warehouse">
                <div class="flex space-x-2">
                  <button 
                    mat-icon-button 
                    size="small"
                    class="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                    (click)="viewWarehouse(warehouse)"
                    matTooltip="View Details"
                  >
                    <mat-icon>visibility</mat-icon>
                  </button>
                  
                  <button 
                    mat-icon-button 
                    size="small"
                    class="text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20"
                    (click)="editWarehouse(warehouse)"
                    matTooltip="Edit Warehouse"
                  >
                    <mat-icon>edit</mat-icon>
                  </button>
                  
                  <button 
                    mat-icon-button 
                    size="small"
                    class="text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20"
                    (click)="viewInventory(warehouse)"
                    matTooltip="View Inventory"
                  >
                    <mat-icon>inventory</mat-icon>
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
                    <button mat-menu-item (click)="activateWarehouse(warehouse)">
                      <mat-icon>check_circle</mat-icon>
                      <span>Activate</span>
                    </button>
                    <button mat-menu-item (click)="deactivateWarehouse(warehouse)">
                      <mat-icon>pause_circle</mat-icon>
                      <span>Deactivate</span>
                    </button>
                    <button mat-menu-item (click)="viewAnalytics(warehouse)">
                      <mat-icon>analytics</mat-icon>
                      <span>Analytics</span>
                    </button>
                    <button mat-menu-item (click)="scheduleMaintenance(warehouse)">
                      <mat-icon>build</mat-icon>
                      <span>Schedule Maintenance</span>
                    </button>
                    <button mat-menu-item (click)="deleteWarehouse(warehouse)">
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
            aria-label="Select page of warehouses">
          </mat-paginator>
        </div>

        <!-- Empty State -->
        <div *ngIf="filteredWarehouses().length === 0" class="text-center py-8">
          <mat-icon class="text-gray-400 text-6xl mb-4">warehouse</mat-icon>
          <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-2">No Warehouses Found</h4>
          <p class="text-gray-500 dark:text-gray-400 mb-4">Try adjusting your filters or add a new warehouse</p>
          <button 
            mat-raised-button 
            color="primary"
            (click)="createNewWarehouse()"
          >
            <mat-icon>add</mat-icon>
            Add First Warehouse
          </button>
        </div>
      </mat-card>

      <!-- Warehouse Analytics -->
      <mat-card class="p-6">
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">Warehouse Analytics</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="text-center">
            <div class="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-3">
              <mat-icon class="text-blue-600 dark:text-blue-400 text-2xl">trending_up</mat-icon>
            </div>
            <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-1">Largest Warehouse</h4>
            <p class="text-sm text-gray-500 dark:text-gray-400">{{ getLargestWarehouse()?.name || 'N/A' }}</p>
            <p class="text-lg font-bold text-blue-600">{{ getLargestWarehouse()?.capacity | number:'1.0-0' }} sq ft</p>
          </div>
          
          <div class="text-center">
            <div class="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-3">
              <mat-icon class="text-green-600 dark:text-green-400 text-2xl">inventory</mat-icon>
            </div>
            <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-1">Most Inventory</h4>
            <p class="text-sm text-gray-500 dark:text-gray-400">{{ getMostInventory()?.name || 'N/A' }}</p>
            <p class="text-lg font-bold text-green-600">{{ getMostInventory()?.totalItems || 0 }} items</p>
          </div>
          
          <div class="text-center">
            <div class="w-16 h-16 bg-purple-100 dark:bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <mat-icon class="text-purple-600 dark:text-purple-400 text-2xl">pie_chart</mat-icon>
            </div>
            <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-1">Highest Utilization</h4>
            <p class="text-sm text-gray-500 dark:text-gray-400">{{ getHighestUtilization()?.name || 'N/A' }}</p>
            <p class="text-lg font-bold text-purple-600">{{ getHighestUtilization()?.utilization || 0 }}%</p>
          </div>
        </div>
      </mat-card>
    </div>
  `,
  styles: []
})
export class WarehousesListComponent implements OnInit {
  // Filter properties
  selectedStatus = signal<string>('');
  selectedType = signal<string>('');
  selectedLocation = signal<string>('');

  // Sample warehouses data
  warehouses = signal<Warehouse[]>([
    {
      id: '1',
      name: 'Main Distribution Center',
      code: 'WH-MDC-001',
      type: 'distribution',
      status: 'active',
      city: 'Los Angeles',
      state: 'CA',
      country: 'USA',
      location: 'north_america',
      capacity: 150000,
      utilization: 78,
      totalItems: 45000,
      categories: 125,
      manager: 'John Smith',
      phone: '+1 (555) 123-4567',
      address: '123 Warehouse Blvd, Industrial District, Los Angeles, CA 90210',
      notes: 'Primary distribution center for West Coast operations'
    },
    {
      id: '2',
      name: 'East Coast Storage Facility',
      code: 'WH-ECSF-002',
      type: 'storage',
      status: 'active',
      city: 'New York',
      state: 'NY',
      country: 'USA',
      location: 'north_america',
      capacity: 120000,
      utilization: 65,
      totalItems: 32000,
      categories: 98,
      manager: 'Sarah Johnson',
      phone: '+1 (555) 234-5678',
      address: '456 Storage Lane, Business Park, New York, NY 10001',
      notes: 'High-capacity storage for East Coast inventory'
    },
    {
      id: '3',
      name: 'Cold Storage Facility',
      code: 'WH-CSF-003',
      type: 'cold_storage',
      status: 'active',
      city: 'Chicago',
      state: 'IL',
      country: 'USA',
      location: 'north_america',
      capacity: 80000,
      utilization: 92,
      totalItems: 18000,
      categories: 45,
      manager: 'Mike Davis',
      phone: '+1 (555) 345-6789',
      address: '789 Cold Street, Industrial Zone, Chicago, IL 60601',
      notes: 'Specialized cold storage for perishable goods'
    },
    {
      id: '4',
      name: 'European Hub',
      code: 'WH-EUH-004',
      type: 'distribution',
      status: 'active',
      city: 'London',
      state: 'England',
      country: 'UK',
      location: 'europe',
      capacity: 95000,
      utilization: 71,
      totalItems: 28000,
      categories: 87,
      manager: 'Lisa Chen',
      phone: '+44 20 1234 5678',
      address: '321 European Way, Business District, London, UK SW1A 1AA',
      notes: 'European distribution hub for international operations'
    },
    {
      id: '5',
      name: 'Asia Pacific Storage',
      code: 'WH-APS-005',
      type: 'storage',
      status: 'maintenance',
      city: 'Singapore',
      state: 'Singapore',
      country: 'Singapore',
      location: 'asia',
      capacity: 110000,
      utilization: 45,
      totalItems: 15000,
      categories: 67,
      manager: 'David Wilson',
      phone: '+65 6123 4567',
      address: '654 Asia Pacific Road, Industrial Park, Singapore 018956',
      notes: 'Currently under maintenance, reduced operations'
    },
    {
      id: '6',
      name: 'Hazmat Storage Facility',
      code: 'WH-HSF-006',
      type: 'hazmat',
      status: 'active',
      city: 'Houston',
      state: 'TX',
      country: 'USA',
      location: 'north_america',
      capacity: 60000,
      utilization: 88,
      totalItems: 8500,
      categories: 23,
      manager: 'Emma Thompson',
      phone: '+1 (555) 678-9012',
      address: '987 Hazmat Avenue, Safety Zone, Houston, TX 77001',
      notes: 'Specialized facility for hazardous materials storage'
    }
  ]);

  filteredWarehouses = signal<Warehouse[]>([]);
  displayedColumns = ['warehouseInfo', 'location', 'type', 'status', 'capacity', 'inventory', 'manager', 'actions'];

  constructor(
    private router: Router,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = this.warehouses();

    // Filter by status
    if (this.selectedStatus()) {
      filtered = filtered.filter(warehouse => warehouse.status === this.selectedStatus());
    }

    // Filter by type
    if (this.selectedType()) {
      filtered = filtered.filter(warehouse => warehouse.type === this.selectedType());
    }

    // Filter by location
    if (this.selectedLocation()) {
      filtered = filtered.filter(warehouse => warehouse.location === this.selectedLocation());
    }

    this.filteredWarehouses.set(filtered);
  }

  createNewWarehouse(): void {
    this.router.navigate(['/warehouses/new']);
  }

  exportWarehouses(): void {
    console.log('Exporting warehouses...');
    this.toastService.info('Exporting warehouses...');
  }

  refreshWarehouses(): void {
    this.applyFilters();
    this.toastService.success('Warehouses refreshed successfully!');
  }

  viewWarehouse(warehouse: Warehouse): void {
    console.log('Viewing warehouse:', warehouse.name);
    this.router.navigate(['/warehouses/view', warehouse.id]);
  }

  editWarehouse(warehouse: Warehouse): void {
    console.log('Editing warehouse:', warehouse.name);
    this.router.navigate(['/warehouses/edit', warehouse.id]);
  }

  viewInventory(warehouse: Warehouse): void {
    console.log('Viewing inventory for warehouse:', warehouse.name);
    this.router.navigate(['/warehouses/inventory', warehouse.id]);
  }

  activateWarehouse(warehouse: Warehouse): void {
    console.log('Activating warehouse:', warehouse.name);
    // Update status logic would go here
    this.toastService.success(`Warehouse ${warehouse.name} activated successfully!`);
  }

  deactivateWarehouse(warehouse: Warehouse): void {
    console.log('Deactivating warehouse:', warehouse.name);
    // Update status logic would go here
    this.toastService.success(`Warehouse ${warehouse.name} deactivated successfully!`);
  }

  viewAnalytics(warehouse: Warehouse): void {
    console.log('Viewing analytics for warehouse:', warehouse.name);
    this.router.navigate(['/warehouses/analytics', warehouse.id]);
  }

  scheduleMaintenance(warehouse: Warehouse): void {
    console.log('Scheduling maintenance for warehouse:', warehouse.name);
    // Maintenance scheduling logic would go here
    this.toastService.success(`Maintenance scheduled for ${warehouse.name}`);
  }

  deleteWarehouse(warehouse: Warehouse): void {
    console.log('Deleting warehouse:', warehouse.name);
    // Delete logic would go here
    this.toastService.success(`Warehouse ${warehouse.name} deleted successfully!`);
  }

  // Helper methods for UI styling
  getWarehouseIcon(type: string): string {
    const icons: { [key: string]: string } = {
      distribution: 'local_shipping',
      storage: 'warehouse',
      cold_storage: 'ac_unit',
      hazmat: 'warning'
    };
    return icons[type] || 'warehouse';
  }

  getTypeBadgeColor(type: string): string {
    const colors: { [key: string]: string } = {
      distribution: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
      storage: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
      cold_storage: 'bg-cyan-100 dark:bg-cyan-900 text-cyan-800 dark:text-cyan-200',
      hazmat: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
    };
    return colors[type] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  }

  getStatusBadgeColor(status: string): string {
    const colors: { [key: string]: string } = {
      active: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
      inactive: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200',
      maintenance: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
      construction: 'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200'
    };
    return colors[status] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  }

  // Stats calculation methods
  getTotalWarehouses(): number {
    return this.warehouses().length;
  }

  getActiveWarehouses(): number {
    return this.warehouses().filter(warehouse => warehouse.status === 'active').length;
  }

  getTotalCapacity(): number {
    return this.warehouses().reduce((sum, warehouse) => sum + warehouse.capacity, 0);
  }

  getAverageUtilization(): number {
    const warehouses = this.warehouses();
    if (warehouses.length === 0) return 0;
    const totalUtilization = warehouses.reduce((sum, warehouse) => sum + warehouse.utilization, 0);
    return totalUtilization / warehouses.length;
  }

  // Performance analysis methods
  getLargestWarehouse(): Warehouse | null {
    const warehouses = this.warehouses();
    if (warehouses.length === 0) return null;
    return warehouses.reduce((largest, current) => 
      current.capacity > largest.capacity ? current : largest
    );
  }

  getMostInventory(): Warehouse | null {
    const warehouses = this.warehouses();
    if (warehouses.length === 0) return null;
    return warehouses.reduce((most, current) => 
      current.totalItems > most.totalItems ? current : most
    );
  }

  getHighestUtilization(): Warehouse | null {
    const warehouses = this.warehouses();
    if (warehouses.length === 0) return null;
    return warehouses.reduce((highest, current) => 
      current.utilization > highest.utilization ? current : highest
    );
  }
}

// Warehouse interface
interface Warehouse {
  id: string;
  name: string;
  code: string;
  type: string;
  status: string;
  city: string;
  state: string;
  country: string;
  location: string;
  capacity: number;
  utilization: number;
  totalItems: number;
  categories: number;
  manager: string;
  phone: string;
  address: string;
  notes: string;
}
