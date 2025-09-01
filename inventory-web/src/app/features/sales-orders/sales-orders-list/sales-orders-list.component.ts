import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-sales-orders-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Sales Orders</h1>
          <p class="text-gray-600 dark:text-gray-400">Manage sales orders and customers</p>
        </div>
        <button mat-raised-button color="primary">
          <mat-icon>add</mat-icon>
          Create SO
        </button>
      </div>
      
      <mat-card class="p-6">
        <p class="text-gray-600 dark:text-gray-400">Sales orders management coming soon...</p>
      </mat-card>
    </div>
  `,
  styles: []
})
export class SalesOrdersListComponent {}
