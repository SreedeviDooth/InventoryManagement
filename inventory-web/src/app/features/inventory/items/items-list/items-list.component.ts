import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { MatTooltipModule } from '@angular/material/tooltip';
import { HasRoleDirective } from '@/app/shared/directives/has-role.directive';
import { ItemsService, InventoryItem } from '../items.service';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatTooltipModule, HasRoleDirective],
  templateUrl: './items-list.component.html',
  styles: []
})
export class ItemsListComponent implements OnInit, OnDestroy {
  items: InventoryItem[] = [];
  displayedColumns: string[] = ['name', 'sku', 'category', 'quantity', 'cost', 'price', 'actions'];
  private subscription: Subscription = new Subscription();

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private itemsService: ItemsService
  ) {}

  ngOnInit(): void {
    this.loadItems();
    
    // Listen for route changes to refresh items when navigating back from form
    this.subscription.add(
      this.route.queryParams.pipe(
        filter(params => params['refresh'] !== undefined)
      ).subscribe(() => {
        console.log('Route change detected, refreshing items...');
        this.refreshItems();
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadItems(): void {
    this.subscription.add(
      this.itemsService.getAllItems().subscribe(items => {
        this.items = items;
        console.log('Items loaded:', items);
      })
    );
  }

  refreshItems(): void {
    this.itemsService.refreshItems();
    this.loadItems();
  }

  addNewItem(): void {
    console.log('Add new item clicked');
    this.router.navigate(['/inventory/items/new']);
  }

  editItem(item: InventoryItem): void {
    console.log('Edit item clicked:', item);
    // TODO: Implement edit functionality
    // this.router.navigate(['/inventory/items/edit', item.id]);
  }

  deleteItem(id: string): void {
    if (confirm('Are you sure you want to delete this item?')) {
      this.itemsService.deleteItem(id);
      console.log('Item deleted:', id);
    }
  }

  getQuantityClass(quantity: number): string {
    if (quantity === 0) return 'text-red-600 font-semibold';
    if (quantity <= 10) return 'text-yellow-600 font-semibold';
    return 'text-green-600';
  }

  exportItems(): void {
    console.log('Export items clicked');
    // TODO: Implement export functionality
  }
}
