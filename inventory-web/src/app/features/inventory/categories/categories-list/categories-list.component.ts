import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { HasRoleDirective } from '@/app/shared/directives/has-role.directive';

interface Category {
  id: string;
  name: string;
  description: string;
  itemCount: number;
  color: string;
}

@Component({
  selector: 'app-categories-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatChipsModule, HasRoleDirective],
  template: `
    <div class="p-6 space-y-6">
      <!-- Header -->
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Categories</h1>
          <p class="text-gray-600 dark:text-gray-400 mt-2">Manage your inventory categories</p>
        </div>
        
        <div class="flex space-x-3">
          <button 
            mat-raised-button 
            color="primary" 
            class="flex items-center space-x-2"
            (click)="addNewCategory()"
            *hasRole="['ADMIN','MANAGER']"
          >
            <mat-icon>add</mat-icon>
            <span>Add Category</span>
          </button>
        </div>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Categories</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ totalCategories() }}</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-blue-600 dark:text-blue-400">category</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Items</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ totalItems() }}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-green-600 dark:text-green-400">inventory</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Most Popular</p>
              <p class="text-lg font-bold text-gray-900 dark:text-white">{{ mostPopularCategory() }}</p>
            </div>
            <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-purple-600 dark:text-purple-400">star</mat-icon>
            </div>
          </div>
        </div>
      </div>

      <!-- Categories Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <mat-card 
          *ngFor="let category of categories()" 
          class="hover:shadow-lg transition-shadow cursor-pointer"
          (click)="viewCategory(category)"
        >
          <mat-card-content class="p-6">
            <div class="flex items-center justify-between mb-4">
              <div class="w-12 h-12 rounded-lg flex items-center justify-center" [style.background-color]="category.color + '20'">
                <mat-icon [style.color]="category.color">{{ getCategoryIcon(category.name) }}</mat-icon>
              </div>
              <mat-chip class="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                {{ category.itemCount }} items
              </mat-chip>
            </div>
            
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">{{ category.name }}</h3>
            <p class="text-gray-600 dark:text-gray-400 text-sm mb-4">{{ category.description }}</p>
            
            <div class="flex space-x-2">
              <button 
                mat-stroked-button 
                size="small"
                (click)="editCategory(category); $event.stopPropagation()"
                *hasRole="['ADMIN','MANAGER']"
              >
                <mat-icon class="text-sm">edit</mat-icon>
                Edit
              </button>
              <button 
                mat-stroked-button 
                size="small"
                (click)="viewItems(category); $event.stopPropagation()"
              >
                <mat-icon class="text-sm">visibility</mat-icon>
                View Items
              </button>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: []
})
export class CategoriesListComponent implements OnInit {
  categories = signal<Category[]>([]);
  totalCategories = signal(0);
  totalItems = signal(0);
  mostPopularCategory = signal('');

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  private loadCategories(): void {
    const mockCategories: Category[] = [
      {
        id: '1',
        name: 'Electronics',
        description: 'Electronic devices and components',
        itemCount: 45,
        color: '#3B82F6'
      },
      {
        id: '2',
        name: 'Office Supplies',
        description: 'Office equipment and stationery',
        itemCount: 32,
        color: '#10B981'
      },
      {
        id: '3',
        name: 'Tools',
        description: 'Hand tools and equipment',
        itemCount: 28,
        color: '#F59E0B'
      },
      {
        id: '4',
        name: 'Cables',
        description: 'Various types of cables and connectors',
        itemCount: 15,
        color: '#8B5CF6'
      },
      {
        id: '5',
        name: 'Furniture',
        description: 'Office furniture and fixtures',
        itemCount: 12,
        color: '#EF4444'
      }
    ];

    this.categories.set(mockCategories);
    this.updateStats();
  }

  private updateStats(): void {
    const cats = this.categories();
    this.totalCategories.set(cats.length);
    this.totalItems.set(cats.reduce((sum, cat) => sum + cat.itemCount, 0));
    
    const mostPopular = cats.reduce((prev, current) => 
      (prev.itemCount > current.itemCount) ? prev : current
    );
    this.mostPopularCategory.set(mostPopular.name);
  }

  getCategoryIcon(categoryName: string): string {
    const iconMap: { [key: string]: string } = {
      'Electronics': 'devices',
      'Office Supplies': 'business_center',
      'Tools': 'build',
      'Cables': 'cable',
      'Furniture': 'chair'
    };
    return iconMap[categoryName] || 'category';
  }

  addNewCategory(): void {
    console.log('Add new category clicked');
  }

  viewCategory(category: Category): void {
    console.log('View category:', category);
  }

  editCategory(category: Category): void {
    console.log('Edit category:', category);
  }

  viewItems(category: Category): void {
    console.log('View items for category:', category);
    this.router.navigate(['/inventory/items'], { queryParams: { category: category.name } });
  }
}






