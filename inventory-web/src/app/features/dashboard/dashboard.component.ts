import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { AdjustStockModalComponent } from '@shared/components/adjust-stock-modal/adjust-stock-modal.component';

interface KPI {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: string;
  color: string;
  trend: number[];
}

interface RecentActivity {
  id: string;
  description: string;
  time: string;
  status: 'completed' | 'pending' | 'failed';
  icon: string;
  iconBg: string;
  iconColor: string;
  statusClass: string;
  user: string;
}

interface LowStockItem {
  id: string;
  name: string;
  sku: string;
  currentStock: number;
  reorderPoint: number;
  supplier: string;
  urgency: 'critical' | 'warning' | 'info';
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatProgressBarModule,
    MatChipsModule,
    MatMenuModule,
    MatTooltipModule,
    NgChartsModule,
    AdjustStockModalComponent
  ],
  template: `
    <div class="p-6 space-y-6">
      <!-- Welcome Header -->
      <div class="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 class="text-4xl font-bold mb-2">Welcome back, {{ getUserName() }}! 👋</h1>
            <p class="text-blue-100 text-lg">Here's what's happening with your inventory today</p>
            <div class="flex items-center space-x-4 mt-4">
              <div class="flex items-center space-x-2">
                <mat-icon>schedule</mat-icon>
                <span>{{ getCurrentTime() }}</span>
              </div>
              <div class="flex items-center space-x-2">
                <mat-icon>location_on</mat-icon>
                <span>{{ getCurrentLocation() }}</span>
              </div>
            </div>
          </div>
          
          <div class="mt-6 lg:mt-0">
            <div class="flex space-x-3">
              <button 
                mat-stroked-button 
                class="text-white border-white hover:bg-white hover:text-blue-600"
                (click)="refreshDashboard()"
              >
                <mat-icon>refresh</mat-icon>
                <span>Refresh</span>
              </button>
              <button 
                mat-raised-button 
                color="accent"
                class="bg-white text-blue-600 hover:bg-gray-100"
                (click)="navigateToNewReport()"
              >
                <mat-icon>assessment</mat-icon>
                <span>Generate Report</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- KPIs Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div *ngFor="let kpi of kpis()" class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow duration-200">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center" [ngClass]="kpi.color">
              <mat-icon class="text-white text-xl">{{ kpi.icon }}</mat-icon>
            </div>
            <button 
              mat-icon-button 
              [matMenuTriggerFor]="kpiMenu"
              class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <mat-icon>more_vert</mat-icon>
            </button>
            
            <mat-menu #kpiMenu="matMenu">
              <button mat-menu-item (click)="viewKpiDetails(kpi)">
                <mat-icon>visibility</mat-icon>
                <span>View Details</span>
              </button>
              <button mat-menu-item (click)="exportKpiData(kpi)">
                <mat-icon>download</mat-icon>
                <span>Export Data</span>
              </button>
            </mat-menu>
          </div>
          
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{{ kpi.title }}</p>
            <p class="text-3xl font-bold text-gray-900 dark:text-white mb-2">{{ kpi.value }}</p>
            
            <div class="flex items-center space-x-2">
              <span 
                class="text-sm font-medium"
                [ngClass]="{
                  'text-green-600': kpi.changeType === 'positive',
                  'text-red-600': kpi.changeType === 'negative',
                  'text-gray-600': kpi.changeType === 'neutral'
                }"
              >
                {{ kpi.change }}
              </span>
              <mat-icon 
                class="text-sm"
                [ngClass]="{
                  'text-green-600': kpi.changeType === 'positive',
                  'text-red-600': kpi.changeType === 'negative',
                  'text-gray-600': kpi.changeType === 'neutral'
                }"
              >
                {{ kpi.changeType === 'positive' ? 'trending_up' : kpi.changeType === 'negative' ? 'trending_down' : 'trending_flat' }}
              </mat-icon>
            </div>
          </div>
        </div>
      </div>

      <!-- Charts Row -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Stock Value Trend Chart -->
        <mat-card class="p-6">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Stock Value Trend</h3>
              <p class="text-gray-600 dark:text-gray-400">Last 6 months performance</p>
            </div>
            <div class="flex space-x-2">
              <button 
                mat-icon-button 
                [matMenuTriggerFor]="chartMenu"
                class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <mat-icon>more_vert</mat-icon>
              </button>
              
              <mat-menu #chartMenu="matMenu">
                <button mat-menu-item (click)="exportChart('stockValue')">
                  <mat-icon>download</mat-icon>
                  <span>Export Chart</span>
                </button>
                <button mat-menu-item (click)="fullscreenChart('stockValue')">
                  <mat-icon>fullscreen</mat-icon>
                  <span>Fullscreen</span>
                </button>
              </mat-menu>
            </div>
          </div>
          
          <div class="h-80">
            <canvas baseChart
              [data]="stockValueChartData"
              [options]="stockValueChartOptions"
              [type]="'line'">
            </canvas>
          </div>
        </mat-card>

        <!-- Low Stock Items -->
        <mat-card class="p-6">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Low Stock Alerts</h3>
              <p class="text-gray-600 dark:text-gray-400">{{ lowStockItems().length }} items need attention</p>
            </div>
            <button 
              mat-raised-button 
              color="warn" 
              size="small"
              (click)="viewAllLowStock()"
            >
              View All
            </button>
          </div>
          
          <div class="space-y-4 max-h-80 overflow-y-auto">
            <div *ngFor="let item of lowStockItems()" class="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors cursor-pointer" (click)="viewItemDetails(item)">
              <div class="flex items-center space-x-3">
                <div class="w-10 h-10 rounded-lg flex items-center justify-center" 
                     [ngClass]="{
                       'bg-red-100 dark:bg-red-900': item.urgency === 'critical',
                       'bg-yellow-100 dark:bg-yellow-900': item.urgency === 'warning',
                       'bg-blue-100 dark:bg-blue-900': item.urgency === 'info'
                     }">
                  <mat-icon 
                    class="text-sm"
                    [ngClass]="{
                      'text-red-600 dark:text-red-400': item.urgency === 'critical',
                      'text-yellow-600 dark:text-yellow-400': item.urgency === 'warning',
                      'text-blue-600 dark:text-blue-400': item.urgency === 'info'
                    }"
                  >
                    {{ item.urgency === 'critical' ? 'error' : item.urgency === 'warning' ? 'warning' : 'info' }}
                  </mat-icon>
                </div>
                <div>
                  <p class="font-medium text-gray-900 dark:text-white">{{ item.name }}</p>
                  <p class="text-sm text-gray-500 dark:text-gray-400">{{ item.sku }}</p>
                </div>
              </div>
              <div class="text-right">
                <p class="text-sm font-medium text-gray-900 dark:text-white">{{ item.currentStock }}</p>
                <p class="text-xs text-gray-500 dark:text-gray-400">of {{ item.reorderPoint }}</p>
                <p class="text-xs text-gray-400">{{ item.supplier }}</p>
              </div>
            </div>
            
            <div *ngIf="lowStockItems().length === 0" class="text-center py-8 text-gray-500 dark:text-gray-400">
              <mat-icon class="text-4xl text-gray-300 dark:text-gray-600 mb-2">check_circle</mat-icon>
              <p>All items are well stocked!</p>
            </div>
          </div>
        </mat-card>
      </div>

      <!-- Recent Activity & Quick Actions -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Recent Activity -->
        <mat-card class="p-6 lg:col-span-2">
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Recent Activity</h3>
            <button mat-raised-button color="primary" (click)="viewAllActivity()">View All</button>
          </div>
          
          <div class="space-y-4">
            <div *ngFor="let activity of recentActivities()" class="flex items-center space-x-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors cursor-pointer" (click)="viewActivityDetails(activity)">
              <div class="w-12 h-12 rounded-full flex items-center justify-center" [ngClass]="activity.iconBg">
                <mat-icon [ngClass]="activity.iconColor">{{ activity.icon }}</mat-icon>
              </div>
              <div class="flex-1">
                <p class="text-sm text-gray-900 dark:text-white">{{ activity.description }}</p>
                <div class="flex items-center space-x-4 mt-1">
                  <span class="text-xs text-gray-500 dark:text-gray-400">{{ activity.time }}</span>
                  <span class="text-xs text-gray-500 dark:text-gray-400">by {{ activity.user }}</span>
                </div>
              </div>
              <span 
                class="text-xs px-2 py-1 rounded-full font-medium"
                [ngClass]="activity.statusClass"
              >
                {{ activity.status | titlecase }}
              </span>
            </div>
          </div>
        </mat-card>

        <!-- Quick Actions -->
        <mat-card class="p-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">Quick Actions</h3>
          
          <div class="space-y-3">
            <button 
              mat-raised-button 
              color="primary" 
              class="w-full justify-start"
              (click)="quickAddItem()"
            >
              <mat-icon>add</mat-icon>
              <span>Add New Item</span>
            </button>
            
            <button 
              mat-stroked-button 
              class="w-full justify-start"
              (click)="quickCreateOrder()"
            >
              <mat-icon>shopping_cart</mat-icon>
              <span>Create Order</span>
            </button>
            
            <button 
              mat-stroked-button 
              class="w-full justify-start"
              (click)="quickAdjustStock()"
            >
              <mat-icon>swap_horiz</mat-icon>
              <span>Adjust Stock</span>
            </button>
            
            <button 
              mat-stroked-button 
              class="w-full justify-start"
              (click)="quickGenerateReport()"
            >
              <mat-icon>assessment</mat-icon>
              <span>Generate Report</span>
            </button>
            
            <button 
              mat-stroked-button 
              class="w-full justify-start"
              (click)="quickViewAnalytics()"
            >
              <mat-icon>analytics</mat-icon>
              <span>View Analytics</span>
            </button>
          </div>
        </mat-card>
      </div>
    </div>

    <!-- Stock Adjustment Modal -->
    <app-adjust-stock-modal 
      *ngIf="showStockModal"
      (close)="closeStockModal()"
      (confirm)="onStockAdjustment($event)"
    ></app-adjust-stock-modal>
  `,
  styles: []
})
export class DashboardComponent implements OnInit {
  kpis = signal<KPI[]>([]);
  lowStockItems = signal<LowStockItem[]>([]);
  recentActivities = signal<RecentActivity[]>([]);
  showStockModal = false;

  constructor(private router: Router) {}

  stockValueChartData: ChartConfiguration<'line'>['data'] = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        data: [65000, 72000, 68000, 75000, 82000, 89000],
        label: 'Stock Value ($)',
        fill: true,
        tension: 0.4,
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        pointBackgroundColor: '#3b82f6',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#3b82f6'
      }
    ]
  };

  stockValueChartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)'
        }
      },
      x: {
        grid: {
          color: 'rgba(0, 0, 0, 0.1)'
        }
      }
    }
  };

  ngOnInit(): void {
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    // Load KPIs
    this.kpis.set([
      {
        title: 'Total Stock Value',
        value: '$124,567',
        change: '+12.5%',
        changeType: 'positive',
        icon: 'attach_money',
        color: 'bg-green-500',
        trend: [65000, 72000, 68000, 75000, 82000, 89000]
      },
      {
        title: 'Low Stock Items',
        value: '8',
        change: '-2',
        changeType: 'positive',
        icon: 'warning',
        color: 'bg-yellow-500',
        trend: [12, 10, 8, 6, 8, 8]
      },
      {
        title: 'Sales This Month',
        value: '$45,230',
        change: '+8.2%',
        changeType: 'positive',
        icon: 'trending_up',
        color: 'bg-blue-500',
        trend: [42000, 38000, 41000, 39000, 45000, 45230]
      },
      {
        title: 'Purchase Orders',
        value: '12',
        change: '+3',
        changeType: 'positive',
        icon: 'shopping_cart',
        color: 'bg-purple-500',
        trend: [8, 9, 7, 10, 9, 12]
      }
    ]);

    // Load Low Stock Items
    this.lowStockItems.set([
      { 
        id: '1', 
        name: 'Laptop Charger', 
        sku: 'CHG-001', 
        currentStock: 5, 
        reorderPoint: 10, 
        supplier: 'Tech Supplies Inc',
        urgency: 'critical'
      },
      { 
        id: '2', 
        name: 'Wireless Mouse', 
        sku: 'MSE-002', 
        currentStock: 3, 
        reorderPoint: 15, 
        supplier: 'Tech Supplies Inc',
        urgency: 'critical'
      },
      { 
        id: '3', 
        name: 'USB Cable', 
        sku: 'USB-003', 
        currentStock: 8, 
        reorderPoint: 20, 
        supplier: 'Cable World',
        urgency: 'warning'
      },
      { 
        id: '4', 
        name: 'Office Chair', 
        sku: 'CHR-001', 
        currentStock: 12, 
        reorderPoint: 25, 
        supplier: 'Office Plus',
        urgency: 'info'
      }
    ]);

    // Load Recent Activities
    this.recentActivities.set([
      {
        id: '1',
        description: 'New purchase order #PO-2024-001 created',
        time: '2 hours ago',
        status: 'completed',
        icon: 'shopping_cart',
        iconBg: 'bg-blue-100 dark:bg-blue-900',
        iconColor: 'text-blue-600 dark:text-blue-400',
        statusClass: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
        user: 'John Doe'
      },
      {
        id: '2',
        description: 'Sales order #SO-2024-015 fulfilled',
        time: '4 hours ago',
        status: 'completed',
        icon: 'receipt',
        iconBg: 'bg-green-100 dark:bg-green-900',
        iconColor: 'text-green-600 dark:text-green-400',
        statusClass: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
        user: 'Jane Smith'
      },
      {
        id: '3',
        description: 'Stock adjustment for Item #ITM-001',
        time: '6 hours ago',
        status: 'pending',
        icon: 'swap_horiz',
        iconBg: 'bg-yellow-100 dark:bg-yellow-900',
        iconColor: 'text-yellow-600 dark:text-yellow-400',
        statusClass: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
        user: 'Mike Johnson'
      },
      {
        id: '4',
        description: 'New supplier "Tech Solutions" added',
        time: '1 day ago',
        status: 'completed',
        icon: 'business',
        iconBg: 'bg-purple-100 dark:bg-purple-900',
        iconColor: 'text-purple-600 dark:text-purple-400',
        statusClass: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
        user: 'Admin User'
      }
    ]);
  }

  // Utility methods
  getUserName(): string {
    return 'Admin User';
  }

  getCurrentTime(): string {
    return new Date().toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  }

  getCurrentLocation(): string {
    return 'Main Office';
  }

  // Action methods
  refreshDashboard(): void {
    console.log('Refreshing dashboard...');
    this.loadDashboardData();
  }

  generateReport(): void {
    console.log('Generating report...');
  }

  viewKpiDetails(kpi: KPI): void {
    console.log('Viewing KPI details:', kpi);
  }

  exportKpiData(kpi: KPI): void {
    console.log('Exporting KPI data:', kpi);
  }

  exportChart(chartType: string): void {
    console.log('Exporting chart:', chartType);
  }

  fullscreenChart(chartType: string): void {
    console.log('Fullscreen chart:', chartType);
  }

  viewAllLowStock(): void {
    console.log('Viewing all low stock items...');
  }

  viewItemDetails(item: LowStockItem): void {
    console.log('Viewing item details:', item);
  }

  viewAllActivity(): void {
    console.log('Viewing all activity...');
  }

  viewActivityDetails(activity: RecentActivity): void {
    console.log('Viewing activity details:', activity);
  }

  quickAddItem(): void {
    this.router.navigate(['/inventory/items/new']);
  }

  quickCreateOrder(): void {
    this.router.navigate(['/sales-orders/new']);
  }

  quickAdjustStock(): void {
    this.showStockModal = true;
  }

  quickGenerateReport(): void {
    console.log('Report generated');
  }

  quickViewAnalytics(): void {
    this.router.navigate(['/reports/analytics']);
  }

  closeStockModal(): void {
    this.showStockModal = false;
  }

  onStockAdjustment(adjustment: any): void {
    console.log('Stock adjustment:', adjustment);
    this.showStockModal = false;
    // Here you would typically call a service to update the stock
    // For now, we'll just log the adjustment
  }

  navigateToNewReport(): void {
    this.router.navigate(['/reports/new']);
  }
}






