import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ItemsService, InventoryItem } from '../items.service';
import { ToastService } from '@shared/services/toast.service';

@Component({
  selector: 'app-item-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="p-6 space-y-6">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Add New Item</h1>
          <p class="text-gray-600 dark:text-gray-400 mt-2">Create a new inventory item</p>
        </div>
        
        <button 
          mat-stroked-button 
          (click)="goBack()"
          class="flex items-center space-x-2"
        >
          <mat-icon>arrow_back</mat-icon>
          <span>Back to Items</span>
        </button>
      </div>

      <!-- Form -->
      <mat-card class="max-w-2xl">
        <mat-card-content class="p-6">
          <form [formGroup]="itemForm" (ngSubmit)="onSubmit()" class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- Item Name -->
              <mat-form-field class="w-full">
                <mat-label>Item Name *</mat-label>
                <input 
                  matInput 
                  formControlName="name"
                  placeholder="Enter item name"
                >
                <mat-error *ngIf="itemForm.get('name')?.hasError('required')">
                  Item name is required
                </mat-error>
              </mat-form-field>

              <!-- SKU -->
              <mat-form-field class="w-full">
                <mat-label>SKU *</mat-label>
                <input 
                  matInput 
                  formControlName="sku"
                  placeholder="Enter SKU"
                >
                <mat-error *ngIf="itemForm.get('sku')?.hasError('required')">
                  SKU is required
                </mat-error>
              </mat-form-field>

              <!-- Category -->
              <mat-form-field class="w-full">
                <mat-label>Category *</mat-label>
                <mat-select formControlName="category">
                  <mat-option value="Electronics">Electronics</mat-option>
                  <mat-option value="Office Supplies">Office Supplies</mat-option>
                  <mat-option value="Tools">Tools</mat-option>
                  <mat-option value="Cables">Cables</mat-option>
                </mat-select>
                <mat-error *ngIf="itemForm.get('category')?.hasError('required')">
                  Category is required
                </mat-error>
              </mat-form-field>

              <!-- Initial Quantity -->
              <mat-form-field class="w-full">
                <mat-label>Initial Quantity *</mat-label>
                <input 
                  matInput 
                  type="number"
                  formControlName="quantity"
                  min="0"
                  placeholder="0"
                >
                <mat-error *ngIf="itemForm.get('quantity')?.hasError('required')">
                  Initial quantity is required
                </mat-error>
                <mat-error *ngIf="itemForm.get('quantity')?.hasError('min')">
                  Quantity must be 0 or greater
                </mat-error>
              </mat-form-field>

              <!-- Cost -->
              <mat-form-field class="w-full">
                <mat-label>Cost Price *</mat-label>
                <input 
                  matInput 
                  type="number"
                  formControlName="cost"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                >
                <mat-error *ngIf="itemForm.get('cost')?.hasError('required')">
                  Cost price is required
                </mat-error>
                <mat-error *ngIf="itemForm.get('cost')?.hasError('min')">
                  Cost must be 0 or greater
                </mat-error>
              </mat-form-field>

              <!-- Selling Price -->
              <mat-form-field class="w-full">
                <mat-label>Selling Price *</mat-label>
                <input 
                  matInput 
                  type="number"
                  formControlName="price"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                >
                <mat-error *ngIf="itemForm.get('price')?.hasError('required')">
                  Selling price is required
                </mat-error>
                <mat-error *ngIf="itemForm.get('price')?.hasError('min')">
                  Price must be 0 or greater
                </mat-error>
              </mat-form-field>
            </div>

            <!-- Description -->
            <mat-form-field class="w-full">
              <mat-label>Description</mat-label>
              <textarea 
                matInput 
                formControlName="description"
                rows="3"
                placeholder="Enter item description (optional)"
              ></textarea>
            </mat-form-field>

            <!-- Actions -->
            <div class="flex items-center justify-end space-x-3 pt-4">
              <button 
                mat-stroked-button 
                type="button"
                (click)="goBack()"
              >
                Cancel
              </button>
              <button 
                mat-raised-button 
                color="primary" 
                type="submit"
                [disabled]="itemForm.invalid"
              >
                <mat-icon>save</mat-icon>
                <span>Create Item</span>
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: []
})
export class ItemFormComponent {
  itemForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private itemsService: ItemsService,
    private toastService: ToastService
  ) {
    this.itemForm = this.fb.group({
      name: ['', Validators.required],
      sku: ['', Validators.required],
      category: ['', Validators.required],
      quantity: [0, [Validators.required, Validators.min(0)]],
      cost: [0, [Validators.required, Validators.min(0)]],
      price: [0, [Validators.required, Validators.min(0)]],
      description: ['']
    });
  }

  onSubmit(): void {
    if (this.itemForm.valid) {
      console.log('Creating new item:', this.itemForm.value);
      
      // Create the new item using the service
      const newItem: Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt'> = {
        name: this.itemForm.value.name,
        sku: this.itemForm.value.sku,
        category: this.itemForm.value.category,
        quantity: this.itemForm.value.quantity,
        cost: this.itemForm.value.cost,
        price: this.itemForm.value.price,
        description: this.itemForm.value.description
      };
      
      this.itemsService.addItem(newItem);
      console.log('Item added successfully!');
      
      // Show success message
      this.toastService.success('Item added successfully!');
      
      // Navigate back to items list with a refresh parameter
      this.router.navigate(['/inventory/items'], { queryParams: { refresh: Date.now() } });
    }
  }

  goBack(): void {
    this.router.navigate(['/inventory/items']);
  }
}
