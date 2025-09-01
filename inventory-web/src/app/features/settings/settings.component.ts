import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSwitchModule } from '@angular/material/switch';
import { MatDividerModule } from '@angular/material/divider';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    CommonModule, 
    MatCardModule, 
    MatButtonModule, 
    MatIconModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatSelectModule, 
    MatSwitchModule, 
    MatDividerModule,
    FormsModule
  ],
  template: `
    <div class="p-6 space-y-6">
      <!-- Header -->
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
          <p class="text-gray-600 dark:text-gray-400 mt-2">Configure your system preferences and account settings</p>
        </div>
        
        <div class="flex space-x-3">
          <button 
            mat-stroked-button 
            (click)="resetSettings()"
            class="flex items-center space-x-2 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600"
          >
            <mat-icon>restore</mat-icon>
            <span>Reset to Default</span>
          </button>
          
          <button 
            mat-raised-button 
            color="primary"
            (click)="saveSettings()"
            class="flex items-center space-x-2 text-white"
          >
            <mat-icon>save</mat-icon>
            <span>Save Changes</span>
          </button>
        </div>
      </div>

      <!-- Settings Sections -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Account Settings -->
        <mat-card class="p-6">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <mat-icon class="mr-2 text-blue-600">account_circle</mat-icon>
            Account Settings
          </h2>
          
          <div class="space-y-4">
            <mat-form-field class="w-full">
              <mat-label>Display Name</mat-label>
              <input matInput [(ngModel)]="accountSettings.displayName" placeholder="Enter your display name">
            </mat-form-field>
            
            <mat-form-field class="w-full">
              <mat-label>Email</mat-label>
              <input matInput [(ngModel)]="accountSettings.email" type="email" placeholder="Enter your email">
            </mat-form-field>
            
            <mat-form-field class="w-full">
              <mat-label>Language</mat-label>
              <mat-select [(ngModel)]="accountSettings.language">
                <mat-option value="en">English</mat-option>
                <mat-option value="es">Spanish</mat-option>
                <mat-option value="fr">French</mat-option>
              </mat-select>
            </mat-form-field>
            
            <mat-form-field class="w-full">
              <mat-label>Time Zone</mat-label>
              <mat-select [(ngModel)]="accountSettings.timezone">
                <mat-option value="UTC">UTC</mat-option>
                <mat-option value="EST">Eastern Time</mat-option>
                <mat-option value="PST">Pacific Time</mat-option>
              </mat-select>
            </mat-form-field>
          </div>
        </mat-card>

        <!-- Notification Settings -->
        <mat-card class="p-6">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <mat-icon class="mr-2 text-green-600">notifications</mat-icon>
            Notification Settings
          </h2>
          
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-gray-700 dark:text-gray-300">Email Notifications</span>
              <mat-slide-toggle [(ngModel)]="notificationSettings.email"></mat-slide-toggle>
            </div>
            
            <div class="flex items-center justify-between">
              <span class="text-gray-700 dark:text-gray-300">Push Notifications</span>
              <mat-slide-toggle [(ngModel)]="notificationSettings.push"></mat-slide-toggle>
            </div>
            
            <div class="flex items-center justify-between">
              <span class="text-gray-700 dark:text-gray-300">Low Stock Alerts</span>
              <mat-slide-toggle [(ngModel)]="notificationSettings.lowStock"></mat-slide-toggle>
            </div>
            
            <div class="flex items-center justify-between">
              <span class="text-gray-700 dark:text-gray-300">Order Updates</span>
              <mat-slide-toggle [(ngModel)]="notificationSettings.orders"></mat-slide-toggle>
            </div>
          </div>
        </mat-card>

        <!-- System Settings -->
        <mat-card class="p-6">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <mat-icon class="mr-2 text-purple-600">settings</mat-icon>
            System Settings
          </h2>
          
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-gray-700 dark:text-gray-300">Dark Mode</span>
              <mat-slide-toggle [(ngModel)]="systemSettings.darkMode"></mat-slide-toggle>
            </div>
            
            <div class="flex items-center justify-between">
              <span class="text-gray-700 dark:text-gray-300">Auto Save</span>
              <mat-slide-toggle [(ngModel)]="systemSettings.autoSave"></mat-slide-toggle>
            </div>
            
            <mat-form-field class="w-full">
              <mat-label>Auto Save Interval (minutes)</mat-label>
              <input matInput [(ngModel)]="systemSettings.autoSaveInterval" type="number" min="1" max="60">
            </mat-form-field>
            
            <div class="flex items-center justify-between">
              <span class="text-gray-700 dark:text-gray-300">Show Welcome Screen</span>
              <mat-slide-toggle [(ngModel)]="systemSettings.showWelcome"></mat-slide-toggle>
            </div>
          </div>
        </mat-card>

        <!-- Security Settings -->
        <mat-card class="p-6">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <mat-icon class="mr-2 text-red-600">security</mat-icon>
            Security Settings
          </h2>
          
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-gray-700 dark:text-gray-300">Two-Factor Authentication</span>
              <mat-slide-toggle [(ngModel)]="securitySettings.twoFactor"></mat-slide-toggle>
            </div>
            
            <div class="flex items-center justify-between">
              <span class="text-gray-700 dark:text-gray-300">Session Timeout</span>
              <mat-slide-toggle [(ngModel)]="securitySettings.sessionTimeout"></mat-slide-toggle>
            </div>
            
            <mat-form-field class="w-full">
              <mat-label>Session Timeout (minutes)</mat-label>
              <input matInput [(ngModel)]="securitySettings.timeoutMinutes" type="number" min="15" max="480">
            </mat-form-field>
            
            <button 
              mat-stroked-button 
              color="warn"
              (click)="changePassword()"
              class="w-full text-red-600 dark:text-red-400 border-red-300 dark:border-red-600"
            >
              <mat-icon class="mr-2">lock</mat-icon>
              Change Password
            </button>
          </div>
        </mat-card>
      </div>

      <!-- Advanced Settings -->
      <mat-card class="p-6">
        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <mat-icon class="mr-2 text-orange-600">tune</mat-icon>
          Advanced Settings
        </h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="space-y-4">
            <h3 class="text-lg font-medium text-gray-900 dark:text-white">Data Management</h3>
            
            <button 
              mat-stroked-button 
              (click)="exportData()"
              class="w-full justify-start text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600"
            >
              <mat-icon class="mr-2">download</mat-icon>
              Export Data
            </button>
            
            <button 
              mat-stroked-button 
              (click)="importData()"
              class="w-full justify-start text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600"
            >
              <mat-icon class="mr-2">upload</mat-icon>
              Import Data
            </button>
            
            <button 
              mat-stroked-button 
              color="warn"
              (click)="clearCache()"
              class="w-full justify-start text-red-600 dark:text-red-400 border-red-300 dark:border-red-600"
            >
              <mat-icon class="mr-2">clear</mat-icon>
              Clear Cache
            </button>
          </div>
          
          <div class="space-y-4">
            <h3 class="text-lg font-medium text-gray-900 dark:text-white">System Information</h3>
            
            <div class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <div class="flex justify-between">
                <span>Version:</span>
                <span>{{ systemInfo.version }}</span>
              </div>
              <div class="flex justify-between">
                <span>Last Updated:</span>
                <span>{{ systemInfo.lastUpdated }}</span>
              </div>
              <div class="flex justify-between">
                <span>Database:</span>
                <span>{{ systemInfo.database }}</span>
              </div>
            </div>
            
            <button 
              mat-stroked-button 
              (click)="checkUpdates()"
              class="w-full justify-start text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600"
            >
              <mat-icon class="mr-2">update</mat-icon>
              Check for Updates
            </button>
          </div>
        </div>
      </mat-card>
    </div>
  `,
  styles: []
})
export class SettingsComponent {
  accountSettings = {
    displayName: 'Admin User',
    email: 'admin@example.com',
    language: 'en',
    timezone: 'UTC'
  };

  notificationSettings = {
    email: true,
    push: true,
    lowStock: true,
    orders: true
  };

  systemSettings = {
    darkMode: false,
    autoSave: true,
    autoSaveInterval: 5,
    showWelcome: false
  };

  securitySettings = {
    twoFactor: false,
    sessionTimeout: true,
    timeoutMinutes: 30
  };

  systemInfo = {
    version: '1.0.0',
    lastUpdated: '2024-08-29',
    database: 'PostgreSQL 15.0'
  };

  constructor(private router: Router) {}

  saveSettings(): void {
    // Save settings logic here
    console.log('Settings saved:', {
      account: this.accountSettings,
      notifications: this.notificationSettings,
      system: this.systemSettings,
      security: this.securitySettings
    });
    
    // Show success message
    alert('Settings saved successfully!');
  }

  resetSettings(): void {
    if (confirm('Are you sure you want to reset all settings to default?')) {
      // Reset logic here
      this.accountSettings = {
        displayName: 'Admin User',
        email: 'admin@example.com',
        language: 'en',
        timezone: 'UTC'
      };
      
      this.notificationSettings = {
        email: true,
        push: true,
        lowStock: true,
        orders: true
      };
      
      this.systemSettings = {
        darkMode: false,
        autoSave: true,
        autoSaveInterval: 5,
        showWelcome: false
      };
      
      this.securitySettings = {
        twoFactor: false,
        sessionTimeout: true,
        timeoutMinutes: 30
      };
      
      alert('Settings reset to default!');
    }
  }

  changePassword(): void {
    this.router.navigate(['/settings/change-password']);
  }

  exportData(): void {
    alert('Export functionality will be implemented here');
  }

  importData(): void {
    alert('Import functionality will be implemented here');
  }

  clearCache(): void {
    if (confirm('Are you sure you want to clear the cache?')) {
      alert('Cache cleared successfully!');
    }
  }

  checkUpdates(): void {
    alert('Checking for updates... No updates available.');
  }
}
