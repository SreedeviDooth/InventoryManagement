import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';

interface StockMovement {
  id: string;
  itemName: string;
  sku: string;
  type: 'in' | 'out' | 'adjustment';
  quantity: number;
  reason: string;
  date: string;
  user: string;
  status: 'completed' | 'pending' | 'cancelled';
}

@Component({
  selector: 'app-stock-movements-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatChipsModule],
  template: `
    <div class="p-6 space-y-6">
      <!-- Header -->
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Stock Movements</h1>
          <p class="text-gray-600 dark:text-gray-400 mt-2">Track all inventory movements and adjustments</p>
        </div>
        
        <div class="flex space-x-3">
          <button 
            mat-raised-button 
            color="primary" 
            class="flex items-center space-x-2"
            (click)="adjustStock()"
          >
            <mat-icon>swap_horiz</mat-icon>
            <span>Adjust Stock</span>
          </button>
          
          <button 
            mat-stroked-button 
            class="flex items-center space-x-2"
            (click)="exportMovements()"
          >
            <mat-icon>download</mat-icon>
            <span>Export</span>
          </button>
        </div>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Movements</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ totalMovements() }}</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-blue-600 dark:text-blue-400">swap_horiz</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Stock In</p>
              <p class="text-2xl font-bold text-green-600">{{ stockInCount() }}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-green-600 dark:text-green-400">trending_up</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Stock Out</p>
              <p class="text-2xl font-bold text-red-600">{{ stockOutCount() }}</p>
            </div>
            <div class="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-red-600 dark:text-red-400">trending_down</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Today</p>
              <p class="text-2xl font-bold text-purple-600">{{ todayMovements() }}</p>
            </div>
            <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-purple-600 dark:text-purple-400">today</mat-icon>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Movements -->
      <mat-card class="overflow-hidden">
        <div class="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 class="text-lg font-semibold text-gray-900 dark:text-white">Recent Stock Movements</h2>
        </div>

        <div class="divide-y divide-gray-200 dark:divide-gray-700">
          <div 
            *ngFor="let movement of stockMovements()" 
            class="p-6 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-4">
                <div class="w-10 h-10 rounded-lg flex items-center justify-center" 
                     [ngClass]="{
                       'bg-green-100 dark:bg-green-900': movement.type === 'in',
                       'bg-red-100 dark:bg-red-900': movement.type === 'out',
                       'bg-blue-100 dark:bg-blue-900': movement.type === 'adjustment'
                     }">
                  <mat-icon [ngClass]="{
                    'text-green-600 dark:text-green-400': movement.type === 'in',
                    'text-red-600 dark:text-red-400': movement.type === 'out',
                    'text-blue-600 dark:text-blue-400': movement.type === 'adjustment'
                  }">
                    {{ getMovementIcon(movement.type) }}
                  </mat-icon>
                </div>
                
                <div>
                  <h3 class="font-medium text-gray-900 dark:text-white">{{ movement.itemName }}</h3>
                  <p class="text-sm text-gray-500 dark:text-gray-400">SKU: {{ movement.sku }}</p>
                  <p class="text-sm text-gray-500 dark:text-gray-400">{{ movement.reason }}</p>
                </div>
              </div>
              
              <div class="text-right">
                <div class="flex items-center space-x-2 mb-2">
                  <span class="text-lg font-semibold" 
                        [ngClass]="{
                          'text-green-600': movement.type === 'in',
                          'text-red-600': movement.type === 'out',
                          'text-blue-600': movement.type === 'adjustment'
                        }">
                    {{ movement.type === 'in' ? '+' : movement.type === 'out' ? '-' : '±' }}{{ movement.quantity }}
                  </span>
                  <mat-chip [ngClass]="{
                    'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200': movement.status === 'completed',
                    'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200': movement.status === 'pending',
                    'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200': movement.status === 'cancelled'
                  }">
                    {{ movement.status | titlecase }}
                  </mat-chip>
                </div>
                
                <p class="text-sm text-gray-500 dark:text-gray-400">{{ movement.date }}</p>
                <p class="text-sm text-gray-500 dark:text-gray-400">by {{ movement.user }}</p>
              </div>
            </div>
          </div>
        </div>
      </mat-card>
    </div>
  `,
  styles: []
})
export class StockMovementsListComponent implements OnInit {
  stockMovements = signal<StockMovement[]>([]);
  totalMovements = signal(0);
  stockInCount = signal(0);
  stockOutCount = signal(0);
  todayMovements = signal(0);

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadStockMovements();
  }

  private loadStockMovements(): void {
    const mockMovements: StockMovement[] = [
      {
        id: '1',
        itemName: 'Laptop Charger',
        sku: 'CHG-001',
        type: 'in',
        quantity: 50,
        reason: 'Stock received from supplier',
        date: '2 hours ago',
        user: 'John Doe',
        status: 'completed'
      },
      {
        id: '2',
        itemName: 'Wireless Mouse',
        sku: 'MSE-002',
        type: 'out',
        quantity: 3,
        reason: 'Sales order fulfillment',
        date: '4 hours ago',
        user: 'Jane Smith',
        status: 'completed'
      },
      {
        id: '3',
        itemName: 'USB Cable',
        sku: 'USB-003',
        type: 'adjustment',
        quantity: 5,
        reason: 'Damaged items removed',
        date: '6 hours ago',
        user: 'Mike Johnson',
        status: 'completed'
      },
      {
        id: '4',
        itemName: 'Office Chair',
        sku: 'CHR-001',
        type: 'in',
        quantity: 10,
        reason: 'New inventory received',
        date: '1 day ago',
        user: 'Admin User',
        status: 'completed'
      }
    ];

    this.stockMovements.set(mockMovements);
    this.updateStats();
  }

  private updateStats(): void {
    const movements = this.stockMovements();
    this.totalMovements.set(movements.length);
    this.stockInCount.set(movements.filter(m => m.type === 'in').length);
    this.stockOutCount.set(movements.filter(m => m.type === 'out').length);
    this.todayMovements.set(movements.filter(m => m.date.includes('hours ago') || m.date.includes('1 day ago')).length);
  }

  getMovementIcon(type: string): string {
    const iconMap: { [key: string]: string } = {
      'in': 'trending_up',
      'out': 'trending_down',
      'adjustment': 'swap_horiz'
    };
    return iconMap[type] || 'swap_horiz';
  }

  adjustStock(): void {
    console.log('Adjust stock clicked');
    // This would typically open the stock adjustment modal
  }

  exportMovements(): void {
    console.log('Export movements clicked');
  }
}






