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
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastService } from '@shared/services/toast.service';

@Component({
  selector: 'app-returns-list',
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
    FormsModule,
    ReactiveFormsModule
  ],
  template: `
    <div class="p-6 space-y-6">
      <!-- Header -->
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Returns Management</h1>
          <p class="text-gray-600 dark:text-gray-400">Process customer returns, manage refunds, and track return analytics</p>
        </div>
        
        <div class="flex space-x-3">
          <button 
            mat-raised-button 
            color="primary" 
            class="flex items-center space-x-2"
            (click)="createNewReturn()"
          >
            <mat-icon>add</mat-icon>
            <span>Create Return</span>
          </button>
          
          <button 
            mat-stroked-button 
            class="flex items-center space-x-2"
            (click)="exportReturns()"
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
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Returns</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ getTotalReturns() }}</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-blue-600 dark:text-blue-400">assignment_return</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Pending</p>
              <p class="text-2xl font-bold text-yellow-600">{{ getPendingReturns() }}</p>
            </div>
            <div class="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-yellow-600 dark:text-yellow-400">pending</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Processed</p>
              <p class="text-2xl font-bold text-green-600">{{ getProcessedReturns() }}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-green-600 dark:text-green-400">check_circle</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Value</p>
              <p class="text-2xl font-bold text-purple-600">{{ getTotalValue() | currency:'USD':'symbol':'1.2-2' }}</p>
            </div>
            <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-purple-600 dark:text-purple-400">attach_money</mat-icon>
            </div>
          </div>
        </div>
      </div>

      <!-- Returns List -->
      <mat-card class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Returns List</h3>
          <div class="flex space-x-2">
            <button 
              mat-stroked-button 
              size="small"
              (click)="refreshReturns()"
            >
              <mat-icon>refresh</mat-icon>
              Refresh
            </button>
          </div>
        </div>
        
        <div class="space-y-4">
          <div *ngFor="let ret of filteredReturns()" class="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div class="flex items-center justify-between">
              <div class="flex-1">
                <div class="flex items-center space-x-4">
                  <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <mat-icon class="text-blue-600 dark:text-blue-400">assignment_return</mat-icon>
                  </div>
                  <div>
                    <h4 class="text-lg font-medium text-gray-900 dark:text-white">Return #{{ ret.returnId }}</h4>
                    <p class="text-sm text-gray-500 dark:text-gray-400">{{ ret.customerName }} - {{ ret.returnDate | date:'short' }}</p>
                  </div>
                </div>
                
                <div class="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <span class="text-sm font-medium text-gray-600 dark:text-gray-400">Status:</span>
                    <span class="ml-2 px-2 py-1 text-xs rounded-full" [ngClass]="getStatusBadgeColor(ret.status)">
                      {{ ret.status }}
                    </span>
                  </div>
                  <div>
                    <span class="text-sm font-medium text-gray-600 dark:text-gray-400">Type:</span>
                    <span class="ml-2 px-2 py-1 text-xs rounded-full" [ngClass]="getReturnTypeBadgeColor(ret.returnType)">
                      {{ ret.returnType }}
                    </span>
                  </div>
                  <div>
                    <span class="text-sm font-medium text-gray-600 dark:text-gray-400">Amount:</span>
                    <span class="ml-2 font-medium text-gray-900 dark:text-white">{{ ret.totalAmount.toFixed(2) }}</span>
                  </div>
                </div>
              </div>
              
              <div class="flex space-x-2">
                <button 
                  mat-icon-button 
                  size="small"
                  class="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                  (click)="viewReturn(ret)"
                  matTooltip="View Details"
                >
                  <mat-icon>visibility</mat-icon>
                </button>
                
                <button 
                  mat-icon-button 
                  size="small"
                  class="text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20"
                  (click)="approveReturn(ret)"
                  [disabled]="ret.status !== 'pending'"
                  matTooltip="Approve Return"
                >
                  <mat-icon>check_circle</mat-icon>
                </button>
                
                <button 
                  mat-icon-button 
                  size="small"
                  class="text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                  (click)="rejectReturn(ret)"
                  [disabled]="ret.status !== 'pending'"
                  matTooltip="Reject Return"
                >
                  <mat-icon>cancel</mat-icon>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div *ngIf="filteredReturns().length === 0" class="text-center py-8">
          <mat-icon class="text-gray-400 text-6xl mb-4">assignment_return</mat-icon>
          <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-2">No Returns Found</h4>
          <p class="text-gray-500 dark:text-gray-400 mb-4">Try adjusting your filters or create a new return</p>
          <button 
            mat-raised-button 
            color="primary"
            (click)="createNewReturn()"
          >
            <mat-icon>add</mat-icon>
            Create First Return
          </button>
        </div>
      </mat-card>
    </div>
  `,
  styles: []
})
export class ReturnsListComponent implements OnInit {
  // Filter properties
  selectedStatus = signal<string>('');
  selectedReturnType = signal<string>('');
  selectedDateRange = signal<string>('month');

  // Sample returns data
  returns = signal<Return[]>([
    {
      id: '1',
      returnId: 'RET-2024-001',
      customerName: 'John Smith',
      customerEmail: 'john.smith@email.com',
      items: [
        { name: 'Laptop Charger', quantity: 1, price: 29.99 }
      ],
      returnType: 'defective',
      status: 'pending',
      returnDate: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      totalAmount: 29.99,
      reason: 'Product stopped working after 2 weeks'
    },
    {
      id: '2',
      returnId: 'RET-2024-002',
      customerName: 'Sarah Johnson',
      customerEmail: 'sarah.j@email.com',
      items: [
        { name: 'Wireless Mouse', quantity: 1, price: 19.99 },
        { name: 'Mouse Pad', quantity: 1, price: 9.99 }
      ],
      returnType: 'wrong_item',
      status: 'approved',
      returnDate: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      totalAmount: 29.98,
      reason: 'Received wrong color mouse'
    },
    {
      id: '3',
      returnId: 'RET-2024-003',
      customerName: 'Mike Davis',
      customerEmail: 'mike.davis@email.com',
      items: [
        { name: 'USB Cable', quantity: 2, price: 12.99 }
      ],
      returnType: 'damaged',
      status: 'processing',
      returnDate: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      totalAmount: 25.98,
      reason: 'Cables arrived damaged in shipping'
    }
  ]);

  filteredReturns = signal<Return[]>([]);

  constructor(
    private router: Router,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = this.returns();

    // Filter by status
    if (this.selectedStatus()) {
      filtered = filtered.filter(ret => ret.status === this.selectedStatus());
    }

    // Filter by return type
    if (this.selectedReturnType()) {
      filtered = filtered.filter(ret => ret.returnType === this.selectedReturnType());
    }

    // Filter by date range
    if (this.selectedDateRange()) {
      const now = new Date();
      let startDate: Date;
      
      switch (this.selectedDateRange()) {
        case 'today':
          startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
          break;
        case 'week':
          startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          break;
        case 'month':
          startDate = new Date(now.getFullYear(), now.getMonth(), 1);
          break;
        case 'quarter':
          startDate = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1);
          break;
        case 'year':
          startDate = new Date(now.getFullYear(), 0, 1);
          break;
        default:
          startDate = new Date(0);
      }
      
      filtered = filtered.filter(ret => ret.returnDate >= startDate);
    }

    this.filteredReturns.set(filtered);
  }

  createNewReturn(): void {
    this.router.navigate(['/returns/new']);
  }

  exportReturns(): void {
    console.log('Exporting returns...');
    this.toastService.info('Exporting returns...');
  }

  refreshReturns(): void {
    this.applyFilters();
    this.toastService.success('Returns refreshed successfully!');
  }

  viewReturn(ret: Return): void {
    console.log('Viewing return:', ret.returnId);
    this.router.navigate(['/returns/view', ret.id]);
  }

  approveReturn(ret: Return): void {
    console.log('Approving return:', ret.returnId);
    // Update status logic would go here
    this.toastService.success(`Return ${ret.returnId} approved successfully!`);
  }

  rejectReturn(ret: Return): void {
    console.log('Rejecting return:', ret.returnId);
    // Update status logic would go here
    this.toastService.success(`Return ${ret.returnId} rejected successfully!`);
  }

  // Helper methods for UI styling
  getStatusBadgeColor(status: string): string {
    const colors: { [key: string]: string } = {
      pending: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
      approved: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
      processing: 'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200',
      completed: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
      rejected: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
    };
    return colors[status] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  }

  getReturnTypeBadgeColor(type: string): string {
    const colors: { [key: string]: string } = {
      defective: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200',
      wrong_item: 'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200',
      size_issue: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
      customer_change: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
      damaged: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
    };
    return colors[type] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  }

  // Stats calculation methods
  getTotalReturns(): number {
    return this.returns().length;
  }

  getPendingReturns(): number {
    return this.returns().filter(ret => ret.status === 'pending').length;
  }

  getProcessedReturns(): number {
    return this.returns().filter(ret => ret.status === 'completed').length;
  }

  getTotalValue(): number {
    return this.returns().reduce((sum, ret) => sum + ret.totalAmount, 0);
  }
}

// Return interface
interface Return {
  id: string;
  returnId: string;
  customerName: string;
  customerEmail: string;
  items: ReturnItem[];
  returnType: string;
  status: string;
  returnDate: Date;
  totalAmount: number;
  reason: string;
}

interface ReturnItem {
  name: string;
  quantity: number;
  price: number;
}



