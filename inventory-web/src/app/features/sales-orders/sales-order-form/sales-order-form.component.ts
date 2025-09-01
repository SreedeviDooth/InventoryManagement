import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-sales-order-form',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  template: `
    <div class="p-6 space-y-6">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Create Sales Order</h1>
          <p class="text-gray-600 dark:text-gray-400 mt-2">Create a new sales order</p>
        </div>
        
        <button 
          mat-stroked-button 
          (click)="goBack()"
          class="flex items-center space-x-2"
        >
          <mat-icon>arrow_back</mat-icon>
          <span>Back to Sales Orders</span>
        </button>
      </div>

      <mat-card class="max-w-2xl">
        <mat-card-content class="p-6">
          <p class="text-gray-600 dark:text-gray-400">Sales order form coming soon...</p>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: []
})
export class SalesOrderFormComponent {
  constructor(private router: Router) {}

  goBack(): void {
    this.router.navigate(['/sales-orders']);
  }
}
