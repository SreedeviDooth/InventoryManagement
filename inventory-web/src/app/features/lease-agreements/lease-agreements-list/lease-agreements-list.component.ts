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
  selector: 'app-lease-agreements-list',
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
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Lease Agreement Management</h1>
          <p class="text-gray-600 dark:text-gray-400">Manage equipment, property, and vehicle lease agreements</p>
        </div>
        
        <div class="flex space-x-3">
          <button 
            mat-raised-button 
            color="primary" 
            class="flex items-center space-x-2"
            (click)="createNewLease()"
          >
            <mat-icon>add</mat-icon>
            <span>New Lease</span>
          </button>
          
          <button 
            mat-stroked-button 
            class="flex items-center space-x-2"
            (click)="exportLeaseData()"
          >
            <mat-icon>download</mat-icon>
            <span>Export</span>
          </button>
        </div>
      </div>

      <!-- Lease Overview Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Leases</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ getTotalLeases() }}</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-blue-600 dark:text-blue-400">description</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Active Leases</p>
              <p class="text-2xl font-bold text-green-600">{{ getActiveLeases() }}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-green-600 dark:text-green-400">check_circle</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Expiring Soon</p>
              <p class="text-2xl font-bold text-yellow-600">{{ getExpiringSoon() }}</p>
            </div>
            <div class="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-yellow-600 dark:text-yellow-400">warning</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Monthly Payment</p>
              <p class="text-2xl font-bold text-purple-600">{{ getTotalMonthlyPayment() | currency:'USD':'symbol':'1.2-2' }}</p>
            </div>
            <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-purple-600 dark:text-purple-400">attach_money</mat-icon>
            </div>
          </div>
        </div>
      </div>

      <!-- Lease Status Overview -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Lease Types</h3>
          <div class="space-y-3">
            <div class="flex justify-between items-center">
              <span class="text-sm text-gray-600 dark:text-gray-400">Equipment</span>
              <span class="font-medium text-blue-600">{{ getLeaseTypeCount('equipment') }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-sm text-gray-600 dark:text-gray-400">Property</span>
              <span class="font-medium text-green-600">{{ getLeaseTypeCount('property') }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-sm text-gray-600 dark:text-gray-400">Vehicles</span>
              <span class="font-medium text-purple-600">{{ getLeaseTypeCount('vehicles') }}</span>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Payment Status</h3>
          <div class="space-y-3">
            <div class="flex justify-between items-center">
              <span class="text-sm text-gray-600 dark:text-gray-400">Current</span>
              <span class="font-medium text-green-600">{{ getPaymentStatusCount('current') }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-sm text-gray-600 dark:text-gray-400">Overdue</span>
              <span class="font-medium text-red-600">{{ getPaymentStatusCount('overdue') }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-sm text-gray-600 dark:text-gray-400">Pending</span>
              <span class="font-medium text-yellow-600">{{ getPaymentStatusCount('pending') }}</span>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Total Value</h3>
          <div class="text-center">
            <p class="text-3xl font-bold text-indigo-600">{{ getTotalLeaseValue() | currency:'USD':'symbol':'1.2-2' }}</p>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">All Active Leases</p>
          </div>
        </div>
      </div>

      <!-- Filters -->
      <mat-card class="p-6">
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">Filters</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <mat-form-field class="w-full">
            <mat-label>Lease Type</mat-label>
            <mat-select [(ngModel)]="selectedLeaseType" (selectionChange)="applyFilters()">
              <mat-option value="">All Types</mat-option>
              <mat-option value="equipment">Equipment</mat-option>
              <mat-option value="property">Property</mat-option>
              <mat-option value="vehicles">Vehicles</mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field class="w-full">
            <mat-label>Status</mat-label>
            <mat-select [(ngModel)]="selectedStatus" (selectionChange)="applyFilters()">
              <mat-option value="">All Status</mat-option>
              <mat-option value="active">Active</mat-option>
              <mat-option value="expired">Expired</mat-option>
              <mat-option value="pending">Pending</mat-option>
              <mat-option value="terminated">Terminated</mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field class="w-full">
            <mat-label>Payment Status</mat-label>
            <mat-select [(ngModel)]="selectedPaymentStatus" (selectionChange)="applyFilters()">
              <mat-option value="">All Payment Status</mat-option>
              <mat-option value="current">Current</mat-option>
              <mat-option value="overdue">Overdue</mat-option>
              <mat-option value="pending">Pending</mat-option>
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

      <!-- Lease Agreements Table -->
      <mat-card class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Lease Agreements</h3>
          <div class="flex space-x-2">
            <button 
              mat-stroked-button 
              size="small"
              (click)="refreshLeases()"
            >
              <mat-icon>refresh</mat-icon>
              Refresh
            </button>
          </div>
        </div>
        
        <div class="overflow-x-auto">
          <table mat-table [dataSource]="filteredLeases()" matSort class="w-full">
            <!-- Lease Info Column -->
            <ng-container matColumnDef="leaseInfo">
              <th mat-header-cell *matHeaderCellDef>Lease Information</th>
              <td mat-cell *matCellDef="let lease">
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 rounded-lg flex items-center justify-center" [ngClass]="getLeaseTypeColor(lease.type)">
                    <mat-icon class="text-white text-sm">{{ getLeaseTypeIcon(lease.type) }}</mat-icon>
                  </div>
                  <div>
                    <p class="font-medium text-gray-900 dark:text-white">{{ lease.title }}</p>
                    <p class="text-sm text-gray-500 dark:text-gray-400">{{ lease.leaseNumber }}</p>
                  </div>
                </div>
              </td>
            </ng-container>

            <!-- Lessor Column -->
            <ng-container matColumnDef="lessor">
              <th mat-header-cell *matHeaderCellDef>Lessor</th>
              <td mat-cell *matCellDef="let lease">
                <div class="space-y-1">
                  <p class="text-sm text-gray-900 dark:text-white">{{ lease.lessorName }}</p>
                  <p class="text-xs text-gray-500 dark:text-gray-400">{{ lease.lessorContact }}</p>
                </div>
              </td>
            </ng-container>

            <!-- Type Column -->
            <ng-container matColumnDef="type">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Type</th>
              <td mat-cell *matCellDef="let lease">
                <span class="px-2 py-1 text-xs rounded-full" [ngClass]="getLeaseTypeBadgeColor(lease.type)">
                  {{ lease.type }}
                </span>
              </td>
            </ng-container>

            <!-- Status Column -->
            <ng-container matColumnDef="status">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Status</th>
              <td mat-cell *matCellDef="let lease">
                <span class="px-2 py-1 text-xs rounded-full" [ngClass]="getStatusBadgeColor(lease.status)">
                  {{ lease.status }}
                </span>
              </td>
            </ng-container>

            <!-- Payment Status Column -->
            <ng-container matColumnDef="paymentStatus">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Payment</th>
              <td mat-cell *matCellDef="let lease">
                <span class="px-2 py-1 text-xs rounded-full" [ngClass]="getPaymentStatusBadgeColor(lease.paymentStatus)">
                  {{ lease.paymentStatus }}
                </span>
              </td>
            </ng-container>

            <!-- Monthly Payment Column -->
            <ng-container matColumnDef="monthlyPayment">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Monthly Payment</th>
              <td mat-cell *matCellDef="let lease">
                <span class="font-medium text-gray-900 dark:text-white">{{ lease.monthlyPayment | currency:'USD':'symbol':'1.2-2' }}</span>
              </td>
            </ng-container>

            <!-- Term Column -->
            <ng-container matColumnDef="term">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Term</th>
              <td mat-cell *matCellDef="let lease">
                <div class="space-y-1">
                  <p class="text-sm text-gray-900 dark:text-white">{{ lease.startDate | date:'shortDate' }} - {{ lease.endDate | date:'shortDate' }}</p>
                  <p class="text-xs text-gray-500 dark:text-gray-400">{{ getRemainingDays(lease.endDate) }} days left</p>
                </div>
              </td>
            </ng-container>

            <!-- Actions Column -->
            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let lease">
                <div class="flex space-x-2">
                  <button 
                    mat-icon-button 
                    size="small"
                    class="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                    (click)="viewLease(lease)"
                    matTooltip="View Details"
                  >
                    <mat-icon>visibility</mat-icon>
                  </button>
                  
                  <button 
                    mat-icon-button 
                    size="small"
                    class="text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20"
                    (click)="editLease(lease)"
                    matTooltip="Edit Lease"
                  >
                    <mat-icon>edit</mat-icon>
                  </button>
                  
                  <button 
                    mat-icon-button 
                    size="small"
                    class="text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20"
                    (click)="viewPayments(lease)"
                    matTooltip="View Payments"
                  >
                    <mat-icon>payment</mat-icon>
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
                    <button mat-menu-item (click)="renewLease(lease)">
                      <mat-icon>refresh</mat-icon>
                      <span>Renew Lease</span>
                    </button>
                    <button mat-menu-item (click)="terminateLease(lease)">
                      <mat-icon>cancel</mat-icon>
                      <span>Terminate</span>
                    </button>
                    <button mat-menu-item (click)="generateInvoice(lease)">
                      <mat-icon>receipt</mat-icon>
                      <span>Generate Invoice</span>
                    </button>
                    <button mat-menu-item (click)="deleteLease(lease)">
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
            aria-label="Select page of leases">
          </mat-paginator>
        </div>

        <!-- Empty State -->
        <div *ngIf="filteredLeases().length === 0" class="text-center py-8">
          <mat-icon class="text-gray-400 text-6xl mb-4">description</mat-icon>
          <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-2">No Lease Agreements Found</h4>
          <p class="text-gray-500 dark:text-gray-400 mb-4">Try adjusting your filters or add a new lease agreement</p>
          <button 
            mat-raised-button 
            color="primary"
            (click)="createNewLease()"
          >
            <mat-icon>add</mat-icon>
            Add First Lease
          </button>
        </div>
      </mat-card>

      <!-- Upcoming Renewals -->
      <mat-card class="p-6">
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">Upcoming Renewals</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="text-center">
            <div class="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-3">
              <mat-icon class="text-blue-600 dark:text-blue-400 text-2xl">schedule</mat-icon>
            </div>
            <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-1">Next 30 Days</h4>
            <p class="text-sm text-gray-500 dark:text-gray-400">{{ getUpcomingRenewals(30) }} leases</p>
            <p class="text-lg font-bold text-blue-600">{{ getUpcomingRenewalsValue(30) | currency:'USD':'symbol':'1.2-2' }}</p>
          </div>
          
          <div class="text-center">
            <div class="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-3">
              <mat-icon class="text-yellow-600 dark:text-yellow-400 text-2xl">warning</mat-icon>
            </div>
            <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-1">Next 60 Days</h4>
            <p class="text-sm text-gray-500 dark:text-gray-400">{{ getUpcomingRenewals(60) }} leases</p>
            <p class="text-lg font-bold text-yellow-600">{{ getUpcomingRenewalsValue(60) | currency:'USD':'symbol':'1.2-2' }}</p>
          </div>
          
          <div class="text-center">
            <div class="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-3">
              <mat-icon class="text-green-600 dark:text-green-400 text-2xl">trending_up</mat-icon>
            </div>
            <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-1">Next 90 Days</h4>
            <p class="text-sm text-gray-500 dark:text-gray-400">{{ getUpcomingRenewals(90) }} leases</p>
            <p class="text-lg font-bold text-green-600">{{ getUpcomingRenewalsValue(90) | currency:'USD':'symbol':'1.2-2' }}</p>
          </div>
        </div>
      </mat-card>
    </div>
  `,
  styles: []
})
export class LeaseAgreementsListComponent implements OnInit {
  // Filter properties
  selectedLeaseType = signal<string>('');
  selectedStatus = signal<string>('');
  selectedPaymentStatus = signal<string>('');

  // Sample lease agreements data
  leases = signal<LeaseAgreement[]>([
    {
      id: '1',
      title: 'Office Equipment Lease',
      leaseNumber: 'LE-2024-001',
      type: 'equipment',
      status: 'active',
      paymentStatus: 'current',
      lessorName: 'TechLease Solutions',
      lessorContact: '+1 (555) 123-4567',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2026-01-01'),
      monthlyPayment: 2500.00,
      totalValue: 60000.00,
      description: 'Office equipment including computers, printers, and furniture',
      notes: 'Standard 2-year lease with option to purchase'
    },
    {
      id: '2',
      title: 'Warehouse Property Lease',
      leaseNumber: 'LE-2024-002',
      type: 'property',
      status: 'active',
      paymentStatus: 'current',
      lessorName: 'Property Management Inc',
      lessorContact: '+1 (555) 234-5678',
      startDate: new Date('2023-06-01'),
      endDate: new Date('2025-05-31'),
      monthlyPayment: 8500.00,
      totalValue: 204000.00,
      description: '50,000 sq ft warehouse facility with office space',
      notes: 'Industrial property with loading docks and security'
    },
    {
      id: '3',
      title: 'Delivery Vehicle Fleet',
      leaseNumber: 'LE-2024-003',
      type: 'vehicles',
      status: 'active',
      paymentStatus: 'overdue',
      lessorName: 'AutoLease Pro',
      lessorContact: '+1 (555) 345-6789',
      startDate: new Date('2024-02-01'),
      endDate: new Date('2027-01-31'),
      monthlyPayment: 4200.00,
      totalValue: 151200.00,
      description: 'Fleet of 5 delivery vans with maintenance included',
      notes: 'Payment overdue by 15 days'
    },
    {
      id: '4',
      title: 'Manufacturing Equipment',
      leaseNumber: 'LE-2024-004',
      type: 'equipment',
      status: 'pending',
      paymentStatus: 'pending',
      lessorName: 'Industrial Leasing Co',
      lessorContact: '+1 (555) 456-7890',
      startDate: new Date('2024-03-15'),
      endDate: new Date('2029-03-14'),
      monthlyPayment: 12000.00,
      totalValue: 720000.00,
      description: 'Advanced manufacturing equipment and machinery',
      notes: 'Pending approval from management'
    },
    {
      id: '5',
      title: 'Retail Store Space',
      leaseNumber: 'LE-2024-005',
      type: 'property',
      status: 'active',
      paymentStatus: 'current',
      lessorName: 'Retail Properties Ltd',
      lessorContact: '+1 (555) 567-8901',
      startDate: new Date('2023-09-01'),
      endDate: new Date('2026-08-31'),
      monthlyPayment: 6800.00,
      totalValue: 244800.00,
      description: '2,500 sq ft retail space in shopping center',
      notes: 'Prime location with high foot traffic'
    },
    {
      id: '6',
      title: 'IT Infrastructure Lease',
      leaseNumber: 'LE-2024-006',
      type: 'equipment',
      status: 'expired',
      paymentStatus: 'current',
      lessorName: 'IT Leasing Solutions',
      lessorContact: '+1 (555) 678-9012',
      startDate: new Date('2022-01-01'),
      endDate: new Date('2024-01-01'),
      monthlyPayment: 3500.00,
      totalValue: 84000.00,
      description: 'Server infrastructure and networking equipment',
      notes: 'Lease expired, equipment returned'
    }
  ]);

  filteredLeases = signal<LeaseAgreement[]>([]);
  displayedColumns = ['leaseInfo', 'lessor', 'type', 'status', 'paymentStatus', 'monthlyPayment', 'term', 'actions'];

  constructor(
    private router: Router,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = this.leases();

    // Filter by lease type
    if (this.selectedLeaseType()) {
      filtered = filtered.filter(lease => lease.type === this.selectedLeaseType());
    }

    // Filter by status
    if (this.selectedStatus()) {
      filtered = filtered.filter(lease => lease.status === this.selectedStatus());
    }

    // Filter by payment status
    if (this.selectedPaymentStatus()) {
      filtered = filtered.filter(lease => lease.paymentStatus === this.selectedPaymentStatus());
    }

    this.filteredLeases.set(filtered);
  }

  createNewLease(): void {
    this.router.navigate(['/lease-agreements/new']);
  }

  exportLeaseData(): void {
    console.log('Exporting lease data...');
    this.toastService.info('Exporting lease data...');
  }

  refreshLeases(): void {
    this.applyFilters();
    this.toastService.success('Leases refreshed successfully!');
  }

  viewLease(lease: LeaseAgreement): void {
    console.log('Viewing lease:', lease.title);
    this.router.navigate(['/lease-agreements/view', lease.id]);
  }

  editLease(lease: LeaseAgreement): void {
    console.log('Editing lease:', lease.title);
    this.router.navigate(['/lease-agreements/edit', lease.id]);
  }

  viewPayments(lease: LeaseAgreement): void {
    console.log('Viewing payments for lease:', lease.title);
    this.router.navigate(['/lease-agreements/payments', lease.id]);
  }

  renewLease(lease: LeaseAgreement): void {
    console.log('Renewing lease:', lease.title);
    this.toastService.success(`Lease ${lease.title} renewal initiated!`);
  }

  terminateLease(lease: LeaseAgreement): void {
    console.log('Terminating lease:', lease.title);
    this.toastService.success(`Lease ${lease.title} termination initiated!`);
  }

  generateInvoice(lease: LeaseAgreement): void {
    console.log('Generating invoice for lease:', lease.title);
    this.toastService.success(`Invoice generated for ${lease.title}!`);
  }

  deleteLease(lease: LeaseAgreement): void {
    console.log('Deleting lease:', lease.title);
    this.toastService.success(`Lease ${lease.title} deleted successfully!`);
  }

  // Helper methods for UI styling
  getLeaseTypeColor(type: string): string {
    const colors: { [key: string]: string } = {
      equipment: 'bg-blue-500',
      property: 'bg-green-500',
      vehicles: 'bg-purple-500'
    };
    return colors[type] || 'bg-gray-500';
  }

  getLeaseTypeIcon(type: string): string {
    const icons: { [key: string]: string } = {
      equipment: 'build',
      property: 'home',
      vehicles: 'directions_car'
    };
    return icons[type] || 'description';
  }

  getLeaseTypeBadgeColor(type: string): string {
    const colors: { [key: string]: string } = {
      equipment: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
      property: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
      vehicles: 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200'
    };
    return colors[type] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  }

  getStatusBadgeColor(status: string): string {
    const colors: { [key: string]: string } = {
      active: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
      expired: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200',
      pending: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
      terminated: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
    };
    return colors[status] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  }

  getPaymentStatusBadgeColor(paymentStatus: string): string {
    const colors: { [key: string]: string } = {
      current: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
      overdue: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200',
      pending: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
    };
    return colors[paymentStatus] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  }

  // Calculation methods
  getTotalLeases(): number {
    return this.leases().length;
  }

  getActiveLeases(): number {
    return this.leases().filter(lease => lease.status === 'active').length;
  }

  getExpiringSoon(): number {
    const now = new Date();
    const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    return this.leases().filter(lease => 
      lease.status === 'active' && lease.endDate <= thirtyDaysFromNow
    ).length;
  }

  getTotalMonthlyPayment(): number {
    return this.leases()
      .filter(lease => lease.status === 'active')
      .reduce((sum, lease) => sum + lease.monthlyPayment, 0);
  }

  getLeaseTypeCount(type: string): number {
    return this.leases().filter(lease => lease.type === type).length;
  }

  getPaymentStatusCount(status: string): number {
    return this.leases().filter(lease => lease.paymentStatus === status).length;
  }

  getTotalLeaseValue(): number {
    return this.leases()
      .filter(lease => lease.status === 'active')
      .reduce((sum, lease) => sum + lease.totalValue, 0);
  }

  getRemainingDays(endDate: Date): number {
    const now = new Date();
    const timeDiff = endDate.getTime() - now.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
    return Math.max(0, daysDiff);
  }

  getUpcomingRenewals(days: number): number {
    const now = new Date();
    const targetDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
    return this.leases().filter(lease => 
      lease.status === 'active' && 
      lease.endDate <= targetDate && 
      lease.endDate > now
    ).length;
  }

  getUpcomingRenewalsValue(days: number): number {
    const now = new Date();
    const targetDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
    return this.leases()
      .filter(lease => 
        lease.status === 'active' && 
        lease.endDate <= targetDate && 
        lease.endDate > now
      )
      .reduce((sum, lease) => sum + lease.totalValue, 0);
  }
}

// Lease Agreement interface
interface LeaseAgreement {
  id: string;
  title: string;
  leaseNumber: string;
  type: string;
  status: string;
  paymentStatus: string;
  lessorName: string;
  lessorContact: string;
  startDate: Date;
  endDate: Date;
  monthlyPayment: number;
  totalValue: number;
  description: string;
  notes: string;
}
