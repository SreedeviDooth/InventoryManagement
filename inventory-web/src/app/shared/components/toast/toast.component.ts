import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ToastService, Toast } from '@shared/services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule],
  template: `
    <div class="fixed top-4 right-4 z-50 space-y-2">
      <div 
        *ngFor="let toast of toastService.toasts()"
        class="flex items-center w-96 max-w-sm p-4 rounded-lg shadow-lg border transition-all duration-300 ease-in-out"
        [ngClass]="getToastClasses(toast.type)"
      >
        <div class="flex-shrink-0">
          <mat-icon [ngClass]="getIconColor(toast.type)">
            {{ getIcon(toast.type) }}
          </mat-icon>
        </div>
        
        <div class="ml-3 flex-1">
          <p class="text-sm font-medium" [ngClass]="getTextColor(toast.type)">
            {{ toast.message }}
          </p>
        </div>
        
        <div class="ml-auto flex-shrink-0">
          <button 
            mat-icon-button 
            (click)="toastService.remove(toast.id)"
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <mat-icon>close</mat-icon>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class ToastComponent {
  constructor(public toastService: ToastService) {}

  getToastClasses(type: string): string {
    const baseClasses = 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700';
    
    switch (type) {
      case 'success':
        return `${baseClasses} border-l-4 border-l-green-500`;
      case 'error':
        return `${baseClasses} border-l-4 border-l-red-500`;
      case 'warning':
        return `${baseClasses} border-l-4 border-l-yellow-500`;
      case 'info':
        return `${baseClasses} border-l-4 border-l-blue-500`;
      default:
        return baseClasses;
    }
  }

  getIconColor(type: string): string {
    switch (type) {
      case 'success':
        return 'text-green-500';
      case 'error':
        return 'text-red-500';
      case 'warning':
        return 'text-yellow-500';
      case 'info':
        return 'text-blue-500';
      default:
        return 'text-gray-500';
    }
  }

  getTextColor(type: string): string {
    return 'text-gray-900 dark:text-white';
  }

  getIcon(type: string): string {
    switch (type) {
      case 'success':
        return 'check_circle';
      case 'error':
        return 'error';
      case 'warning':
        return 'warning';
      case 'info':
        return 'info';
      default:
        return 'notifications';
    }
  }
}








