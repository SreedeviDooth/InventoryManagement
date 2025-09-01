import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { PurchaseOrdersService, PurchaseOrder, PurchaseOrderItem, PurchaseOrderFormData } from '../purchase-orders.service';
import { ToastService } from '@shared/services/toast.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-purchase-order-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatChipsModule,
    MatDividerModule,
    MatTooltipModule,
    MatSnackBarModule
  ],
  templateUrl: './purchase-order-form.component.html',
  styles: []
})
export class PurchaseOrderFormComponent implements OnInit, OnDestroy {
  poForm: FormGroup;
  isEditMode = false;
  editPOId: string | null = null;
  private subscription = new Subscription();

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private purchaseOrdersService: PurchaseOrdersService,
    private toastService: ToastService
  ) {
    this.poForm = this.createForm();
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.editPOId = params['id'];
        this.loadPurchaseOrderForEdit();
      } else {
        // Add initial item for new PO
        this.addItem();
      }
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  private createForm(): FormGroup {
    return this.fb.group({
      supplierId: ['', Validators.required],
      supplierName: ['', Validators.required],
      supplierEmail: ['', [Validators.required, Validators.email]],
      supplierPhone: ['', Validators.required],
      expectedDeliveryDate: ['', Validators.required],
      priority: ['MEDIUM', Validators.required],
      notes: [''],
      items: this.fb.array([])
    });
  }

  private loadPurchaseOrderForEdit(): void {
    if (this.editPOId) {
      const po = this.purchaseOrdersService.getPurchaseOrderById(this.editPOId);
      if (po) {
        this.poForm.patchValue({
          supplierId: po.supplierId,
          supplierName: po.supplierName,
          supplierEmail: po.supplierEmail,
          supplierPhone: po.supplierPhone,
          expectedDeliveryDate: po.expectedDeliveryDate,
          priority: po.priority,
          notes: po.notes
        });

        // Load items
        const itemsArray = this.poForm.get('items') as FormArray;
        itemsArray.clear();
        po.items.forEach(item => {
          itemsArray.push(this.createItemFormGroup(item));
        });
      }
    }
  }

  private createItemFormGroup(item?: Partial<PurchaseOrderItem>): FormGroup {
    return this.fb.group({
      itemId: [item?.itemId || '', Validators.required],
      itemName: [item?.itemName || '', Validators.required],
      sku: [item?.sku || '', Validators.required],
      quantity: [item?.quantity || 1, [Validators.required, Validators.min(1)]],
      unitCost: [item?.unitCost || 0, [Validators.required, Validators.min(0)]],
      description: [item?.description || '']
    });
  }

  get itemsArray(): FormArray {
    return this.poForm.get('items') as FormArray;
  }

  addItem(): void {
    const itemsArray = this.poForm.get('items') as FormArray;
    itemsArray.push(this.createItemFormGroup());
  }

  removeItem(index: number): void {
    const itemsArray = this.poForm.get('items') as FormArray;
    if (itemsArray.length > 1) {
      itemsArray.removeAt(index);
    }
  }

  calculateItemTotal(index: number): number {
    const itemsArray = this.poForm.get('items') as FormArray;
    const item = itemsArray.at(index);
    const quantity = item.get('quantity')?.value || 0;
    const unitCost = item.get('unitCost')?.value || 0;
    return quantity * unitCost;
  }

  calculateTotalAmount(): number {
    const itemsArray = this.poForm.get('items') as FormArray;
    return itemsArray.controls.reduce((total, control) => {
      const quantity = control.get('quantity')?.value || 0;
      const unitCost = control.get('unitCost')?.value || 0;
      return total + (quantity * unitCost);
    }, 0);
  }

  calculateTaxAmount(): number {
    return this.calculateTotalAmount() * 0.1; // 10% tax
  }

  calculateGrandTotal(): number {
    return this.calculateTotalAmount() + this.calculateTaxAmount();
  }

  onSubmit(): void {
    if (this.poForm.valid) {
      const formData: PurchaseOrderFormData = {
        supplierId: this.poForm.value.supplierId,
        supplierName: this.poForm.value.supplierName,
        supplierEmail: this.poForm.value.supplierEmail,
        supplierPhone: this.poForm.value.supplierPhone,
        expectedDeliveryDate: this.poForm.value.expectedDeliveryDate,
        priority: this.poForm.value.priority,
        notes: this.poForm.value.notes,
        items: this.poForm.value.items
      };

      if (this.isEditMode && this.editPOId) {
        // Update existing PO - convert formData to proper format
        const updateData: Partial<PurchaseOrder> = {
          supplierId: formData.supplierId,
          supplierName: formData.supplierName,
          supplierEmail: formData.supplierEmail,
          supplierPhone: formData.supplierPhone,
          expectedDeliveryDate: formData.expectedDeliveryDate,
          priority: formData.priority,
          notes: formData.notes,
          items: formData.items.map(item => ({
            ...item,
            id: this.generateId(),
            totalCost: item.quantity * item.unitCost
          }))
        };
        this.purchaseOrdersService.updatePurchaseOrder(this.editPOId, updateData);
        this.toastService.success('Purchase Order updated successfully!');
      } else {
        // Create new PO
        this.purchaseOrdersService.createPurchaseOrder(formData);
        this.toastService.success('Purchase Order created successfully!');
      }

      // Navigate back to list with refresh parameter
      this.router.navigate(['/purchase-orders'], { queryParams: { refresh: Date.now() } });
    } else {
      this.markFormGroupTouched();
      this.toastService.error('Please fill in all required fields correctly.');
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.poForm.controls).forEach(key => {
      const control = this.poForm.get(key);
      if (control instanceof FormGroup) {
        this.markFormGroupTouched();
      } else {
        control?.markAsTouched();
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/purchase-orders']);
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'DRAFT': return 'bg-gray-100 text-gray-800';
      case 'PENDING_APPROVAL': return 'bg-yellow-100 text-yellow-800';
      case 'APPROVED': return 'bg-blue-100 text-blue-800';
      case 'ORDERED': return 'bg-purple-100 text-purple-800';
      case 'PARTIALLY_RECEIVED': return 'bg-orange-100 text-orange-800';
      case 'RECEIVED': return 'bg-green-100 text-green-800';
      case 'CANCELLED': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getPriorityColor(priority: string): string {
    switch (priority) {
      case 'LOW': return 'bg-gray-100 text-gray-800';
      case 'MEDIUM': return 'bg-blue-100 text-blue-800';
      case 'HIGH': return 'bg-orange-100 text-orange-800';
      case 'URGENT': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
