import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastService } from '@shared/services/toast.service';

@Component({
  selector: 'app-reports-landing',
  standalone: true,
  imports: [
    CommonModule, 
    MatCardModule, 
    MatButtonModule, 
    MatIconModule,
    MatSelectModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatChipsModule,
    MatProgressBarModule,
    MatTooltipModule,
    FormsModule,
    ReactiveFormsModule
  ],
  template: `
    <div class="p-6 space-y-6">
      <!-- Header -->
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Reports & Analytics</h1>
          <p class="text-gray-600 dark:text-gray-400 mt-2">Generate insights, analyze data, and track business performance</p>
        </div>
        
        <div class="flex space-x-3">
          <button 
            mat-raised-button 
            color="primary" 
            class="flex items-center space-x-2"
            (click)="generateNewReport()"
          >
            <mat-icon>add</mat-icon>
            <span>Generate Report</span>
          </button>
          
          <button 
            mat-stroked-button 
            class="flex items-center space-x-2"
            (click)="viewAnalytics()"
          >
            <mat-icon>analytics</mat-icon>
            <span>View Analytics</span>
          </button>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Reports</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">24</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-blue-600 dark:text-blue-400">assessment</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">This Month</p>
              <p class="text-2xl font-bold text-green-600">8</p>
            </div>
            <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-green-600 dark:text-green-400">calendar_today</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Scheduled</p>
              <p class="text-2xl font-bold text-purple-600">5</p>
            </div>
            <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-purple-600 dark:text-purple-400">schedule</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Data Sources</p>
              <p class="text-2xl font-bold text-indigo-600">12</p>
            </div>
            <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-indigo-600 dark:text-indigo-400">storage</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Export Formats</p>
              <p class="text-2xl font-bold text-orange-600">6</p>
            </div>
            <div class="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-orange-600 dark:text-orange-400">file_download</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Last Updated</p>
              <p class="text-lg font-bold text-gray-900 dark:text-white">2h ago</p>
            </div>
            <div class="w-12 h-12 bg-teal-100 dark:bg-teal-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-teal-600 dark:text-teal-400">update</mat-icon>
            </div>
          </div>
        </div>
      </div>

      <!-- Report Filters -->
      <mat-card class="p-6">
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">Report Filters</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <mat-form-field class="w-full">
            <mat-label>Report Type</mat-label>
            <mat-select [(ngModel)]="selectedReportType" (selectionChange)="applyFilters()">
              <mat-option value="">All Types</mat-option>
              <mat-option value="inventory">Inventory</mat-option>
              <mat-option value="sales">Sales</mat-option>
              <mat-option value="financial">Financial</mat-option>
              <mat-option value="purchase">Purchase</mat-option>
              <mat-option value="returns">Returns</mat-option>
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

          <mat-form-field class="w-full">
            <mat-label>Status</mat-label>
            <mat-select [(ngModel)]="selectedStatus" (selectionChange)="applyFilters()">
              <mat-option value="">All Status</mat-option>
              <mat-option value="completed">Completed</mat-option>
              <mat-option value="pending">Pending</mat-option>
              <mat-option value="scheduled">Scheduled</mat-option>
              <mat-option value="failed">Failed</mat-option>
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

        <!-- Custom Date Range (shown when custom is selected) -->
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

      <!-- Quick Actions -->
      <mat-card class="p-6">
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">Quick Actions</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div 
            class="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-all duration-200 cursor-pointer group"
            (click)="generateNewReport()"
          >
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-lg flex items-center justify-center bg-blue-100 dark:bg-blue-900">
                <mat-icon class="text-blue-600 dark:text-blue-400">add_chart</mat-icon>
              </div>
              <div class="flex-1">
                <h4 class="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  Generate Report
                </h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">Create a new custom report</p>
              </div>
              <mat-icon class="text-gray-400 group-hover:text-blue-500 transition-colors">arrow_forward</mat-icon>
            </div>
          </div>

          <div 
            class="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-all duration-200 cursor-pointer group"
            (click)="viewAnalytics()"
          >
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-lg flex items-center justify-center bg-green-100 dark:bg-green-900">
                <mat-icon class="text-green-600 dark:text-green-400">analytics</mat-icon>
              </div>
              <div class="flex-1">
                <h4 class="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  View Analytics
                </h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">Interactive data analytics</p>
              </div>
              <mat-icon class="text-gray-400 group-hover:text-blue-500 transition-colors">arrow_forward</mat-icon>
            </div>
          </div>

          <div 
            class="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-all duration-200 cursor-pointer group"
            (click)="viewAllReports()"
          >
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-lg flex items-center justify-center bg-purple-100 dark:bg-purple-900">
                <mat-icon class="text-purple-600 dark:text-purple-400">list</mat-icon>
              </div>
              <div class="flex-1">
                <h4 class="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  All Reports
                </h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">Browse existing reports</p>
              </div>
              <mat-icon class="text-gray-400 group-hover:text-blue-500 transition-colors">arrow_forward</mat-icon>
            </div>
          </div>

          <div 
            class="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-all duration-200 cursor-pointer group"
            (click)="scheduleReport()"
          >
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-lg flex items-center justify-center bg-orange-100 dark:bg-orange-900">
                <mat-icon class="text-orange-600 dark:text-orange-400">schedule</mat-icon>
              </div>
              <div class="flex-1">
                <h4 class="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  Schedule Report
                </h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">Set up automated reports</p>
              </div>
              <mat-icon class="text-gray-400 group-hover:text-blue-500 transition-colors">arrow_forward</mat-icon>
            </div>
          </div>
        </div>
      </mat-card>

      <!-- Reports Table -->
      <mat-card class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Recent Reports</h3>
          <div class="flex space-x-2">
            <button 
              mat-stroked-button 
              size="small"
              (click)="exportReports()"
            >
              <mat-icon>download</mat-icon>
              Export
            </button>
            <button 
              mat-stroked-button 
              size="small"
              (click)="viewAllReports()"
            >
              View All
            </button>
          </div>
        </div>
        
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-gray-200 dark:border-gray-700">
                <th class="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Report Name</th>
                <th class="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Type</th>
                <th class="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Status</th>
                <th class="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Generated</th>
                <th class="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Format</th>
                <th class="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let report of filteredReports()" class="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                <td class="py-3 px-4">
                  <div class="flex items-center space-x-3">
                    <div class="w-8 h-8 rounded-lg flex items-center justify-center" [ngClass]="getReportTypeColor(report.type)">
                      <mat-icon class="text-white text-sm">{{ getReportTypeIcon(report.type) }}</mat-icon>
                    </div>
                    <div>
                      <p class="font-medium text-gray-900 dark:text-white">{{ report.name }}</p>
                      <p class="text-sm text-gray-500 dark:text-gray-400">{{ report.description }}</p>
                    </div>
                  </div>
                </td>
                <td class="py-3 px-4">
                  <span class="px-2 py-1 text-xs rounded-full" [ngClass]="getReportTypeBadgeColor(report.type)">
                    {{ report.type }}
                  </span>
                </td>
                <td class="py-3 px-4">
                  <span class="px-2 py-1 text-xs rounded-full" [ngClass]="getStatusBadgeColor(report.status)">
                    {{ report.status }}
                  </span>
                </td>
                <td class="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                  {{ report.generated | date:'short' }}
                </td>
                <td class="py-3 px-4">
                  <span class="px-2 py-1 text-xs rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                    {{ report.format }}
                  </span>
                </td>
                <td class="py-3 px-4">
                  <div class="flex space-x-2">
                    <button 
                      mat-icon-button 
                      size="small"
                      class="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                      (click)="viewReport(report)"
                      matTooltip="View Report"
                    >
                      <mat-icon>visibility</mat-icon>
                    </button>
                    <button 
                      mat-icon-button 
                      size="small"
                      class="text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20"
                      (click)="downloadReport(report)"
                      matTooltip="Download Report"
                    >
                      <mat-icon>download</mat-icon>
                    </button>
                    <button 
                      mat-icon-button 
                      size="small"
                      class="text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20"
                      (click)="scheduleReport(report)"
                      matTooltip="Schedule Report"
                    >
                      <mat-icon>schedule</mat-icon>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Empty State -->
        <div *ngIf="filteredReports().length === 0" class="text-center py-8">
          <mat-icon class="text-gray-400 text-6xl mb-4">assessment</mat-icon>
          <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-2">No Reports Found</h4>
          <p class="text-gray-500 dark:text-gray-400 mb-4">Try adjusting your filters or generate a new report</p>
          <button 
            mat-raised-button 
            color="primary"
            (click)="generateNewReport()"
          >
            <mat-icon>add</mat-icon>
            Generate First Report
          </button>
        </div>
      </mat-card>

      <!-- Report Generation Progress -->
      <mat-card *ngIf="isGeneratingReport" class="p-6">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Generating Report...</h3>
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-sm text-gray-600 dark:text-gray-400">Processing data...</span>
            <span class="text-sm font-medium text-gray-900 dark:text-white">{{ generationProgress() }}%</span>
          </div>
          <mat-progress-bar 
            mode="determinate" 
            [value]="generationProgress"
            class="w-full"
          ></mat-progress-bar>
          <p class="text-xs text-gray-500 dark:text-gray-400">{{ generationStatus() }}</p>
        </div>
      </mat-card>
    </div>
  `,
  styles: []
})
export class ReportsLandingComponent implements OnInit {
  // Filter properties
  selectedReportType = signal<string>('');
  selectedDateRange = signal<string>('month');
  selectedStatus = signal<string>('');
  startDate = signal<Date | null>(null);
  endDate = signal<Date | null>(null);

  // Report generation state
  isGeneratingReport = signal<boolean>(false);
  generationProgress = signal<number>(0);
  generationStatus = signal<string>('Initializing...');

  // Sample reports data
  reports = signal<Report[]>([
    {
      id: '1',
      name: 'Inventory Summary Report',
      description: 'Comprehensive inventory overview with stock levels',
      type: 'inventory',
      status: 'completed',
      generated: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      format: 'PDF',
      size: '2.4 MB'
    },
    {
      id: '2',
      name: 'Sales Performance Analytics',
      description: 'Monthly sales trends and performance metrics',
      type: 'sales',
      status: 'completed',
      generated: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      format: 'Interactive',
      size: '1.8 MB'
    },
    {
      id: '3',
      name: 'Monthly Financial Report',
      description: 'Financial statements and cash flow analysis',
      type: 'financial',
      status: 'scheduled',
      generated: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      format: 'Excel',
      size: '3.2 MB'
    },
    {
      id: '4',
      name: 'Purchase Order Summary',
      description: 'PO status and supplier performance analysis',
      type: 'purchase',
      status: 'pending',
      generated: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
      format: 'PDF',
      size: '1.5 MB'
    },
    {
      id: '5',
      name: 'Returns Analysis Report',
      description: 'Customer returns trends and reasons',
      type: 'returns',
      status: 'completed',
      generated: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
      format: 'PDF',
      size: '2.1 MB'
    }
  ]);

  filteredReports = signal<Report[]>([]);

  constructor(
    private router: Router,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = this.reports();

    // Filter by report type
    if (this.selectedReportType()) {
      filtered = filtered.filter(report => report.type === this.selectedReportType());
    }

    // Filter by status
    if (this.selectedStatus()) {
      filtered = filtered.filter(report => report.status === this.selectedStatus());
    }

    // Filter by date range
    if (this.selectedDateRange() === 'custom' && this.startDate() && this.endDate()) {
      filtered = filtered.filter(report => 
        report.generated >= this.startDate()! && report.generated <= this.endDate()!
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
      
      filtered = filtered.filter(report => report.generated >= startDate);
    }

    this.filteredReports.set(filtered);
  }

  generateNewReport(): void {
    this.router.navigate(['/reports/new']);
  }

  viewAnalytics(): void {
    this.router.navigate(['/reports/analytics']);
  }

  viewAllReports(): void {
    this.router.navigate(['/reports']);
  }

  scheduleReport(report?: Report): void {
    if (report) {
      console.log('Scheduling report:', report.name);
      // Navigate to schedule form with report data
      this.router.navigate(['/reports/schedule'], { 
        queryParams: { reportId: report.id } 
      });
    } else {
      console.log('Opening schedule form for new report');
      this.router.navigate(['/reports/schedule']);
    }
  }

  viewReport(report: Report): void {
    console.log('Viewing report:', report.name);
    // Navigate to report viewer
    this.router.navigate(['/reports/view', report.id]);
  }

  downloadReport(report: Report): void {
    console.log('Downloading report:', report.name);
    // Simulate download
    this.toastService.success(`Downloading ${report.name}...`);
  }

  exportReports(): void {
    console.log('Exporting filtered reports');
    this.toastService.info('Exporting reports...');
  }

  // Helper methods for UI styling
  getReportTypeColor(type: string): string {
    const colors: { [key: string]: string } = {
      inventory: 'bg-blue-500',
      sales: 'bg-green-500',
      financial: 'bg-purple-500',
      purchase: 'bg-orange-500',
      returns: 'bg-red-500'
    };
    return colors[type] || 'bg-gray-500';
  }

  getReportTypeIcon(type: string): string {
    const icons: { [key: string]: string } = {
      inventory: 'inventory',
      sales: 'trending_up',
      financial: 'account_balance',
      purchase: 'shopping_cart',
      returns: 'assignment_return'
    };
    return icons[type] || 'assessment';
  }

  getReportTypeBadgeColor(type: string): string {
    const colors: { [key: string]: string } = {
      inventory: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
      sales: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
      financial: 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200',
      purchase: 'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200',
      returns: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
    };
    return colors[type] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  }

  getStatusBadgeColor(status: string): string {
    const colors: { [key: string]: string } = {
      completed: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
      pending: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
      scheduled: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
      failed: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
    };
    return colors[status] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  }

  // Simulate report generation
  simulateReportGeneration(): void {
    this.isGeneratingReport.set(true);
    this.generationProgress.set(0);
    this.generationStatus.set('Initializing...');

    const interval = setInterval(() => {
      const currentProgress = this.generationProgress();
      if (currentProgress < 100) {
        const newProgress = Math.min(currentProgress + Math.random() * 20, 100);
        this.generationProgress.set(Math.round(newProgress));
        
        if (newProgress < 30) {
          this.generationStatus.set('Collecting data...');
        } else if (newProgress < 60) {
          this.generationStatus.set('Processing information...');
        } else if (newProgress < 90) {
          this.generationStatus.set('Generating report...');
        } else {
          this.generationStatus.set('Finalizing...');
        }
      } else {
        clearInterval(interval);
        this.generationStatus.set('Report generated successfully!');
        setTimeout(() => {
          this.isGeneratingReport.set(false);
          this.toastService.success('Report generated successfully!');
        }, 1000);
      }
    }, 200);
  }
}

// Report interface
interface Report {
  id: string;
  name: string;
  description: string;
  type: string;
  status: string;
  generated: Date;
  format: string;
  size: string;
}
