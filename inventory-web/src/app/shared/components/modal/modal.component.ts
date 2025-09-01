import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" 
         (click)="onBackdropClick($event)">
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full mx-4" 
           (click)="$event.stopPropagation()">
        
        <!-- Header -->
        <div class="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white">{{ title }}</h2>
          <button 
            mat-icon-button 
            (click)="onClose()"
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <mat-icon>close</mat-icon>
          </button>
        </div>
        
        <!-- Content -->
        <div class="p-6">
          <ng-content></ng-content>
        </div>
        
        <!-- Footer -->
        <div class="flex items-center justify-end space-x-3 p-6 border-t border-gray-200 dark:border-gray-700">
          <button 
            mat-stroked-button 
            (click)="onClose()"
            class="text-gray-600 dark:text-gray-300"
          >
            Cancel
          </button>
          <button 
            mat-raised-button 
            color="primary" 
            (click)="onConfirm()"
            [disabled]="!canConfirm"
          >
            {{ confirmText }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class ModalComponent {
  @Input() title: string = '';
  @Input() confirmText: string = 'Confirm';
  @Input() canConfirm: boolean = true;
  @Output() close = new EventEmitter<void>();
  @Output() confirm = new EventEmitter<void>();

  onBackdropClick(event: Event): void {
    this.onClose();
  }

  onClose(): void {
    this.close.emit();
  }

  onConfirm(): void {
    this.confirm.emit();
  }
}
