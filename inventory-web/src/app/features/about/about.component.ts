import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSliderModule } from '@angular/material/slider';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatDividerModule } from '@angular/material/divider';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatListModule } from '@angular/material/list';
import { MatBadgeModule } from '@angular/material/badge';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastService } from '@shared/services/toast.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [
    CommonModule, 
    MatCardModule, 
    MatButtonModule, 
    MatIconModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatChipsModule,
    MatMenuModule,
    MatDialogModule,
    MatSnackBarModule,
    MatTooltipModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatProgressBarModule,
    MatSlideToggleModule,
    MatSliderModule,
    MatCheckboxModule,
    MatRadioModule,
    MatDividerModule,
    MatExpansionModule,
    MatListModule,
    MatBadgeModule,
    FormsModule,
    ReactiveFormsModule
  ],
  template: `
    <div class="p-6 space-y-6">
      <!-- Header -->
      <div class="text-center space-y-4">
        <div class="flex justify-center">
          <div class="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
            <mat-icon class="text-white text-4xl">inventory</mat-icon>
          </div>
        </div>
        <div>
          <h1 class="text-4xl font-bold text-gray-900 dark:text-white">Inventory Management System</h1>
          <p class="text-xl text-gray-600 dark:text-gray-400 mt-2">Version {{ appVersion() }} • Build {{ buildNumber() }}</p>
          <p class="text-lg text-gray-500 dark:text-gray-400 mt-1">Enterprise-grade inventory management solution</p>
        </div>
      </div>

      <!-- Company Information Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 text-center">
          <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mx-auto mb-4">
            <mat-icon class="text-blue-600 dark:text-blue-400">business</mat-icon>
          </div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Company</h3>
          <p class="text-gray-600 dark:text-gray-400">{{ companyInfo().name }}</p>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 text-center">
          <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mx-auto mb-4">
            <mat-icon class="text-green-600 dark:text-green-400">location_on</mat-icon>
          </div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Location</h3>
          <p class="text-gray-600 dark:text-gray-400">{{ companyInfo().location }}</p>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 text-center">
          <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mx-auto mb-4">
            <mat-icon class="text-purple-600 dark:text-purple-400">phone</mat-icon>
          </div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Contact</h3>
          <p class="text-gray-600 dark:text-gray-400">{{ companyInfo().phone }}</p>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 text-center">
          <div class="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mx-auto mb-4">
            <mat-icon class="text-orange-600 dark:text-orange-400">email</mat-icon>
          </div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Email</h3>
          <p class="text-gray-600 dark:text-gray-400">{{ companyInfo().email }}</p>
        </div>
      </div>

      <!-- Main Content -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Left Column - System Information -->
        <div class="lg:col-span-2 space-y-6">
          <!-- System Overview -->
          <mat-card class="p-6">
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">System Overview</h3>
            <div class="space-y-4">
              <div class="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div class="flex items-center space-x-3">
                  <mat-icon class="text-blue-600">code</mat-icon>
                  <span class="text-gray-700 dark:text-gray-300">Technology Stack</span>
                </div>
                <span class="text-sm font-medium text-gray-900 dark:text-white">{{ systemInfo().techStack }}</span>
              </div>
              
              <div class="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div class="flex items-center space-x-3">
                  <mat-icon class="text-green-600">security</mat-icon>
                  <span class="text-gray-700 dark:text-gray-300">Security Level</span>
                </div>
                <span class="text-sm font-medium text-green-600">{{ systemInfo().securityLevel }}</span>
              </div>
              
              <div class="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div class="flex items-center space-x-3">
                  <mat-icon class="text-purple-600">storage</mat-icon>
                  <span class="text-gray-700 dark:text-gray-300">Database</span>
                </div>
                <span class="text-sm font-medium text-gray-900 dark:text-white">{{ systemInfo().database }}</span>
              </div>
              
              <div class="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div class="flex items-center space-x-3">
                  <mat-icon class="text-orange-600">cloud</mat-icon>
                  <span class="text-gray-700 dark:text-gray-300">Deployment</span>
                </div>
                <span class="text-sm font-medium text-gray-900 dark:text-white">{{ systemInfo().deployment }}</span>
              </div>
            </div>
          </mat-card>

          <!-- Features -->
          <mat-card class="p-6">
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">Key Features</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div *ngFor="let feature of features()" class="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div class="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center flex-shrink-0">
                  <mat-icon class="text-blue-600 dark:text-blue-400 text-sm">{{ feature.icon }}</mat-icon>
                </div>
                <div>
                  <h4 class="font-medium text-gray-900 dark:text-white">{{ feature.name }}</h4>
                  <p class="text-sm text-gray-600 dark:text-gray-400">{{ feature.description }}</p>
                </div>
              </div>
            </div>
          </mat-card>

          <!-- System Requirements -->
          <mat-card class="p-6">
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">System Requirements</h3>
            <div class="space-y-4">
              <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <h4 class="font-medium text-gray-900 dark:text-white mb-3">Minimum Requirements</h4>
                <div class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <div class="flex justify-between">
                    <span>Operating System:</span>
                    <span class="font-medium">{{ requirements().minimum.os }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Memory:</span>
                    <span class="font-medium">{{ requirements().minimum.memory }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Storage:</span>
                    <span class="font-medium">{{ requirements().minimum.storage }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Browser:</span>
                    <span class="font-medium">{{ requirements().minimum.browser }}</span>
                  </div>
                </div>
              </div>
              
              <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <h4 class="font-medium text-gray-900 dark:text-white mb-3">Recommended Requirements</h4>
                <div class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <div class="flex justify-between">
                    <span>Operating System:</span>
                    <span class="font-medium">{{ requirements().recommended.os }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Memory:</span>
                    <span class="font-medium">{{ requirements().recommended.memory }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Storage:</span>
                    <span class="font-medium">{{ requirements().recommended.storage }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Browser:</span>
                    <span class="font-medium">{{ requirements().recommended.browser }}</span>
                  </div>
                </div>
              </div>
            </div>
          </mat-card>

          <!-- Changelog -->
          <mat-card class="p-6">
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">Recent Updates</h3>
            <div class="space-y-4">
              <div *ngFor="let update of recentUpdates()" class="border-l-4 border-blue-500 pl-4">
                <div class="flex items-center justify-between mb-2">
                  <h4 class="font-medium text-gray-900 dark:text-white">{{ update.version }}</h4>
                  <span class="text-sm text-gray-500 dark:text-gray-400">{{ update.date | date:'MMM dd, yyyy' }}</span>
                </div>
                <p class="text-sm text-gray-600 dark:text-gray-400 mb-2">{{ update.description }}</p>
                <div class="flex flex-wrap gap-2">
                  <span *ngFor="let change of update.changes" 
                        class="px-2 py-1 text-xs rounded-full"
                        [ngClass]="getChangeTypeColor(change.type)">
                    {{ change.type }}: {{ change.description }}
                  </span>
                </div>
              </div>
            </div>
          </mat-card>
        </div>

        <!-- Right Column - Sidebar -->
        <div class="space-y-6">
          <!-- Quick Actions -->
          <mat-card class="p-6">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
            <div class="space-y-3">
              <button 
                mat-stroked-button 
                class="w-full justify-start"
                (click)="contactSupport()"
              >
                <mat-icon>support_agent</mat-icon>
                Contact Support
              </button>
              
              <button 
                mat-stroked-button 
                class="w-full justify-start"
                (click)="viewDocumentation()"
              >
                <mat-icon>description</mat-icon>
                View Documentation
              </button>
              
              <button 
                mat-stroked-button 
                class="w-full justify-start"
                (click)="checkForUpdates()"
              >
                <mat-icon>system_update</mat-icon>
                Check for Updates
              </button>
              
              <button 
                mat-stroked-button 
                class="w-full justify-start"
                (click)="reportIssue()"
              >
                <mat-icon>bug_report</mat-icon>
                Report an Issue
              </button>
            </div>
          </mat-card>

          <!-- System Status -->
          <mat-card class="p-6">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">System Status</h3>
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <span class="text-sm text-gray-600 dark:text-gray-400">System Health</span>
                <div class="flex items-center space-x-2">
                  <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span class="text-sm font-medium text-green-600">Operational</span>
                </div>
              </div>
              
              <div class="flex items-center justify-between">
                <span class="text-sm text-gray-600 dark:text-gray-400">Uptime</span>
                <span class="text-sm font-medium text-gray-900 dark:text-white">{{ getUptime() }}</span>
              </div>
              
              <div class="flex items-center justify-between">
                <span class="text-sm text-gray-600 dark:text-gray-400">Last Maintenance</span>
                <span class="text-sm font-medium text-gray-900 dark:text-white">{{ getLastMaintenance() | date:'short' }}</span>
              </div>
              
              <div class="flex items-center justify-between">
                <span class="text-sm text-gray-600 dark:text-gray-400">Next Update</span>
                <span class="text-sm font-medium text-gray-900 dark:text-white">{{ getNextUpdate() | date:'short' }}</span>
              </div>
            </div>
          </mat-card>

          <!-- License Information -->
          <mat-card class="p-6">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">License Information</h3>
            <div class="space-y-3">
              <div class="flex justify-between">
                <span class="text-sm text-gray-600 dark:text-gray-400">License Type:</span>
                <span class="text-sm font-medium text-gray-900 dark:text-white">{{ licenseInfo().type }}</span>
              </div>
              
              <div class="flex justify-between">
                <span class="text-sm text-gray-600 dark:text-gray-400">Expires:</span>
                <span class="text-sm font-medium text-gray-900 dark:text-white">{{ licenseInfo().expires | date:'MMM dd, yyyy' }}</span>
              </div>
              
              <div class="flex justify-between">
                <span class="text-sm text-gray-600 dark:text-gray-400">Users:</span>
                <span class="text-sm font-medium text-gray-900 dark:text-white">{{ licenseInfo().maxUsers }}</span>
              </div>
              
              <div class="pt-3">
                <button 
                  mat-stroked-button 
                  size="small"
                  class="w-full"
                  (click)="renewLicense()"
                >
                  Renew License
                </button>
              </div>
            </div>
          </mat-card>

          <!-- Support Information -->
          <mat-card class="p-6">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Support</h3>
            <div class="space-y-3">
              <div class="flex items-center space-x-2">
                <mat-icon class="text-green-600 text-sm">schedule</mat-icon>
                <span class="text-sm text-gray-600 dark:text-gray-400">24/7 Support Available</span>
              </div>
              
              <div class="flex items-center space-x2">
                <mat-icon class="text-blue-600 text-sm">phone</mat-icon>
                <span class="text-sm text-gray-600 dark:text-gray-400">{{ supportInfo().phone }}</span>
              </div>
              
              <div class="flex items-center space-x-2">
                <mat-icon class="text-purple-600 text-sm">email</mat-icon>
                <span class="text-sm text-gray-600 dark:text-gray-400">{{ supportInfo().email }}</span>
              </div>
              
              <div class="flex items-center space-x-2">
                <mat-icon class="text-orange-600 text-sm">language</mat-icon>
                <span class="text-sm text-gray-600 dark:text-gray-400">{{ supportInfo().website }}</span>
              </div>
            </div>
          </mat-card>
        </div>
      </div>

      <!-- Footer -->
      <div class="text-center py-8 border-t border-gray-200 dark:border-gray-700">
        <p class="text-gray-600 dark:text-gray-400">
          © {{ getCurrentYear() }} {{ companyInfo().name }}. All rights reserved.
        </p>
        <p class="text-sm text-gray-500 dark:text-gray-500 mt-2">
          Built with ❤️ using Angular and Material Design
        </p>
      </div>
    </div>
  `,
  styles: []
})
export class AboutComponent implements OnInit {
  // App Information
  appVersion = signal('2.1.0');
  buildNumber = signal('2024.08.29');

  // Company Information
  companyInfo = signal({
    name: 'TechCorp Solutions Inc.',
    location: 'San Francisco, CA',
    phone: '+1 (555) 123-4567',
    email: 'info@techcorp.com'
  });

  // System Information
  systemInfo = signal({
    techStack: 'Angular 18, TypeScript, Node.js',
    securityLevel: 'Enterprise Grade',
    database: 'PostgreSQL 15',
    deployment: 'Docker, AWS'
  });

  // Features
  features = signal([
    {
      icon: 'inventory',
      name: 'Inventory Management',
      description: 'Comprehensive stock tracking and management'
    },
    {
      icon: 'shopping_cart',
      name: 'Order Processing',
      description: 'Streamlined purchase and sales order management'
    },
    {
      icon: 'analytics',
      name: 'Advanced Analytics',
      description: 'Real-time reporting and business intelligence'
    },
    {
      icon: 'security',
      name: 'Role-Based Access',
      description: 'Secure user management and permissions'
    },
    {
      icon: 'cloud',
      name: 'Cloud Integration',
      description: 'Seamless cloud storage and backup solutions'
    },
    {
      icon: 'mobile',
      name: 'Mobile Responsive',
      description: 'Optimized for all devices and screen sizes'
    }
  ]);

  // System Requirements
  requirements = signal({
    minimum: {
      os: 'Windows 10, macOS 10.14, Ubuntu 18.04',
      memory: '4 GB RAM',
      storage: '2 GB free space',
      browser: 'Chrome 90+, Firefox 88+, Safari 14+'
    },
    recommended: {
      os: 'Windows 11, macOS 12, Ubuntu 20.04',
      memory: '8 GB RAM',
      storage: '5 GB free space',
      browser: 'Chrome 100+, Firefox 95+, Safari 15+'
    }
  });

  // Recent Updates
  recentUpdates = signal([
    {
      version: 'v2.1.0',
      date: new Date('2024-08-29'),
      description: 'Major performance improvements and new features',
      changes: [
        { type: 'FEATURE', description: 'Advanced reporting dashboard' },
        { type: 'IMPROVEMENT', description: 'Enhanced search functionality' },
        { type: 'FIX', description: 'Resolved inventory sync issues' }
      ]
    },
    {
      version: 'v2.0.5',
      date: new Date('2024-08-15'),
      description: 'Security updates and bug fixes',
      changes: [
        { type: 'SECURITY', description: 'Updated authentication system' },
        { type: 'FIX', description: 'Fixed data export issues' },
        { type: 'IMPROVEMENT', description: 'Better error handling' }
      ]
    },
    {
      version: 'v2.0.0',
      date: new Date('2024-07-01'),
      description: 'Major version release with new architecture',
      changes: [
        { type: 'FEATURE', description: 'Complete UI redesign' },
        { type: 'FEATURE', description: 'New API endpoints' },
        { type: 'IMPROVEMENT', description: 'Performance optimization' }
      ]
    }
  ]);

  // License Information
  licenseInfo = signal({
    type: 'Enterprise',
    expires: new Date('2025-12-31'),
    maxUsers: 'Unlimited'
  });

  // Support Information
  supportInfo = signal({
    phone: '+1 (555) 987-6543',
    email: 'support@techcorp.com',
    website: 'support.techcorp.com'
  });

  constructor(
    private router: Router,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    // Initialize component
  }

  // Action Methods
  contactSupport(): void {
    console.log('Contacting support...');
    this.toastService.info('Support contact initiated');
  }

  viewDocumentation(): void {
    console.log('Opening documentation...');
    this.toastService.info('Documentation opened');
  }

  checkForUpdates(): void {
    console.log('Checking for updates...');
    this.toastService.success('System is up to date!');
  }

  reportIssue(): void {
    console.log('Reporting issue...');
    this.toastService.info('Issue report submitted');
  }

  renewLicense(): void {
    console.log('Renewing license...');
    this.toastService.info('License renewal initiated');
  }

  // Helper Methods
  getChangeTypeColor(type: string): string {
    switch (type) {
      case 'FEATURE':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'IMPROVEMENT':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'FIX':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'SECURITY':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  }

  getUptime(): string {
    return '99.9%';
  }

  getLastMaintenance(): Date {
    return new Date(Date.now() - 7 * 24 * 60 * 60 * 1000); // 7 days ago
  }

  getNextUpdate(): Date {
    return new Date(Date.now() + 14 * 24 * 60 * 60 * 1000); // 14 days from now
  }

  getCurrentYear(): number {
    return new Date().getFullYear();
  }
}
