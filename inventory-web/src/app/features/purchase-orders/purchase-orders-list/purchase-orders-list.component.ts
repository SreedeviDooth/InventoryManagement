import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { MatTooltipModule } from '@angular/material/tooltip';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { HasRoleDirective } from '@/app/shared/directives/has-role.directive';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { PurchaseOrdersService, PurchaseOrder } from '../purchase-orders.service';
import { ToastService } from '@shared/services/toast.service';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-purchase-orders-list',
  standalone: true,
  imports: [
    CommonModule, 
    MatCardModule, 
    MatButtonModule, 
    MatIconModule, 
    MatTooltipModule, 
    MatChipsModule, 
    MatMenuModule, 
    MatDialogModule, 
    MatSnackBarModule,
    HasRoleDirective
  ],
  templateUrl: './purchase-orders-list.component.html',
  styles: []
})
export class PurchaseOrdersListComponent implements OnInit, OnDestroy {
  purchaseOrders: PurchaseOrder[] = [];
  displayedColumns: string[] = ['poNumber', 'supplier', 'orderDate', 'expectedDelivery', 'status', 'priority', 'total', 'actions'];
  private subscription = new Subscription();

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private purchaseOrdersService: PurchaseOrdersService,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.loadPurchaseOrders();
    
    // Listen for route changes to refresh POs when navigating back from form
    this.subscription.add(
      this.route.queryParams.pipe(
        filter(params => params['refresh'] !== undefined)
      ).subscribe(() => {
        console.log('Route change detected, refreshing purchase orders...');
        this.refreshPurchaseOrders();
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadPurchaseOrders(): void {
    this.subscription.add(
      this.purchaseOrdersService.getAllPurchaseOrders().subscribe(pos => {
        this.purchaseOrders = pos;
        console.log('Purchase orders loaded:', pos);
      })
    );
  }

  refreshPurchaseOrders(): void {
    this.purchaseOrdersService.refreshPurchaseOrders();
    this.loadPurchaseOrders();
  }

  createNewPO(): void {
    console.log('Create new PO clicked');
    this.router.navigate(['/purchase-orders/new']);
  }

  editPO(po: PurchaseOrder): void {
    console.log('Edit PO clicked:', po);
    this.router.navigate(['/purchase-orders/edit', po.id]);
  }

  viewPO(po: PurchaseOrder): void {
    console.log('View PO clicked:', po);
    this.router.navigate(['/purchase-orders/view', po.id]);
  }

  deletePO(po: PurchaseOrder): void {
    if (confirm(`Are you sure you want to delete Purchase Order ${po.poNumber}?`)) {
      this.purchaseOrdersService.deletePurchaseOrder(po.id);
      this.toastService.success('Purchase Order deleted successfully!');
      console.log('PO deleted:', po.id);
    }
  }

  updatePOStatus(po: PurchaseOrder, newStatus: PurchaseOrder['status']): void {
    this.purchaseOrdersService.updatePOStatus(po.id, newStatus, 'Current User');
    this.toastService.success(`Purchase Order status updated to ${newStatus}!`);
    console.log('PO status updated:', po.id, newStatus);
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

  exportPOs(): void {
    console.log('Export POs clicked');
    // TODO: Implement export functionality
    this.toastService.info('Export functionality coming soon!');
  }

  getNextStatus(currentStatus: PurchaseOrder['status']): PurchaseOrder['status'][] {
    switch (currentStatus) {
      case 'DRAFT': return ['PENDING_APPROVAL', 'CANCELLED'];
      case 'PENDING_APPROVAL': return ['APPROVED', 'CANCELLED'];
      case 'APPROVED': return ['ORDERED', 'CANCELLED'];
      case 'ORDERED': return ['PARTIALLY_RECEIVED', 'RECEIVED'];
      case 'PARTIALLY_RECEIVED': return ['RECEIVED'];
      case 'RECEIVED': return [];
      case 'CANCELLED': return [];
      default: return [];
    }
  }

  canEdit(po: PurchaseOrder): boolean {
    return ['DRAFT', 'PENDING_APPROVAL'].includes(po.status);
  }

  canDelete(po: PurchaseOrder): boolean {
    return ['DRAFT'].includes(po.status);
  }

  getTotalValue(): number {
    return this.purchaseOrders.reduce((sum, po) => sum + po.grandTotal, 0);
  }

  getPendingApprovalCount(): number {
    return this.purchaseOrders.filter(po => po.status === 'PENDING_APPROVAL').length;
  }

  getApprovedCount(): number {
    return this.purchaseOrders.filter(po => po.status === 'APPROVED').length;
  }
}



