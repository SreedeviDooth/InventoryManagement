import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface PurchaseOrderItem {
  id: string;
  itemId: string;
  itemName: string;
  sku: string;
  quantity: number;
  unitCost: number;
  totalCost: number;
  description?: string;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplierId: string;
  supplierName: string;
  supplierEmail: string;
  supplierPhone: string;
  orderDate: Date;
  expectedDeliveryDate: Date;
  status: 'DRAFT' | 'PENDING_APPROVAL' | 'APPROVED' | 'ORDERED' | 'PARTIALLY_RECEIVED' | 'RECEIVED' | 'CANCELLED';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  totalAmount: number;
  taxAmount: number;
  shippingAmount: number;
  grandTotal: number;
  notes?: string;
  items: PurchaseOrderItem[];
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  approvedBy?: string;
  approvedAt?: Date;
  orderedAt?: Date;
  receivedAt?: Date;
}

export interface PurchaseOrderFormData {
  supplierId: string;
  supplierName: string;
  supplierEmail: string;
  supplierPhone: string;
  expectedDeliveryDate: Date;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  notes?: string;
  items: Omit<PurchaseOrderItem, 'id' | 'totalCost'>[];
}

@Injectable({
  providedIn: 'root'
})
export class PurchaseOrdersService {
  private purchaseOrdersSubject = new BehaviorSubject<PurchaseOrder[]>([]);
  public purchaseOrders$ = this.purchaseOrdersSubject.asObservable();

  constructor() {
    this.initializeSampleData();
  }

  private initializeSampleData(): void {
    const samplePOs: PurchaseOrder[] = [
      {
        id: '1',
        poNumber: 'PO-2024-001',
        supplierId: 'SUP-001',
        supplierName: 'Tech Supplies Co.',
        supplierEmail: 'orders@techsupplies.com',
        supplierPhone: '+1-555-0123',
        orderDate: new Date('2024-08-25'),
        expectedDeliveryDate: new Date('2024-09-05'),
        status: 'APPROVED',
        priority: 'HIGH',
        totalAmount: 1250.00,
        taxAmount: 125.00,
        shippingAmount: 50.00,
        grandTotal: 1425.00,
        notes: 'Urgent order for office supplies',
        items: [
          {
            id: '1',
            itemId: 'ITEM-001',
            itemName: 'Laptop Chargers',
            sku: 'LAP-CHRG-001',
            quantity: 10,
            unitCost: 25.00,
            totalCost: 250.00,
            description: 'Universal laptop chargers'
          },
          {
            id: '2',
            itemId: 'ITEM-002',
            itemName: 'Wireless Mice',
            sku: 'MOUSE-WL-002',
            quantity: 20,
            unitCost: 15.00,
            totalCost: 300.00,
            description: 'Ergonomic wireless mice'
          },
          {
            id: '3',
            itemId: 'ITEM-003',
            itemName: 'USB Cables',
            sku: 'CABLE-USB-003',
            quantity: 50,
            unitCost: 5.00,
            totalCost: 250.00,
            description: 'High-quality USB-C cables'
          },
          {
            id: '4',
            itemId: 'ITEM-004',
            itemName: 'Office Chairs',
            sku: 'CHAIR-OFF-004',
            quantity: 5,
            unitCost: 150.00,
            totalCost: 750.00,
            description: 'Ergonomic office chairs'
          }
        ],
        createdBy: 'John Doe',
        createdAt: new Date('2024-08-25'),
        updatedAt: new Date('2024-08-25'),
        approvedBy: 'Jane Smith',
        approvedAt: new Date('2024-08-26')
      },
      {
        id: '2',
        poNumber: 'PO-2024-002',
        supplierId: 'SUP-002',
        supplierName: 'Office Depot',
        supplierEmail: 'orders@officedepot.com',
        supplierPhone: '+1-555-0456',
        orderDate: new Date('2024-08-20'),
        expectedDeliveryDate: new Date('2024-08-30'),
        status: 'ORDERED',
        priority: 'MEDIUM',
        totalAmount: 450.00,
        taxAmount: 45.00,
        shippingAmount: 25.00,
        grandTotal: 520.00,
        notes: 'Regular monthly supplies',
        items: [
          {
            id: '5',
            itemId: 'ITEM-005',
            itemName: 'Printer Paper',
            sku: 'PAPER-A4-005',
            quantity: 100,
            unitCost: 2.50,
            totalCost: 250.00,
            description: 'A4 printer paper, 80gsm'
          },
          {
            id: '6',
            itemId: 'ITEM-006',
            itemName: 'Ink Cartridges',
            sku: 'INK-BLK-006',
            quantity: 10,
            unitCost: 20.00,
            totalCost: 200.00,
            description: 'Black ink cartridges for HP printers'
          }
        ],
        createdBy: 'John Doe',
        createdAt: new Date('2024-08-20'),
        updatedAt: new Date('2024-08-20'),
        approvedBy: 'Jane Smith',
        approvedAt: new Date('2024-08-21'),
        orderedAt: new Date('2024-08-22')
      },
      {
        id: '3',
        poNumber: 'PO-2024-003',
        supplierId: 'SUP-003',
        supplierName: 'Network Solutions',
        supplierEmail: 'sales@networksolutions.com',
        supplierPhone: '+1-555-0789',
        orderDate: new Date('2024-08-15'),
        expectedDeliveryDate: new Date('2024-09-15'),
        status: 'DRAFT',
        priority: 'LOW',
        totalAmount: 3200.00,
        taxAmount: 320.00,
        shippingAmount: 100.00,
        grandTotal: 3620.00,
        notes: 'Network infrastructure upgrade',
        items: [
          {
            id: '7',
            itemId: 'ITEM-007',
            itemName: 'Network Switches',
            sku: 'SWITCH-24P-007',
            quantity: 2,
            unitCost: 800.00,
            totalCost: 1600.00,
            description: '24-port managed network switches'
          },
          {
            id: '8',
            itemId: 'ITEM-008',
            itemName: 'Cat6 Cables',
            sku: 'CABLE-CAT6-008',
            quantity: 1000,
            unitCost: 1.60,
            totalCost: 1600.00,
            description: 'Cat6 Ethernet cables, 100m each'
          }
        ],
        createdBy: 'John Doe',
        createdAt: new Date('2024-08-15'),
        updatedAt: new Date('2024-08-15')
      }
    ];
    
    this.purchaseOrdersSubject.next(samplePOs);
  }

  getAllPurchaseOrders(): Observable<PurchaseOrder[]> {
    return this.purchaseOrders$;
  }

  getPurchaseOrderById(id: string): PurchaseOrder | undefined {
    return this.purchaseOrdersSubject.value.find(po => po.id === id);
  }

  createPurchaseOrder(poData: PurchaseOrderFormData): void {
    const newPO: PurchaseOrder = {
      id: this.generateId(),
      poNumber: this.generatePONumber(),
      supplierId: poData.supplierId,
      supplierName: poData.supplierName,
      supplierEmail: poData.supplierEmail,
      supplierPhone: poData.supplierPhone,
      orderDate: new Date(),
      expectedDeliveryDate: poData.expectedDeliveryDate,
      status: 'DRAFT',
      priority: poData.priority,
      totalAmount: this.calculateTotalAmount(poData.items as PurchaseOrderItem[]),
      taxAmount: this.calculateTaxAmount(poData.items as PurchaseOrderItem[]),
      shippingAmount: 0,
      grandTotal: this.calculateGrandTotal(poData.items as PurchaseOrderItem[]),
      notes: poData.notes,
      items: poData.items.map(item => ({
        ...item,
        id: this.generateId(),
        totalCost: item.quantity * item.unitCost
      })),
      createdBy: 'Current User', // TODO: Get from auth service
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const currentPOs = this.purchaseOrdersSubject.value;
    this.purchaseOrdersSubject.next([...currentPOs, newPO]);
  }

  updatePurchaseOrder(id: string, updates: Partial<PurchaseOrder>): void {
    const currentPOs = this.purchaseOrdersSubject.value;
    const updatedPOs = currentPOs.map(po => 
      po.id === id 
        ? { ...po, ...updates, updatedAt: new Date() }
        : po
    );
    this.purchaseOrdersSubject.next(updatedPOs);
  }

  deletePurchaseOrder(id: string): void {
    const currentPOs = this.purchaseOrdersSubject.value;
    const filteredPOs = currentPOs.filter(po => po.id !== id);
    this.purchaseOrdersSubject.next(filteredPOs);
  }

  updatePOStatus(id: string, status: PurchaseOrder['status'], userId?: string): void {
    const currentPOs = this.purchaseOrdersSubject.value;
    const updatedPOs = currentPOs.map(po => {
      if (po.id === id) {
        const updates: Partial<PurchaseOrder> = {
          status,
          updatedAt: new Date()
        };

        // Add timestamps based on status
        switch (status) {
          case 'APPROVED':
            updates.approvedBy = userId;
            updates.approvedAt = new Date();
            break;
          case 'ORDERED':
            updates.orderedAt = new Date();
            break;
          case 'RECEIVED':
            updates.receivedAt = new Date();
            break;
        }

        return { ...po, ...updates };
      }
      return po;
    });
    
    this.purchaseOrdersSubject.next(updatedPOs);
  }

  private calculateTotalAmount(items: PurchaseOrderItem[]): number {
    return items.reduce((total, item) => total + (item.quantity * item.unitCost), 0);
  }

  private calculateTaxAmount(items: PurchaseOrderItem[]): number {
    const total = this.calculateTotalAmount(items);
    return total * 0.1; // 10% tax rate
  }

  private calculateGrandTotal(items: PurchaseOrderItem[]): number {
    const total = this.calculateTotalAmount(items);
    const tax = this.calculateTaxAmount(items);
    return total + tax;
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  private generatePONumber(): string {
    const year = new Date().getFullYear();
    const currentPOs = this.purchaseOrdersSubject.value;
    const poCount = currentPOs.length + 1;
    return `PO-${year}-${poCount.toString().padStart(3, '0')}`;
  }

  refreshPurchaseOrders(): void {
    this.purchaseOrdersSubject.next([...this.purchaseOrdersSubject.value]);
  }
}
