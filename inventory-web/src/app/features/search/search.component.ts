import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  template: `
    <div class="p-6 space-y-6">
      <!-- Header -->
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Search Results</h1>
          <p class="text-gray-600 dark:text-gray-400 mt-2">Results for "{{ searchQuery }}"</p>
        </div>
        
        <div class="flex space-x-3">
          <button 
            mat-stroked-button 
            (click)="goBack()"
            class="flex items-center space-x-2 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600"
          >
            <mat-icon>arrow_back</mat-icon>
            <span>Back</span>
          </button>
        </div>
      </div>

      <!-- Search Filters -->
      <mat-card class="p-4">
        <div class="flex flex-wrap gap-2">
          <button 
            *ngFor="let filter of searchFilters" 
            (click)="toggleFilter(filter)"
            class="px-3 py-1 rounded-full text-sm font-medium transition-colors cursor-pointer"
            [ngClass]="filter.selected ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'"
          >
            {{ filter.label }}
          </button>
        </div>
      </mat-card>

      <!-- Search Results -->
      <div class="space-y-4">
        <div *ngFor="let result of searchResults" class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <div class="flex items-start space-x-4">
            <div class="w-12 h-12 rounded-lg flex items-center justify-center" [ngClass]="'bg-' + result.color + '-100 dark:bg-' + result.color + '-900'">
              <mat-icon [ngClass]="'text-' + result.color + '-600 dark:text-' + result.color + '-400'">{{ result.icon }}</mat-icon>
            </div>
            
            <div class="flex-1">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white cursor-pointer hover:text-blue-600 dark:hover:text-blue-400" (click)="navigateToResult(result)">
                {{ result.title }}
              </h3>
              <p class="text-gray-600 dark:text-gray-400 mt-1">{{ result.description }}</p>
              <div class="flex items-center space-x-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
                <span>{{ result.type }}</span>
                <span>{{ result.date }}</span>
                <span>{{ result.location }}</span>
              </div>
            </div>
            
            <button 
              mat-icon-button 
              (click)="navigateToResult(result)"
              class="text-gray-400 hover:text-blue-500"
            >
              <mat-icon>arrow_forward</mat-icon>
            </button>
          </div>
        </div>
      </div>

      <!-- No Results -->
      <div *ngIf="searchResults.length === 0" class="text-center py-12">
        <mat-icon class="text-6xl text-gray-300 dark:text-gray-600 mb-4">search_off</mat-icon>
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">No results found</h3>
        <p class="text-gray-600 dark:text-gray-400 mb-4">Try adjusting your search terms or filters</p>
        <button 
          mat-raised-button 
          color="primary"
          (click)="goBack()"
          class="text-white"
        >
          Go Back
        </button>
      </div>
    </div>
  `,
  styles: []
})
export class SearchComponent implements OnInit {
  searchQuery = '';
  searchType = 'all';
  searchResults: any[] = [];
  searchFilters = [
    { label: 'All', selected: true, type: 'all' },
    { label: 'Inventory', selected: false, type: 'inventory' },
    { label: 'Orders', selected: false, type: 'orders' },
    { label: 'Customers', selected: false, type: 'customers' },
    { label: 'Suppliers', selected: false, type: 'suppliers' }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.searchQuery = params['q'] || '';
      this.searchType = params['type'] || 'all';
      this.performSearch();
    });
  }

  performSearch(): void {
    // Simulate search results based on query
    if (this.searchQuery.toLowerCase().includes('laptop')) {
      this.searchResults = [
        {
          icon: 'laptop',
          title: 'Laptop Charger',
          description: 'Universal laptop charger with multiple adapters',
          type: 'Inventory Item',
          date: '2 hours ago',
          location: 'Warehouse A',
          color: 'blue',
          route: '/inventory/items'
        },
        {
          icon: 'shopping_cart',
          title: 'Laptop Order #PO-2024-001',
          description: 'Purchase order for 50 laptop chargers',
          type: 'Purchase Order',
          date: '1 day ago',
          location: 'Supplier: TechCorp',
          color: 'green',
          route: '/purchase-orders'
        }
      ];
    } else if (this.searchQuery.toLowerCase().includes('customer')) {
      this.searchResults = [
        {
          icon: 'people',
          title: 'John Doe',
          description: 'Customer since 2023, 15 orders placed',
          type: 'Customer',
          date: 'Last order: 3 days ago',
          location: 'New York, NY',
          color: 'purple',
          route: '/customers'
        }
      ];
    } else {
      this.searchResults = [];
    }
  }

  toggleFilter(filter: any): void {
    this.searchFilters.forEach(f => f.selected = false);
    filter.selected = true;
    this.searchType = filter.type;
    this.performSearch();
  }

  navigateToResult(result: any): void {
    this.router.navigate([result.route]);
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}
