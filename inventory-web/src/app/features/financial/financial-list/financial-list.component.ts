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
  selector: 'app-financial-list',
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
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Financial Management</h1>
          <p class="text-gray-600 dark:text-gray-400">Track financial performance, manage accounts, and analyze business metrics</p>
        </div>
        
        <div class="flex space-x-3">
          <button 
            mat-raised-button 
            color="primary" 
            class="flex items-center space-x-2"
            (click)="createNewTransaction()"
          >
            <mat-icon>add</mat-icon>
            <span>New Transaction</span>
          </button>
          
          <button 
            mat-stroked-button 
            class="flex items-center space-x-2"
            (click)="exportFinancialData()"
          >
            <mat-icon>download</mat-icon>
            <span>Export</span>
          </button>
        </div>
      </div>

      <!-- Financial Overview Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Revenue</p>
              <p class="text-2xl font-bold text-green-600">{{ getTotalRevenue() | currency:'USD':'symbol':'1.2-2' }}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-green-600 dark:text-green-400">trending_up</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Expenses</p>
              <p class="text-2xl font-bold text-red-600">{{ getTotalExpenses() | currency:'USD':'symbol':'1.2-2' }}</p>
            </div>
            <div class="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-red-600 dark:text-red-400">trending_down</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Net Profit</p>
              <p class="text-2xl font-bold" [ngClass]="getNetProfitClass()">{{ getNetProfit() | currency:'USD':'symbol':'1.2-2' }}</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-blue-600 dark:text-blue-400">account_balance</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Cash Flow</p>
              <p class="text-2xl font-bold text-purple-600">{{ getCashFlow() | currency:'USD':'symbol':'1.2-2' }}</p>
            </div>
            <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-purple-600 dark:text-purple-400">account_balance_wallet</mat-icon>
            </div>
          </div>
        </div>
      </div>

      <!-- Performance Metrics -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Profit Margin</h3>
          <div class="text-center">
            <p class="text-3xl font-bold text-blue-600">{{ getProfitMargin() | number:'1.1-1' }}%</p>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Current Month</p>
          </div>
          <div class="mt-4">
                      <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div class="bg-blue-600 h-2 rounded-full" [style.width.%]="getProgressWidth(getProfitMargin())"></div>
          </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Revenue Growth</h3>
          <div class="text-center">
            <p class="text-3xl font-bold text-green-600">{{ getRevenueGrowth() | number:'1.1-1' }}%</p>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">vs Last Month</p>
          </div>
          <div class="mt-4">
                      <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div class="bg-green-600 h-2 rounded-full" [style.width.%]="getProgressWidth(getRevenueGrowthAbs())"></div>
          </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Expense Ratio</h3>
          <div class="text-center">
            <p class="text-3xl font-bold text-orange-600">{{ getExpenseRatio() | number:'1.1-1' }}%</p>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">of Revenue</p>
          </div>
          <div class="mt-4">
                      <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div class="bg-orange-600 h-2 rounded-full" [style.width.%]="getProgressWidth(getExpenseRatio())"></div>
          </div>
          </div>
        </div>
      </div>

      <!-- Filters -->
      <mat-card class="p-6">
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">Filters</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <mat-form-field class="w-full">
            <mat-label>Transaction Type</mat-label>
            <mat-select [(ngModel)]="selectedTransactionType" (selectionChange)="applyFilters()">
              <mat-option value="">All Types</mat-option>
              <mat-option value="income">Income</mat-option>
              <mat-option value="expense">Expense</mat-option>
              <mat-option value="transfer">Transfer</mat-option>
              <mat-option value="adjustment">Adjustment</mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field class="w-full">
            <mat-label>Category</mat-label>
            <mat-select [(ngModel)]="selectedCategory" (selectionChange)="applyFilters()">
              <mat-option value="">All Categories</mat-option>
              <mat-option value="sales">Sales</mat-option>
              <mat-option value="purchases">Purchases</mat-option>
              <mat-option value="payroll">Payroll</mat-option>
              <mat-option value="utilities">Utilities</mat-option>
              <mat-option value="rent">Rent</mat-option>
              <mat-option value="maintenance">Maintenance</mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field class="w-full">
            <mat-label>Date Range</mat-label>
            <mat-select [(ngModel)]="selectedDateRange" (selectionChange)="applyFilters()">
              <mat-option value="today">Today</mat-option>
              <mat-option value="week">This Week</mat-option>
              <mat-option value="month">This Month</mat-option>
              <mat-option value="quarter">This Quarter</mat-option>
              <mat-option value="year">This Year</mat-option>
              <mat-option value="custom">Custom Range</mat-option>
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

        <!-- Custom Date Range -->
        <div *ngIf="selectedDateRange() === 'custom'" class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <mat-form-field class="w-full">
            <mat-label>Start Date</mat-label>
            <input matInput [matDatepicker]="startPicker" [(ngModel)]="startDate">
            <mat-datepicker-toggle matSuffix [for]="startPicker"></mat-datepicker-toggle>
            <mat-datepicker #startPicker></mat-datepicker>
          </mat-form-field>

          <mat-form-field class="w-full">
            <mat-label>End Date</mat-label>
            <input matInput [matDatepicker]="endPicker" [(ngModel)]="endDate">
            <mat-datepicker-toggle matSuffix [for]="endPicker"></mat-datepicker-toggle>
            <mat-datepicker #endPicker></mat-datepicker>
          </mat-form-field>
        </div>
      </mat-card>

      <!-- Financial Transactions Table -->
      <mat-card class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Financial Transactions</h3>
          <div class="flex space-x-2">
            <button 
              mat-stroked-button 
              size="small"
              (click)="refreshTransactions()"
            >
              <mat-icon>refresh</mat-icon>
              Refresh
            </button>
          </div>
        </div>
        
        <div class="overflow-x-auto">
          <table mat-table [dataSource]="filteredTransactions()" matSort class="w-full">
            <!-- Transaction Info Column -->
            <ng-container matColumnDef="transactionInfo">
              <th mat-header-cell *matHeaderCellDef>Transaction Info</th>
              <td mat-cell *matCellDef="let transaction">
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 rounded-lg flex items-center justify-center" [ngClass]="getTransactionTypeColor(transaction.type)">
                    <mat-icon class="text-white text-sm">{{ getTransactionTypeIcon(transaction.type) }}</mat-icon>
                  </div>
                  <div>
                    <p class="font-medium text-gray-900 dark:text-white">{{ transaction.description }}</p>
                    <p class="text-sm text-gray-500 dark:text-gray-400">{{ transaction.reference }}</p>
                  </div>
                </div>
              </td>
            </ng-container>

            <!-- Amount Column -->
            <ng-container matColumnDef="amount">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Amount</th>
              <td mat-cell *matCellDef="let transaction">
                <span class="font-medium" [ngClass]="getAmountClass(transaction.type, transaction.amount)">
                  {{ getAmountDisplay(transaction.type, transaction.amount) | currency:'USD':'symbol':'1.2-2' }}
                </span>
              </td>
            </ng-container>

            <!-- Category Column -->
            <ng-container matColumnDef="category">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Category</th>
              <td mat-cell *matCellDef="let transaction">
                <span class="px-2 py-1 text-xs rounded-full" [ngClass]="getCategoryBadgeColor(transaction.category)">
                  {{ transaction.category }}
                </span>
              </td>
            </ng-container>

            <!-- Date Column -->
            <ng-container matColumnDef="date">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Date</th>
              <td mat-cell *matCellDef="let transaction">
                <span class="text-sm text-gray-600 dark:text-gray-400">{{ transaction.date | date:'short' }}</span>
              </td>
            </ng-container>

            <!-- Account Column -->
            <ng-container matColumnDef="account">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Account</th>
              <td mat-cell *matCellDef="let transaction">
                <span class="text-sm text-gray-900 dark:text-white">{{ transaction.account }}</span>
              </td>
            </ng-container>

            <!-- Status Column -->
            <ng-container matColumnDef="status">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Status</th>
              <td mat-cell *matCellDef="let transaction">
                <span class="px-2 py-1 text-xs rounded-full" [ngClass]="getStatusBadgeColor(transaction.status)">
                  {{ transaction.status }}
                </span>
              </td>
            </ng-container>

            <!-- Actions Column -->
            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let transaction">
                <div class="flex space-x-2">
                  <button 
                    mat-icon-button 
                    size="small"
                    class="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                    (click)="viewTransaction(transaction)"
                    matTooltip="View Details"
                  >
                    <mat-icon>visibility</mat-icon>
                  </button>
                  
                  <button 
                    mat-icon-button 
                    size="small"
                    class="text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20"
                    (click)="editTransaction(transaction)"
                    matTooltip="Edit Transaction"
                  >
                    <mat-icon>edit</mat-icon>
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
                    <button mat-menu-item (click)="duplicateTransaction(transaction)">
                      <mat-icon>content_copy</mat-icon>
                      <span>Duplicate</span>
                    </button>
                    <button mat-menu-item (click)="approveTransaction(transaction)">
                      <mat-icon>check_circle</mat-icon>
                      <span>Approve</span>
                    </button>
                    <button mat-menu-item (click)="rejectTransaction(transaction)">
                      <mat-icon>cancel</mat-icon>
                      <span>Reject</span>
                    </button>
                    <button mat-menu-item (click)="deleteTransaction(transaction)">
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
            aria-label="Select page of transactions">
          </mat-paginator>
        </div>

        <!-- Empty State -->
        <div *ngIf="filteredTransactions().length === 0" class="text-center py-8">
          <mat-icon class="text-gray-400 text-6xl mb-4">account_balance</mat-icon>
          <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-2">No Transactions Found</h4>
          <p class="text-gray-500 dark:text-gray-400 mb-4">Try adjusting your filters or add a new transaction</p>
          <button 
            mat-raised-button 
            color="primary"
            (click)="createNewTransaction()"
          >
            <mat-icon>add</mat-icon>
            Add First Transaction
          </button>
        </div>
      </mat-card>

      <!-- Financial Summary -->
      <mat-card class="p-6">
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">Financial Summary</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Monthly Breakdown</h4>
            <div class="space-y-3">
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600 dark:text-gray-400">January</span>
                <span class="font-medium text-gray-900 dark:text-white">{{ getMonthlyRevenue(0) | currency:'USD':'symbol':'1.2-2' }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600 dark:text-gray-400">February</span>
                <span class="font-medium text-gray-900 dark:text-white">{{ getMonthlyRevenue(1) | currency:'USD':'symbol':'1.2-2' }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600 dark:text-gray-400">March</span>
                <span class="font-medium text-gray-900 dark:text-white">{{ getMonthlyRevenue(2) | currency:'USD':'symbol':'1.2-2' }}</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Top Categories</h4>
            <div class="space-y-3">
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600 dark:text-gray-400">Sales Revenue</span>
                <span class="font-medium text-green-600">{{ getCategoryTotal('sales') | currency:'USD':'symbol':'1.2-2' }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600 dark:text-gray-400">Purchase Expenses</span>
                <span class="font-medium text-red-600">{{ getCategoryTotal('purchases') | currency:'USD':'symbol':'1.2-2' }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600 dark:text-gray-400">Payroll</span>
                <span class="font-medium text-orange-600">{{ getCategoryTotal('payroll') | currency:'USD':'symbol':'1.2-2' }}</span>
              </div>
            </div>
          </div>
        </div>
      </mat-card>
    </div>
  `,
  styles: []
})
export class FinancialListComponent implements OnInit {
  // Filter properties
  selectedTransactionType = signal<string>('');
  selectedCategory = signal<string>('');
  selectedDateRange = signal<string>('month');
  startDate = signal<Date | null>(null);
  endDate = signal<Date | null>(null);

  // Sample financial transactions data
  transactions = signal<FinancialTransaction[]>([
    {
      id: '1',
      description: 'Product Sales Revenue',
      reference: 'INV-2024-001',
      type: 'income',
      amount: 12500.00,
      category: 'sales',
      date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      account: 'Operating Account',
      status: 'completed',
      notes: 'Monthly product sales revenue'
    },
    {
      id: '2',
      description: 'Inventory Purchase',
      reference: 'PO-2024-001',
      type: 'expense',
      amount: 8500.00,
      category: 'purchases',
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      account: 'Operating Account',
      status: 'completed',
      notes: 'Bulk inventory purchase for Q1'
    },
    {
      id: '3',
      description: 'Employee Payroll',
      reference: 'PAY-2024-001',
      type: 'expense',
      amount: 12000.00,
      category: 'payroll',
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      account: 'Payroll Account',
      status: 'completed',
      notes: 'Monthly employee payroll'
    },
    {
      id: '4',
      description: 'Office Rent Payment',
      reference: 'RENT-2024-001',
      type: 'expense',
      amount: 3500.00,
      category: 'rent',
      date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
      account: 'Operating Account',
      status: 'completed',
      notes: 'Monthly office rent payment'
    },
    {
      id: '5',
      description: 'Utility Bills',
      reference: 'UTIL-2024-001',
      type: 'expense',
      amount: 1200.00,
      category: 'utilities',
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
      account: 'Operating Account',
      status: 'pending',
      notes: 'Electricity, water, and internet bills'
    },
    {
      id: '6',
      description: 'Equipment Maintenance',
      reference: 'MAINT-2024-001',
      type: 'expense',
      amount: 800.00,
      category: 'maintenance',
      date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), // 6 days ago
      account: 'Operating Account',
      status: 'completed',
      notes: 'Regular equipment maintenance service'
    },
    {
      id: '7',
      description: 'Service Revenue',
      reference: 'SRV-2024-001',
      type: 'income',
      amount: 8500.00,
      category: 'sales',
      date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
      account: 'Operating Account',
      status: 'completed',
      notes: 'Consulting and support services'
    },
    {
      id: '8',
      description: 'Bank Transfer',
      reference: 'TRF-2024-001',
      type: 'transfer',
      amount: 5000.00,
      category: 'transfer',
      date: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), // 8 days ago
      account: 'Savings Account',
      status: 'completed',
      notes: 'Transfer to savings account'
    }
  ]);

  filteredTransactions = signal<FinancialTransaction[]>([]);
  displayedColumns = ['transactionInfo', 'amount', 'category', 'date', 'account', 'status', 'actions'];

  constructor(
    private router: Router,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = this.transactions();

    // Filter by transaction type
    if (this.selectedTransactionType()) {
      filtered = filtered.filter(transaction => transaction.type === this.selectedTransactionType());
    }

    // Filter by category
    if (this.selectedCategory()) {
      filtered = filtered.filter(transaction => transaction.category === this.selectedCategory());
    }

    // Filter by date range
    if (this.selectedDateRange() === 'custom' && this.startDate() && this.endDate()) {
      filtered = filtered.filter(transaction => 
        transaction.date >= this.startDate()! && transaction.date <= this.endDate()!
      );
    } else if (this.selectedDateRange() !== 'custom') {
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
      
      filtered = filtered.filter(transaction => transaction.date >= startDate);
    }

    this.filteredTransactions.set(filtered);
  }

  createNewTransaction(): void {
    this.router.navigate(['/financial/new']);
  }

  exportFinancialData(): void {
    console.log('Exporting financial data...');
    this.toastService.info('Exporting financial data...');
  }

  refreshTransactions(): void {
    this.applyFilters();
    this.toastService.success('Transactions refreshed successfully!');
  }

  viewTransaction(transaction: FinancialTransaction): void {
    console.log('Viewing transaction:', transaction.description);
    this.router.navigate(['/financial/view', transaction.id]);
  }

  editTransaction(transaction: FinancialTransaction): void {
    console.log('Editing transaction:', transaction.description);
    this.router.navigate(['/financial/edit', transaction.id]);
  }

  duplicateTransaction(transaction: FinancialTransaction): void {
    console.log('Duplicating transaction:', transaction.description);
    this.toastService.success(`Transaction ${transaction.description} duplicated successfully!`);
  }

  approveTransaction(transaction: FinancialTransaction): void {
    console.log('Approving transaction:', transaction.description);
    this.toastService.success(`Transaction ${transaction.description} approved successfully!`);
  }

  rejectTransaction(transaction: FinancialTransaction): void {
    console.log('Rejecting transaction:', transaction.description);
    this.toastService.success(`Transaction ${transaction.description} rejected successfully!`);
  }

  deleteTransaction(transaction: FinancialTransaction): void {
    console.log('Deleting transaction:', transaction.description);
    this.toastService.success(`Transaction ${transaction.description} deleted successfully!`);
  }

  // Helper methods for UI styling
  getTransactionTypeColor(type: string): string {
    const colors: { [key: string]: string } = {
      income: 'bg-green-500',
      expense: 'bg-red-500',
      transfer: 'bg-blue-500',
      adjustment: 'bg-yellow-500'
    };
    return colors[type] || 'bg-gray-500';
  }

  getTransactionTypeIcon(type: string): string {
    const icons: { [key: string]: string } = {
      income: 'trending_up',
      expense: 'trending_down',
      transfer: 'swap_horiz',
      adjustment: 'build'
    };
    return icons[type] || 'account_balance';
  }

  getCategoryBadgeColor(category: string): string {
    const colors: { [key: string]: string } = {
      sales: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
      purchases: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200',
      payroll: 'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200',
      utilities: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
      rent: 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200',
      maintenance: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
      transfer: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
    };
    return colors[category] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  }

  getStatusBadgeColor(status: string): string {
    const colors: { [key: string]: string } = {
      completed: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
      pending: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
      processing: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
      failed: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
    };
    return colors[status] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  }

  getAmountClass(type: string, amount: number): string {
    if (type === 'income') {
      return 'text-green-600 dark:text-green-400';
    } else if (type === 'expense') {
      return 'text-red-600 dark:text-red-400';
    } else {
      return 'text-gray-600 dark:text-gray-400';
    }
  }

  getAmountDisplay(type: string, amount: number): number {
    if (type === 'expense') {
      return -amount; // Show expenses as negative
    }
    return amount;
  }

  getNetProfitClass(): string {
    const netProfit = this.getNetProfit();
    if (netProfit > 0) {
      return 'text-green-600';
    } else if (netProfit < 0) {
      return 'text-red-600';
    } else {
      return 'text-gray-600';
    }
  }

  // Financial calculation methods
  getTotalRevenue(): number {
    return this.transactions()
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
  }

  getTotalExpenses(): number {
    return this.transactions()
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
  }

  getNetProfit(): number {
    return this.getTotalRevenue() - this.getTotalExpenses();
  }

  getCashFlow(): number {
    const income = this.getTotalRevenue();
    const expenses = this.getTotalExpenses();
    return income - expenses;
  }

  getProfitMargin(): number {
    const revenue = this.getTotalRevenue();
    if (revenue === 0) return 0;
    return (this.getNetProfit() / revenue) * 100;
  }

  getRevenueGrowth(): number {
    // Simulated revenue growth calculation
    const currentRevenue = this.getTotalRevenue();
    const previousRevenue = currentRevenue * 0.9; // Simulate 10% growth
    if (previousRevenue === 0) return 0;
    return ((currentRevenue - previousRevenue) / previousRevenue) * 100;
  }

  getExpenseRatio(): number {
    const revenue = this.getTotalRevenue();
    if (revenue === 0) return 0;
    return (this.getTotalExpenses() / revenue) * 100;
  }

  getMonthlyRevenue(monthIndex: number): number {
    // Simulated monthly revenue data
    const baseRevenue = 15000;
    const variations = [1.0, 0.9, 1.1, 1.05, 0.95, 1.15, 1.0, 1.1, 0.9, 1.05, 1.0, 1.1];
    return baseRevenue * variations[monthIndex] || baseRevenue;
  }

  getCategoryTotal(category: string): number {
    return this.transactions()
      .filter(t => t.category === category)
      .reduce((sum, t) => {
        if (t.type === 'income') {
          return sum + t.amount;
        } else if (t.type === 'expense') {
          return sum - t.amount;
        }
        return sum;
      }, 0);
  }

  // Helper method for progress bar width calculation
  getProgressWidth(value: number): number {
    return Math.min(value, 100);
  }

  // Helper method for absolute revenue growth
  getRevenueGrowthAbs(): number {
    return Math.abs(this.getRevenueGrowth());
  }
}

// Financial Transaction interface
interface FinancialTransaction {
  id: string;
  description: string;
  reference: string;
  type: string;
  amount: number;
  category: string;
  date: Date;
  account: string;
  status: string;
  notes: string;
}
