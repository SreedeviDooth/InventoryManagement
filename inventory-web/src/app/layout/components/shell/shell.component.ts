import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, RouterModule } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatBadgeModule } from '@angular/material/badge';
import { AuthService, User } from '@core/services/auth.service';
import { ThemeService } from '@core/services/theme.service';
import { ToastService } from '@shared/services/toast.service';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';

interface NavigationItem {
  label: string;
  icon: string;
  route: string;
  roles?: string[];
  children?: NavigationItem[];
}

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'info' | 'warning' | 'error' | 'success';
  read: boolean;
}

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterModule,
    MatSidenavModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatMenuModule,
    MatDividerModule,
    MatBadgeModule,
    MatTooltipModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule
  ],
  template: `
    <mat-sidenav-container class="h-screen">
      <!-- Sidebar -->
      <mat-sidenav #sidenav mode="side" opened class="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
        <div class="p-6">
          <div class="flex items-center space-x-3">
            <div class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <mat-icon class="text-white">inventory</mat-icon>
            </div>
            <div>
              <h1 class="text-xl font-bold text-gray-900 dark:text-white">Inventory</h1>
              <p class="text-sm text-gray-500 dark:text-gray-400">Management System</p>
            </div>
          </div>
        </div>

        <mat-divider></mat-divider>

        <mat-nav-list class="px-4">
          <ng-container *ngFor="let item of navigationItems">
            <ng-container *ngIf="!item.roles || hasRole(item.roles)">
              <!-- Main navigation item -->
              <a mat-list-item 
                 [routerLink]="item.children ? null : item.route" 
                 routerLinkActive="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                 [class.expanded]="item.children && isExpanded(item)"
                 class="mb-1 rounded-lg transition-colors"
                 (click)="item.children ? toggleExpanded(item) : null">
                <mat-icon matListItemIcon class="text-gray-500 dark:text-gray-400">{{ item.icon }}</mat-icon>
                <span matListItemTitle>{{ item.label }}</span>
                <mat-icon *ngIf="item.children" class="ml-auto transition-transform duration-200" 
                         [class.rotate-90]="isExpanded(item)">
                  chevron_right
                </mat-icon>
              </a>
              
              <!-- Sub-navigation items -->
              <div *ngIf="item.children && isExpanded(item)" class="ml-6 space-y-1">
                <a mat-list-item 
                   *ngFor="let child of item.children"
                   [routerLink]="child.route" 
                   routerLinkActive="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                   class="mb-1 rounded-lg transition-colors text-sm">
                  <mat-icon matListItemIcon class="text-gray-400 dark:text-gray-500 text-sm">{{ child.icon }}</mat-icon>
                  <span matListItemTitle>{{ child.label }}</span>
                </a>
              </div>
            </ng-container>
          </ng-container>
        </mat-nav-list>
      </mat-sidenav>

      <!-- Main content -->
      <mat-sidenav-content class="bg-gray-50 dark:bg-gray-900">
        <!-- Top toolbar -->
        <mat-toolbar class="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-3">
          <!-- Left section: Menu toggle and breadcrumb -->
          <div class="flex items-center space-x-4 min-w-0">
            <button mat-icon-button (click)="sidenav.toggle()" class="lg:hidden flex-shrink-0">
              <mat-icon>menu</mat-icon>
            </button>
            
            <!-- Breadcrumb -->
            <div class="hidden md:flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <mat-icon class="text-gray-400">home</mat-icon>
              <span>/</span>
              <span class="font-medium text-gray-700 dark:text-gray-300">{{ getCurrentPageTitle() }}</span>
            </div>
          </div>

          <!-- Center section: Search bar -->
          <div class="flex-1 flex justify-center px-4">
            <div class="relative w-full max-w-md">
              <input 
                type="text" 
                placeholder="Search inventory, orders, customers..." 
                [(ngModel)]="searchQuery"
                (input)="onSearchInput()"
                (keyup.enter)="performSearch()"

                class="w-full px-4 py-2 pl-12 pr-4 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200"
              >
              <mat-icon class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">search</mat-icon>
              <button 
                *ngIf="searchQuery" 
                (click)="clearSearch()"
                class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <mat-icon>close</mat-icon>
              </button>
              

            </div>
          </div>

          <!-- Right section: Actions and user menu -->
          <div class="flex items-center space-x-2 min-w-0">
            <!-- Quick Actions -->
            <div class="hidden lg:flex items-center space-x-1">
              <button 
                mat-icon-button 
                (click)="showQuickAddMenu()"
                class="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-700 dark:hover:text-blue-300 transition-all duration-200 hover:scale-110"
                matTooltip="Quick Add"
              >
                <mat-icon class="text-lg">add_box</mat-icon>
              </button>
              
              <button 
                mat-icon-button 
                (click)="refreshCurrentPage()"
                class="text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 hover:scale-105"
                matTooltip="Refresh"
              >
                <mat-icon>refresh</mat-icon>
              </button>

              <button 
                mat-icon-button 
                (click)="showHelp()"
                class="text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 hover:text-green-700 dark:hover:text-green-300 transition-all duration-200 hover:scale-105"
                matTooltip="Help"
              >
                <mat-icon>help</mat-icon>
              </button>

              <button 
                mat-icon-button 
                (click)="showSettings()"
                class="text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-700 dark:hover:text-purple-300 transition-all duration-200 hover:scale-105"
                matTooltip="Settings"
              >
                <mat-icon>settings</mat-icon>
              </button>
            </div>

            <!-- Theme toggle -->
            <button 
              mat-icon-button 
              (click)="toggleTheme()" 
              class="text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              matTooltip="{{ currentTheme() === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode' }}"
            >
              <mat-icon>{{ currentTheme() === 'dark' ? 'light_mode' : 'dark_mode' }}</mat-icon>
            </button>

            <!-- Notifications -->
            <button 
              mat-icon-button 
              [matMenuTriggerFor]="notificationMenu" 
              class="text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 relative"
              matTooltip="Notifications"
            >
              <mat-icon [matBadge]="notificationCount()" matBadgeColor="warn">notifications</mat-icon>
              <div 
                *ngIf="notificationCount() > 0" 
                class="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"
              ></div>
            </button>

            <!-- User menu -->
            <button 
              mat-button 
              [matMenuTriggerFor]="userMenu" 
              class="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 hover:shadow-md"
              matTooltip="User Menu"
            >
              <div class="relative">
                <div class="w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-all duration-200" [ngClass]="'bg-gradient-to-br ' + getUserIconColor()">
                  <mat-icon class="text-white text-sm">{{ getUserIcon() }}</mat-icon>
                </div>
                <!-- Online status indicator -->
                <div class="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full"></div>
              </div>
              <div class="hidden lg:block text-left">
                <div class="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {{ currentUser()?.first_name }} {{ currentUser()?.last_name }}
                </div>
                <div class="text-xs text-gray-500 dark:text-gray-400">
                  {{ getCurrentUserRole() }}
                </div>
              </div>
              <mat-icon class="text-gray-400 transition-transform duration-200 group-hover:rotate-180">expand_more</mat-icon>
            </button>
          </div>
        </mat-toolbar>

        <!-- Page content -->
        <div class="p-6">
          <router-outlet></router-outlet>
        </div>
      </mat-sidenav-content>
    </mat-sidenav-container>

    <!-- Notification menu -->
    <mat-menu #notificationMenu="matMenu" class="w-80">
      <div class="p-4 border-b border-gray-200 dark:border-gray-700">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Notifications</h3>
          <button 
            mat-raised-button 
            color="primary" 
            class="text-sm"
            (click)="markAllNotificationsAsRead()"
          >
            Mark all read
          </button>
        </div>
      </div>
      
      <div class="max-h-96 overflow-y-auto">
        <div *ngIf="notifications().length === 0" class="p-4 text-center text-gray-500 dark:text-gray-400">
          <mat-icon class="text-4xl text-gray-300 dark:text-gray-600 mb-2">notifications_none</mat-icon>
          <p>No new notifications</p>
        </div>
        
        <div *ngFor="let notification of notifications()" class="p-4 border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors">
          <div class="flex items-start space-x-3">
            <div class="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-900 dark:text-white">{{ notification.title }}</p>
              <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">{{ notification.message }}</p>
              <p class="text-xs text-gray-500 dark:text-gray-500 mt-2">{{ notification.time }}</p>
            </div>
            <button 
              mat-icon-button 
              (click)="markNotificationAsRead(notification.id)"
              class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <mat-icon>close</mat-icon>
            </button>
          </div>
        </div>
      </div>
      
      <div class="p-4 border-t border-gray-200 dark:border-gray-700">
        <button 
          mat-raised-button 
          color="primary" 
          class="w-full"
          (click)="viewAllNotifications()"
        >
          View All Notifications
        </button>
      </div>
    </mat-menu>

    <!-- User menu -->
    <mat-menu #userMenu="matMenu" class="w-64">
      <div class="p-4 border-b border-gray-200 dark:border-gray-700">
        <div class="flex items-center space-x-3">
          <div class="w-12 h-12 rounded-full flex items-center justify-center shadow-sm" [ngClass]="'bg-gradient-to-br ' + getUserIconColor()">
            <mat-icon class="text-white text-lg">{{ getUserIcon() }}</mat-icon>
          </div>
          <div>
            <div class="text-sm font-medium text-gray-900 dark:text-white">
              {{ currentUser()?.first_name }} {{ currentUser()?.last_name }}
            </div>
            <div class="text-xs text-gray-500 dark:text-gray-400">
              {{ currentUser()?.email }}
            </div>
            <div class="text-xs text-blue-600 dark:text-blue-400 font-medium mt-1">
              {{ getCurrentUserRole() }}
            </div>
          </div>
        </div>
      </div>
      
      <div class="py-2">
        <button mat-menu-item (click)="navigateToProfile()" class="flex items-center space-x-3">
          <mat-icon class="text-gray-500">person</mat-icon>
          <span>My Profile</span>
        </button>
        
        <button mat-menu-item (click)="navigateToSettings()" class="flex items-center space-x-3">
          <mat-icon class="text-gray-500">settings</mat-icon>
          <span>Settings</span>
        </button>
        
        <button mat-menu-item (click)="navigateToHelp()" class="flex items-center space-x-3">
          <mat-icon class="text-gray-500">help</mat-icon>
          <span>Help & Support</span>
        </button>
        
        <button mat-menu-item (click)="navigateToAbout()" class="flex items-center space-x-3">
          <mat-icon class="text-gray-500">info</mat-icon>
          <span>About</span>
        </button>
      </div>
      
      <mat-divider></mat-divider>
      
      <div class="py-2">
        <button mat-menu-item (click)="logout()" class="flex items-center space-x-3 text-red-600 dark:text-red-400">
          <mat-icon class="text-red-500">logout</mat-icon>
          <span>Sign out</span>
        </button>
      </div>
    </mat-menu>

    <!-- Quick Actions Menu -->
    <mat-menu #quickAddMenu="matMenu" class="w-64">
      <div class="p-4 border-b border-gray-200 dark:border-gray-700">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Quick Actions</h3>
        <p class="text-sm text-gray-500 dark:text-gray-400">Add new items quickly</p>
      </div>
      
      <div class="py-2">
        <button mat-menu-item (click)="quickAddItem()" class="flex items-center space-x-3">
          <mat-icon class="text-blue-500">inventory</mat-icon>
          <span>New Inventory Item</span>
        </button>
        
        <button mat-menu-item (click)="quickAddOrder()" class="flex items-center space-x-3">
          <mat-icon class="text-green-500">shopping_cart</mat-icon>
          <span>New Purchase Order</span>
        </button>
        
        <button mat-menu-item (click)="quickAddCustomer()" class="flex items-center space-x-3">
          <mat-icon class="text-purple-500">person_add</mat-icon>
          <span>New Customer</span>
        </button>
        
        <button mat-menu-item (click)="quickAddSupplier()" class="flex items-center space-x-3">
          <mat-icon class="text-orange-500">business</mat-icon>
          <span>New Supplier</span>
        </button>
      </div>
      
      <mat-divider></mat-divider>
      
      <div class="py-2">
        <button mat-menu-item (click)="quickAddCategory()" class="flex items-center space-x-3">
          <mat-icon class="text-indigo-500">folder</mat-icon>
          <span>New Category</span>
        </button>
        
        <button mat-menu-item (click)="quickAddWarehouse()" class="flex items-center space-x-3">
          <mat-icon class="text-teal-500">warehouse</mat-icon>
          <span>New Warehouse</span>
        </button>
      </div>
    </mat-menu>
  `,
  styles: []
})
export class ShellComponent {
  currentUser = signal<User | null>(null);
  currentTheme = signal<'light' | 'dark'>('light');
  notificationCount = signal(0);
  searchQuery = '';
  notifications = signal<Notification[]>([]);
  expandedItems = signal<Set<string>>(new Set());

  navigationItems: NavigationItem[] = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { label: 'Inventory', icon: 'inventory', route: '/inventory' },
    { label: 'Purchase Orders', icon: 'shopping_cart', route: '/purchase-orders' },
    { label: 'Sales Orders', icon: 'receipt', route: '/sales-orders' },
    { label: 'Returns', icon: 'assignment_return', route: '/returns' },
    { label: 'Suppliers', icon: 'business', route: '/suppliers' },
    { label: 'Customers', icon: 'people', route: '/customers' },
    { label: 'Warehouses', icon: 'warehouse', route: '/warehouses' },
    { label: 'Reports', icon: 'assessment', route: '/reports' },
    { label: 'Financial', icon: 'account_balance', route: '/financial' },
    { label: 'Lease Agreements', icon: 'description', route: '/lease-agreements' },
    { 
      label: 'Settings', 
      icon: 'settings', 
      route: '/settings',
      roles: ['ADMIN', 'MANAGER']
    }
  ];

  constructor(
    private authService: AuthService,
    private themeService: ThemeService,
    private router: Router,
    private toastService: ToastService
  ) {
    this.authService.user$.subscribe(user => {
      this.currentUser.set(user);
      if (user) {
        console.log('Current user:', user);
        console.log('User roles:', user.roles);
        console.log('Has ADMIN role:', this.authService.hasRole('ADMIN'));
        console.log('Has any required role:', this.authService.hasAnyRole(['ADMIN', 'MANAGER', 'CLERK', 'VIEWER']));
      } else {
        console.log('No user logged in');
      }
    });

    this.themeService.theme$.subscribe(theme => {
      this.currentTheme.set(theme);
    });

    // Initialize with sample notifications
    this.initializeNotifications();
    
    // No default expansion needed
    this.expandedItems.set(new Set([]));
    
    // Setup keyboard shortcuts
    this.setupKeyboardShortcuts();
  }

  private initializeNotifications(): void {
    const sampleNotifications: Notification[] = [
      {
        id: '1',
        title: 'Low Stock Alert',
        message: 'Laptop charger stock is below reorder point',
        time: '2 minutes ago',
        type: 'warning',
        read: false
      },
      {
        id: '2',
        title: 'New Order Received',
        message: 'Sales order #SO-2024-016 has been created',
        time: '15 minutes ago',
        type: 'info',
        read: false
      },
      {
        id: '3',
        title: 'System Update',
        message: 'Inventory system will be updated tonight at 2 AM',
        time: '1 hour ago',
        type: 'info',
        read: true
      }
    ];
    
    this.notifications.set(sampleNotifications);
    this.updateNotificationCount();
  }

  private updateNotificationCount(): void {
    const unreadCount = this.notifications().filter(n => !n.read).length;
    this.notificationCount.set(unreadCount);
  }

  hasRole(roles: string[]): boolean {
    return this.authService.hasAnyRole(roles);
  }

  isExpanded(item: NavigationItem): boolean {
    return this.expandedItems().has(item.label);
  }

  toggleExpanded(item: NavigationItem): void {
    const currentExpanded = this.expandedItems();
    if (currentExpanded.has(item.label)) {
      currentExpanded.delete(item.label);
    } else {
      currentExpanded.add(item.label);
    }
    this.expandedItems.set(new Set(currentExpanded));
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  getUserInitials(): string {
    const user = this.currentUser();
    if (!user) return '?';
    return `${user.first_name.charAt(0)}${user.last_name.charAt(0)}`.toUpperCase();
  }

  getUserIcon(): string {
    const user = this.currentUser();
    if (!user) return 'person';
    
    // Return different icons based on user role
    if (user.roles.includes('admin')) {
      return 'admin_panel_settings';
    } else if (user.roles.includes('manager')) {
      return 'manage_accounts';
    } else if (user.roles.includes('supervisor')) {
      return 'supervisor_account';
    } else {
      return 'person';
    }
  }

  getUserIconColor(): string {
    const user = this.currentUser();
    if (!user) return 'from-blue-500 to-blue-600';
    
    // Return different gradient colors based on user role
    if (user.roles.includes('admin')) {
      return 'from-red-500 to-red-600';
    } else if (user.roles.includes('manager')) {
      return 'from-purple-500 to-purple-600';
    } else if (user.roles.includes('supervisor')) {
      return 'from-green-500 to-green-600';
    } else {
      return 'from-blue-500 to-blue-600';
    }
  }

  navigateToProfile(): void {
    this.router.navigate(['/settings/profile']);
  }

  navigateToSettings(): void {
    this.router.navigate(['/settings']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
    this.toastService.success('Logged out successfully');
  }

  getCurrentPageTitle(): string {
    const currentRoute = this.router.url;
    const item = this.navigationItems.find(navItem => navItem.route === currentRoute);
    return item ? item.label : 'Dashboard';
  }

  getCurrentUserRole(): string {
    const user = this.currentUser();
    if (!user) return 'N/A';
    const roles = user.roles || [];
    return roles.length > 0 ? roles.join(', ') : 'User';
  }

  showQuickAddMenu(): void {
    // The menu will be shown automatically by the matMenuTriggerFor directive
  }

  quickAddItem(): void {
    this.toastService.info('Navigating to add new inventory item...');
    this.router.navigate(['/inventory/items/new']);
  }

  quickAddOrder(): void {
    this.toastService.info('Navigating to create new purchase order...');
    this.router.navigate(['/purchase-orders/new']);
  }

  quickAddCustomer(): void {
    this.toastService.info('Navigating to add new customer...');
    this.router.navigate(['/customers/new']);
  }

  quickAddSupplier(): void {
    this.toastService.info('Navigating to add new supplier...');
    this.router.navigate(['/suppliers/new']);
  }

  quickAddCategory(): void {
    this.toastService.info('Navigating to add new category...');
    this.router.navigate(['/inventory/categories/new']);
  }

  quickAddWarehouse(): void {
    this.toastService.info('Navigating to add new warehouse...');
    this.router.navigate(['/warehouses/new']);
  }

  refreshCurrentPage(): void {
    console.log('Dashboard refreshed');
    // Reload the current page data
    window.location.reload();
  }

  onSearchInput(): void {
    // Real-time search input handling
    if (this.searchQuery.trim().length >= 2) {
      console.log('Search input:', this.searchQuery);
    }
  }

  performSearch(): void {
    if (this.searchQuery.trim()) {
      this.toastService.info(`Searching for: "${this.searchQuery}"`);
      
      // Navigate to search results page with query parameter
      this.router.navigate(['/search'], { 
        queryParams: { 
          q: this.searchQuery.trim(),
          type: 'all' // Search across all entities
        }
      });
    } else {
      this.toastService.warning('Please enter a search term');
    }
  }

  clearSearch(): void {
    this.searchQuery = '';
  }

  markNotificationAsRead(id: string): void {
    this.notifications.update(notifications => 
      notifications.map(notification => 
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
    this.updateNotificationCount();
  }

  markAllNotificationsAsRead(): void {
    this.notifications.update(notifications => 
      notifications.map(notification => ({ ...notification, read: true }))
    );
    this.updateNotificationCount();
  }

  viewAllNotifications(): void {
    this.toastService.info('Opening Notifications Center...');
    
    // Navigate to dedicated notifications page
    this.router.navigate(['/notifications']);
  }

  navigateToHelp(): void {
    this.toastService.info('Opening Help & Support...');
    
    // Navigate to help page
    this.router.navigate(['/help']);
  }

  navigateToAbout(): void {
    this.router.navigate(['/about']);
  }

  showHelp(): void {
    this.toastService.info('Opening Help & Support...');
    
    // Navigate to help page
    this.router.navigate(['/help']);
  }

  showSettings(): void {
    this.toastService.info('Opening Settings...');
    
    // Navigate to settings page
    this.router.navigate(['/settings']);
  }

  private setupKeyboardShortcuts(): void {
    document.addEventListener('keydown', (event: KeyboardEvent) => {
      // F1 - Help
      if (event.key === 'F1') {
        event.preventDefault();
        this.showHelp();
      }
      
      // Ctrl + K - Search
      if (event.ctrlKey && event.key === 'k') {
        event.preventDefault();
        const searchInput = document.querySelector('input[placeholder*="Search"]') as HTMLInputElement;
        if (searchInput) {
          searchInput.focus();
        }
      }
      
      // Ctrl + N - New Item
      if (event.ctrlKey && event.key === 'n') {
        event.preventDefault();
        this.router.navigate(['/inventory/items/new']);
      }
      
      // Ctrl + S - Save (generic save action)
      if (event.ctrlKey && event.key === 's') {
        event.preventDefault();
        this.toastService.info('Save action triggered');
      }
      
      // Ctrl + , - Settings
      if (event.ctrlKey && event.key === ',') {
        event.preventDefault();
        this.showSettings();
      }
    });
  }
}
