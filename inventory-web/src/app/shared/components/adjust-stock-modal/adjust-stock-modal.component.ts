import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ModalComponent } from '../modal/modal.component';

interface StockAdjustment {
  itemId: string;
  itemName: string;
  currentQuantity: number;
  adjustmentType: 'add' | 'remove';
  quantity: number;
  reason: string;
  notes?: string;
}

@Component({
  selector: 'app-adjust-stock-modal',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    ModalComponent
  ],
  template: `
    <app-modal 
      title="Adjust Stock Level" 
      confirmText="Adjust Stock"
      [canConfirm]="adjustmentForm.valid"
      (close)="onClose()"
      (confirm)="onConfirm()"
    >
      <form [formGroup]="adjustmentForm" class="space-y-4">
        <!-- Item Selection -->
        <mat-form-field class="w-full">
          <mat-label>Select Item</mat-label>
          <mat-select formControlName="itemId" (selectionChange)="onItemChange($event.value)">
            <mat-option value="1">Laptop Charger (CHG-001)</mat-option>
            <mat-option value="2">Wireless Mouse (MSE-002)</mat-option>
            <mat-option value="3">USB Cable (USB-003)</mat-option>
          </mat-select>
          <mat-error *ngIf="adjustmentForm.get('itemId')?.hasError('required')">
            Please select an item
          </mat-error>
        </mat-form-field>

        <!-- Current Quantity Display -->
        <div *ngIf="selectedItem" class="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
          <p class="text-sm text-gray-600 dark:text-gray-400">Current Quantity</p>
          <p class="text-lg font-semibold text-gray-900 dark:text-white">{{ selectedItem.currentQuantity }}</p>
        </div>

        <!-- Adjustment Type -->
        <mat-form-field class="w-full">
          <mat-label>Adjustment Type</mat-label>
          <mat-select formControlName="adjustmentType">
            <mat-option value="add">Add Stock (+)</mat-option>
            <mat-option value="remove">Remove Stock (-)</mat-option>
          </mat-select>
          <mat-error *ngIf="adjustmentForm.get('adjustmentType')?.hasError('required')">
            Please select adjustment type
          </mat-error>
        </mat-form-field>

        <!-- Quantity -->
        <mat-form-field class="w-full">
          <mat-label>Quantity</mat-label>
          <input 
            matInput 
            type="number" 
            formControlName="quantity"
            min="1"
            placeholder="Enter quantity"
          >
          <mat-error *ngIf="adjustmentForm.get('quantity')?.hasError('required')">
            Quantity is required
          </mat-error>
          <mat-error *ngIf="adjustmentForm.get('quantity')?.hasError('min')">
            Quantity must be at least 1
          </mat-error>
        </mat-form-field>

        <!-- Reason -->
        <mat-form-field class="w-full">
          <mat-label>Reason</mat-label>
          <mat-select formControlName="reason">
            <mat-option value="received">Stock Received</mat-option>
            <mat-option value="sold">Item Sold</mat-option>
            <mat-option value="damaged">Damaged/Expired</mat-option>
            <mat-option value="adjustment">Manual Adjustment</mat-option>
            <mat-option value="other">Other</mat-option>
          </mat-select>
          <mat-error *ngIf="adjustmentForm.get('reason')?.hasError('required')">
            Please select a reason
          </mat-error>
        </mat-form-field>

        <!-- Notes -->
        <mat-form-field class="w-full">
          <mat-label>Notes (Optional)</mat-label>
          <textarea 
            matInput 
            formControlName="notes"
            rows="3"
            placeholder="Additional notes about this adjustment"
          ></textarea>
        </mat-form-field>

        <!-- Preview -->
        <div *ngIf="adjustmentForm.valid && selectedItem" class="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
          <p class="text-sm text-blue-600 dark:text-blue-400 font-medium">Preview:</p>
          <p class="text-sm text-blue-800 dark:text-blue-300">
            {{ selectedItem.currentQuantity }} 
            {{ adjustmentForm.get('adjustmentType')?.value === 'add' ? '+' : '-' }}
            {{ adjustmentForm.get('quantity')?.value }} = 
            <span class="font-semibold">
              {{ getNewQuantity() }}
            </span>
          </p>
        </div>
      </form>
    </app-modal>
  `,
  styles: []
})
export class AdjustStockModalComponent {
  @Output() close = new EventEmitter<void>();
  @Output() confirm = new EventEmitter<StockAdjustment>();

  adjustmentForm: FormGroup;
  selectedItem: StockAdjustment | null = null;

  private mockItems = [
    { id: '1', name: 'Laptop Charger', sku: 'CHG-001', currentQuantity: 25 },
    { id: '2', name: 'Wireless Mouse', sku: 'MSE-002', currentQuantity: 8 },
    { id: '3', name: 'USB Cable', sku: 'USB-003', currentQuantity: 0 }
  ];

  constructor(private fb: FormBuilder) {
    this.adjustmentForm = this.fb.group({
      itemId: ['', Validators.required],
      adjustmentType: ['add', Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]],
      reason: ['', Validators.required],
      notes: ['']
    });
  }

  onItemChange(itemId: string): void {
    const item = this.mockItems.find(i => i.id === itemId);
    if (item) {
      this.selectedItem = {
        itemId: item.id,
        itemName: item.name,
        currentQuantity: item.currentQuantity,
        adjustmentType: this.adjustmentForm.get('adjustmentType')?.value || 'add',
        quantity: this.adjustmentForm.get('quantity')?.value || 1,
        reason: this.adjustmentForm.get('reason')?.value || '',
        notes: this.adjustmentForm.get('notes')?.value || ''
      };
    }
  }

  getNewQuantity(): number {
    if (!this.selectedItem) return 0;
    const current = this.selectedItem.currentQuantity;
    const adjustment = this.adjustmentForm.get('adjustmentType')?.value === 'add' ? 1 : -1;
    const quantity = this.adjustmentForm.get('quantity')?.value || 0;
    return current + (adjustment * quantity);
  }

  onClose(): void {
    this.close.emit();
  }

  onConfirm(): void {
    if (this.adjustmentForm.valid && this.selectedItem) {
      const adjustment: StockAdjustment = {
        ...this.selectedItem,
        ...this.adjustmentForm.value
      };
      this.confirm.emit(adjustment);
    }
  }
}
