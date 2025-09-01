import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  cost: number;
  price: number;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class ItemsService {
  private itemsSubject = new BehaviorSubject<InventoryItem[]>([]);
  public items$ = this.itemsSubject.asObservable();

  constructor() {
    // Initialize with some sample data
    this.initializeSampleData();
  }

  private initializeSampleData(): void {
    const sampleItems: InventoryItem[] = [
      {
        id: '1',
        name: 'Laptop Charger',
        sku: 'LAP-CHRG-001',
        category: 'Electronics',
        quantity: 25,
        cost: 15.50,
        price: 29.99,
        description: 'Universal laptop charger with multiple adapters',
        createdAt: new Date('2024-08-20'),
        updatedAt: new Date('2024-08-20')
      },
      {
        id: '2',
        name: 'Wireless Mouse',
        sku: 'MOUSE-WL-002',
        category: 'Electronics',
        quantity: 8,
        cost: 8.75,
        price: 19.99,
        description: 'Ergonomic wireless mouse with long battery life',
        createdAt: new Date('2024-08-18'),
        updatedAt: new Date('2024-08-18')
      },
      {
        id: '3',
        name: 'USB Cable',
        sku: 'CABLE-USB-003',
        category: 'Cables',
        quantity: 50,
        cost: 2.25,
        price: 4.99,
        description: 'High-quality USB-C to USB-A cable',
        createdAt: new Date('2024-08-15'),
        updatedAt: new Date('2024-08-15')
      }
    ];
    
    this.itemsSubject.next(sampleItems);
  }

  getAllItems(): Observable<InventoryItem[]> {
    return this.items$;
  }

  addItem(item: Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt'>): void {
    const newItem: InventoryItem = {
      ...item,
      id: this.generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const currentItems = this.itemsSubject.value;
    this.itemsSubject.next([...currentItems, newItem]);
  }

  updateItem(id: string, updates: Partial<InventoryItem>): void {
    const currentItems = this.itemsSubject.value;
    const updatedItems = currentItems.map(item => 
      item.id === id 
        ? { ...item, ...updates, updatedAt: new Date() }
        : item
    );
    this.itemsSubject.next(updatedItems);
  }

  deleteItem(id: string): void {
    const currentItems = this.itemsSubject.value;
    const filteredItems = currentItems.filter(item => item.id !== id);
    this.itemsSubject.next(filteredItems);
  }

  getItemById(id: string): InventoryItem | undefined {
    return this.itemsSubject.value.find(item => item.id === id);
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  refreshItems(): void {
    // This method can be used to refresh data from an API
    // For now, we'll just re-emit the current data
    this.itemsSubject.next([...this.itemsSubject.value]);
  }
}
