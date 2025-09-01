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
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastService } from '@shared/services/toast.service';

@Component({
  selector: 'app-settings-list',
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
    FormsModule,
    ReactiveFormsModule
  ],
  template: `
    <div class="p-6 space-y-6">
      <!-- Header -->
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">System Settings</h1>
          <p class="text-gray-600 dark:text-gray-400">Configure application preferences, security, and system options</p>
        </div>
        
        <div class="flex space-x-3">
          <button 
            mat-raised-button 
            color="primary" 
            class="flex items-center space-x-2"
            (click)="saveAllSettings()"
          >
            <mat-icon>save</mat-icon>
            <span>Save All</span>
          </button>
          
          <button 
            mat-stroked-button 
            class="flex items-center space-x-2"
            (click)="resetToDefaults()"
          >
            <mat-icon>restore</mat-icon>
            <span>Reset Defaults</span>
          </button>
        </div>
      </div>

      <!-- Settings Overview Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Active Settings</p>
              <p class="text-2xl font-bold text-green-600">{{ getActiveSettingsCount() }}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-green-600 dark:text-green-400">check_circle</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Modified</p>
              <p class="text-2xl font-bold text-yellow-600">{{ getModifiedSettingsCount() }}</p>
            </div>
            <div class="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-yellow-600 dark:text-yellow-400">edit</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Categories</p>
              <p class="text-2xl font-bold text-blue-600">{{ getSettingsCategoriesCount() }}</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-blue-600 dark:text-blue-400">category</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Last Updated</p>
              <p class="text-lg font-bold text-purple-600">{{ getLastUpdatedTime() | date:'short' }}</p>
            </div>
            <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-purple-600 dark:text-purple-400">schedule</mat-icon>
            </div>
          </div>
        </div>
      </div>

      <!-- Settings Navigation Tabs -->
      <mat-card class="p-6">
        <div class="flex flex-wrap gap-2 mb-6">
          <button 
            *ngFor="let category of settingsCategories()"
            (click)="selectCategory(category.id)"
            class="px-4 py-2 rounded-lg font-medium transition-colors"
            [ngClass]="selectedCategory() === category.id 
              ? 'bg-blue-600 text-white' 
              : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'"
          >
            <mat-icon class="text-sm mr-2">{{ category.icon }}</mat-icon>
            {{ category.name }}
          </button>
        </div>

        <!-- General Settings -->
        <div *ngIf="selectedCategory() === 'general'" class="space-y-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">General Settings</h3>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <mat-form-field class="w-full">
              <mat-label>Company Name</mat-label>
              <input matInput [(ngModel)]="generalSettings().companyName" placeholder="Enter company name">
            </mat-form-field>

            <mat-form-field class="w-full">
              <mat-label>Application Title</mat-label>
              <input matInput [(ngModel)]="generalSettings().appTitle" placeholder="Enter application title">
            </mat-form-field>

            <mat-form-field class="w-full">
              <mat-label>Default Language</mat-label>
              <mat-select [(ngModel)]="generalSettings().defaultLanguage">
                <mat-option value="en">English</mat-option>
                <mat-option value="es">Spanish</mat-option>
                <mat-option value="fr">French</mat-option>
                <mat-option value="de">German</mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field class="w-full">
              <mat-label>Default Currency</mat-label>
              <mat-select [(ngModel)]="generalSettings().defaultCurrency">
                <mat-option value="USD">USD ($)</mat-option>
                <mat-option value="EUR">EUR (€)</mat-option>
                <mat-option value="GBP">GBP (£)</mat-option>
                <mat-option value="JPY">JPY (¥)</mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field class="w-full">
              <mat-label>Time Zone</mat-label>
              <mat-select [(ngModel)]="generalSettings().timezone">
                <mat-option value="UTC">UTC</mat-option>
                <mat-option value="EST">Eastern Time</mat-option>
                <mat-option value="PST">Pacific Time</mat-option>
                <mat-option value="GMT">Greenwich Mean Time</mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field class="w-full">
              <mat-label>Date Format</mat-label>
              <mat-select [(ngModel)]="generalSettings().dateFormat">
                <mat-option value="MM/DD/YYYY">MM/DD/YYYY</mat-option>
                <mat-option value="DD/MM/YYYY">DD/MM/YYYY</mat-option>
                <mat-option value="YYYY-MM-DD">YYYY-MM-DD</mat-option>
              </mat-select>
            </mat-form-field>
          </div>

          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h4 class="font-medium text-gray-900 dark:text-white">Enable Notifications</h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">Show system notifications and alerts</p>
              </div>
              <mat-slide-toggle [(ngModel)]="generalSettings().enableNotifications"></mat-slide-toggle>
            </div>

            <div class="flex items-center justify-between">
              <div>
                <h4 class="font-medium text-gray-900 dark:text-white">Auto-save</h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">Automatically save changes every 5 minutes</p>
              </div>
              <mat-slide-toggle [(ngModel)]="generalSettings().autoSave"></mat-slide-toggle>
            </div>

            <div class="flex items-center justify-between">
              <div>
                <h4 class="font-medium text-gray-900 dark:text-white">Dark Mode</h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">Use dark theme by default</p>
              </div>
              <mat-slide-toggle [(ngModel)]="generalSettings().darkMode"></mat-slide-toggle>
            </div>
          </div>
        </div>

        <!-- Security Settings -->
        <div *ngIf="selectedCategory() === 'security'" class="space-y-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Security Settings</h3>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <mat-form-field class="w-full">
              <mat-label>Session Timeout (minutes)</mat-label>
              <input matInput type="number" [(ngModel)]="securitySettings().sessionTimeout" min="5" max="480">
            </mat-form-field>

            <mat-form-field class="w-full">
              <mat-label>Password Expiry (days)</mat-label>
              <input matInput type="number" [(ngModel)]="securitySettings().passwordExpiry" min="30" max="365">
            </mat-form-field>

            <mat-form-field class="w-full">
              <mat-label>Minimum Password Length</mat-label>
              <input matInput type="number" [(ngModel)]="securitySettings().minPasswordLength" min="8" max="20">
            </mat-form-field>

            <mat-form-field class="w-full">
              <mat-label>Failed Login Attempts</mat-label>
              <input matInput type="number" [(ngModel)]="securitySettings().maxLoginAttempts" min="3" max="10">
            </mat-form-field>
          </div>

          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h4 class="font-medium text-gray-900 dark:text-white">Two-Factor Authentication</h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">Require 2FA for all users</p>
              </div>
              <mat-slide-toggle [(ngModel)]="securitySettings().twoFactorAuth"></mat-slide-toggle>
            </div>

            <div class="flex items-center justify-between">
              <div>
                <h4 class="font-medium text-gray-900 dark:text-white">SSL/TLS Required</h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">Force secure connections</p>
              </div>
              <mat-slide-toggle [(ngModel)]="securitySettings().sslRequired"></mat-slide-toggle>
            </div>

            <div class="flex items-center justify-between">
              <div>
                <h4 class="font-medium text-gray-900 dark:text-white">Audit Logging</h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">Log all user actions for security</p>
              </div>
              <mat-slide-toggle [(ngModel)]="securitySettings().auditLogging"></mat-slide-toggle>
            </div>
          </div>
        </div>

        <!-- Notification Settings -->
        <div *ngIf="selectedCategory() === 'notifications'" class="space-y-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Notification Settings</h3>
          
          <div class="space-y-6">
            <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <h4 class="font-medium text-gray-900 dark:text-white mb-4">Email Notifications</h4>
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">System Alerts</span>
                  <mat-slide-toggle [(ngModel)]="notificationSettings().email.systemAlerts"></mat-slide-toggle>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Inventory Updates</span>
                  <mat-slide-toggle [(ngModel)]="notificationSettings().email.inventoryUpdates"></mat-slide-toggle>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Order Status</span>
                  <mat-slide-toggle [(ngModel)]="notificationSettings().email.orderStatus"></mat-slide-toggle>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Security Alerts</span>
                  <mat-slide-toggle [(ngModel)]="notificationSettings().email.securityAlerts"></mat-slide-toggle>
                </div>
              </div>
            </div>

            <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <h4 class="font-medium text-gray-900 dark:text-white mb-4">Push Notifications</h4>
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Real-time Updates</span>
                  <mat-slide-toggle [(ngModel)]="notificationSettings().push.realTimeUpdates"></mat-slide-toggle>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Critical Alerts</span>
                  <mat-slide-toggle [(ngModel)]="notificationSettings().push.criticalAlerts"></mat-slide-toggle>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Daily Summary</span>
                  <mat-slide-toggle [(ngModel)]="notificationSettings().push.dailySummary"></mat-slide-toggle>
                </div>
              </div>
            </div>

            <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <h4 class="font-medium text-gray-900 dark:text-white mb-4">SMS Notifications</h4>
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Emergency Alerts</span>
                  <mat-slide-toggle [(ngModel)]="notificationSettings().sms.emergencyAlerts"></mat-slide-toggle>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">System Maintenance</span>
                  <mat-slide-toggle [(ngModel)]="notificationSettings().sms.systemMaintenance"></mat-slide-toggle>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Performance Settings -->
        <div *ngIf="selectedCategory() === 'performance'" class="space-y-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Performance Settings</h3>
          
          <div class="space-y-6">
            <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <h4 class="font-medium text-gray-900 dark:text-white mb-4">Cache Settings</h4>
              <div class="space-y-4">
                <div>
                  <label class="text-sm text-gray-600 dark:text-gray-400">Cache Duration (seconds)</label>
                  <mat-slider 
                    [(ngModel)]="performanceSettings().cacheDuration" 
                    [min]="60" 
                    [max]="3600" 
                    [step]="60"
                    class="w-full mt-2">
                  </mat-slider>
                  <p class="text-xs text-gray-500 mt-1">{{ performanceSettings().cacheDuration }} seconds</p>
                </div>
                
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Enable Caching</span>
                  <mat-slide-toggle [(ngModel)]="performanceSettings().enableCaching"></mat-slide-toggle>
                </div>
              </div>
            </div>

            <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <h4 class="font-medium text-gray-900 dark:text-white mb-4">Database Settings</h4>
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Connection Pooling</span>
                  <mat-slide-toggle [(ngModel)]="performanceSettings().database.connectionPooling"></mat-slide-toggle>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Query Optimization</span>
                  <mat-slide-toggle [(ngModel)]="performanceSettings().database.queryOptimization"></mat-slide-toggle>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Background Jobs</span>
                  <mat-slide-toggle [(ngModel)]="performanceSettings().database.backgroundJobs"></mat-slide-toggle>
                </div>
              </div>
            </div>

            <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <h4 class="font-medium text-gray-900 dark:text-white mb-4">UI Performance</h4>
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Lazy Loading</span>
                  <mat-slide-toggle [(ngModel)]="performanceSettings().ui.lazyLoading"></mat-slide-toggle>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Virtual Scrolling</span>
                  <mat-slide-toggle [(ngModel)]="performanceSettings().ui.virtualScrolling"></mat-slide-toggle>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Animation Effects</span>
                  <mat-slide-toggle [(ngModel)]="performanceSettings().ui.animationEffects"></mat-slide-toggle>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Integration Settings -->
        <div *ngIf="selectedCategory() === 'integrations'" class="space-y-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Integration Settings</h3>
          
          <div class="space-y-6">
            <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <h4 class="font-medium text-gray-900 dark:text-white mb-4">API Configuration</h4>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <mat-form-field class="w-full">
                  <mat-label>API Base URL</mat-label>
                  <input matInput [(ngModel)]="integrationSettings().api.baseUrl" placeholder="https://api.example.com">
                </mat-form-field>
                <mat-form-field class="w-full">
                  <mat-label>API Version</mat-label>
                  <input matInput [(ngModel)]="integrationSettings().api.version" placeholder="v1">
                </mat-form-field>
                <mat-form-field class="w-full">
                  <mat-label>Rate Limit (requests/min)</mat-label>
                  <input matInput type="number" [(ngModel)]="integrationSettings().api.rateLimit" min="10" max="1000">
                </mat-form-field>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Enable API</span>
                  <mat-slide-toggle [(ngModel)]="integrationSettings().api.enabled"></mat-slide-toggle>
                </div>
              </div>
            </div>

            <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <h4 class="font-medium text-gray-900 dark:text-white mb-4">Third-party Services</h4>
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Google Analytics</span>
                  <mat-slide-toggle [(ngModel)]="integrationSettings().thirdParty.googleAnalytics"></mat-slide-toggle>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Stripe Payment</span>
                  <mat-slide-toggle [(ngModel)]="integrationSettings().thirdParty.stripe"></mat-slide-toggle>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Slack Integration</span>
                  <mat-slide-toggle [(ngModel)]="integrationSettings().thirdParty.slack"></mat-slide-toggle>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Zendesk Support</span>
                  <mat-slide-toggle [(ngModel)]="integrationSettings().thirdParty.zendesk"></mat-slide-toggle>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Backup & Recovery -->
        <div *ngIf="selectedCategory() === 'backup'" class="space-y-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Backup & Recovery</h3>
          
          <div class="space-y-6">
            <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <h4 class="font-medium text-gray-900 dark:text-white mb-4">Backup Settings</h4>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <mat-form-field class="w-full">
                  <mat-label>Backup Frequency</mat-label>
                  <mat-select [(ngModel)]="backupSettings().frequency">
                    <mat-option value="daily">Daily</mat-option>
                    <mat-option value="weekly">Weekly</mat-option>
                    <mat-option value="monthly">Monthly</mat-option>
                  </mat-select>
                </mat-form-field>
                <mat-form-field class="w-full">
                  <mat-label>Retention Period (days)</mat-label>
                  <input matInput type="number" [(ngModel)]="backupSettings().retentionDays" min="7" max="365">
                </mat-form-field>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Auto Backup</span>
                  <mat-slide-toggle [(ngModel)]="backupSettings().autoBackup"></mat-slide-toggle>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Compress Backups</span>
                  <mat-slide-toggle [(ngModel)]="backupSettings().compressBackups"></mat-slide-toggle>
                </div>
              </div>
            </div>

            <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <h4 class="font-medium text-gray-900 dark:text-white mb-4">Recovery Options</h4>
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Point-in-time Recovery</span>
                  <mat-slide-toggle [(ngModel)]="backupSettings().pointInTimeRecovery"></mat-slide-toggle>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Test Restore</span>
                  <mat-slide-toggle [(ngModel)]="backupSettings().testRestore"></mat-slide-toggle>
                </div>
              </div>
            </div>

            <div class="flex space-x-3">
              <button 
                mat-raised-button 
                color="primary"
                (click)="createBackup()"
              >
                <mat-icon>backup</mat-icon>
                Create Backup Now
              </button>
              
              <button 
                mat-stroked-button
                (click)="restoreBackup()"
              >
                <mat-icon>restore</mat-icon>
                Restore from Backup
              </button>
            </div>
          </div>
        </div>
      </mat-card>

      <!-- Settings History -->
      <mat-card class="p-6">
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">Settings History</h3>
        
        <div class="overflow-x-auto">
          <table mat-table [dataSource]="settingsHistory()" matSort class="w-full">
            <!-- Setting Column -->
            <ng-container matColumnDef="setting">
              <th mat-header-cell *matHeaderCellDef>Setting</th>
              <td mat-cell *matCellDef="let history">
                <div class="flex items-center space-x-3">
                  <div class="w-8 h-8 rounded-lg flex items-center justify-center" [ngClass]="getHistoryTypeColor(history.type)">
                    <mat-icon class="text-white text-sm">{{ getHistoryTypeIcon(history.type) }}</mat-icon>
                  </div>
                  <div>
                    <p class="font-medium text-gray-900 dark:text-white">{{ history.settingName }}</p>
                    <p class="text-sm text-gray-500 dark:text-gray-400">{{ history.category }}</p>
                  </div>
                </div>
              </td>
            </ng-container>

            <!-- Change Column -->
            <ng-container matColumnDef="change">
              <th mat-header-cell *matHeaderCellDef>Change</th>
              <td mat-cell *matCellDef="let history">
                <div class="space-y-1">
                  <p class="text-sm text-gray-900 dark:text-white">{{ history.changeDescription }}</p>
                  <p class="text-xs text-gray-500 dark:text-gray-400">
                    <span class="text-red-600">{{ history.oldValue }}</span> → 
                    <span class="text-green-600">{{ history.newValue }}</span>
                  </p>
                </div>
              </td>
            </ng-container>

            <!-- User Column -->
            <ng-container matColumnDef="user">
              <th mat-header-cell *matHeaderCellDef>Modified By</th>
              <td mat-cell *matCellDef="let history">
                <span class="text-sm text-gray-900 dark:text-white">{{ history.modifiedBy }}</span>
              </td>
            </ng-container>

            <!-- Date Column -->
            <ng-container matColumnDef="date">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Date</th>
              <td mat-cell *matCellDef="let history">
                <span class="text-sm text-gray-600 dark:text-gray-400">{{ history.modifiedDate | date:'short' }}</span>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedHistoryColumns"></tr>
            <tr mat-row *matRowDef="let row" class="hover:bg-gray-50 dark:hover:bg-gray-800"></tr>
          </table>

          <mat-paginator 
            [pageSizeOptions]="[5, 10, 25]" 
            showFirstLastButtons
            aria-label="Select page of settings history">
          </mat-paginator>
        </div>
      </mat-card>
    </div>
  `,
  styles: []
})
export class SettingsListComponent implements OnInit {
  selectedCategory = signal<string>('general');
  
  // Settings categories
  settingsCategories = signal([
    { id: 'general', name: 'General', icon: 'settings' },
    { id: 'security', name: 'Security', icon: 'security' },
    { id: 'notifications', name: 'Notifications', icon: 'notifications' },
    { id: 'performance', name: 'Performance', icon: 'speed' },
    { id: 'integrations', name: 'Integrations', icon: 'integration_instructions' },
    { id: 'backup', name: 'Backup & Recovery', icon: 'backup' }
  ]);

  // General Settings
  generalSettings = signal({
    companyName: 'Inventory Management Corp',
    appTitle: 'Inventory Management System',
    defaultLanguage: 'en',
    defaultCurrency: 'USD',
    timezone: 'UTC',
    dateFormat: 'MM/DD/YYYY',
    enableNotifications: true,
    autoSave: true,
    darkMode: false
  });

  // Security Settings
  securitySettings = signal({
    sessionTimeout: 30,
    passwordExpiry: 90,
    minPasswordLength: 12,
    maxLoginAttempts: 5,
    twoFactorAuth: true,
    sslRequired: true,
    auditLogging: true
  });

  // Notification Settings
  notificationSettings = signal({
    email: {
      systemAlerts: true,
      inventoryUpdates: true,
      orderStatus: true,
      securityAlerts: true
    },
    push: {
      realTimeUpdates: true,
      criticalAlerts: true,
      dailySummary: false
    },
    sms: {
      emergencyAlerts: true,
      systemMaintenance: true
    }
  });

  // Performance Settings
  performanceSettings = signal({
    cacheDuration: 300,
    enableCaching: true,
    database: {
      connectionPooling: true,
      queryOptimization: true,
      backgroundJobs: true
    },
    ui: {
      lazyLoading: true,
      virtualScrolling: true,
      animationEffects: true
    }
  });

  // Integration Settings
  integrationSettings = signal({
    api: {
      baseUrl: 'https://api.inventorymgmt.com',
      version: 'v1',
      rateLimit: 100,
      enabled: true
    },
    thirdParty: {
      googleAnalytics: true,
      stripe: false,
      slack: true,
      zendesk: false
    }
  });

  // Backup Settings
  backupSettings = signal({
    frequency: 'daily',
    retentionDays: 30,
    autoBackup: true,
    compressBackups: true,
    pointInTimeRecovery: true,
    testRestore: false
  });

  // Settings History
  settingsHistory = signal([
    {
      id: '1',
      settingName: 'Company Name',
      category: 'General',
      type: 'update',
      changeDescription: 'Updated company name',
      oldValue: 'Old Corp Name',
      newValue: 'Inventory Management Corp',
      modifiedBy: 'Admin User',
      modifiedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
    },
    {
      id: '2',
      settingName: 'Session Timeout',
      category: 'Security',
      type: 'update',
      changeDescription: 'Increased session timeout',
      oldValue: '15 minutes',
      newValue: '30 minutes',
      modifiedBy: 'Security Admin',
      modifiedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
    },
    {
      id: '3',
      settingName: 'Two-Factor Auth',
      category: 'Security',
      type: 'enable',
      changeDescription: 'Enabled 2FA requirement',
      oldValue: 'Disabled',
      newValue: 'Enabled',
      modifiedBy: 'Security Admin',
      modifiedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
    },
    {
      id: '4',
      settingName: 'Cache Duration',
      category: 'Performance',
      type: 'update',
      changeDescription: 'Optimized cache duration',
      oldValue: '600 seconds',
      newValue: '300 seconds',
      modifiedBy: 'System Admin',
      modifiedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    },
    {
      id: '5',
      settingName: 'Google Analytics',
      category: 'Integrations',
      type: 'enable',
      changeDescription: 'Enabled Google Analytics tracking',
      oldValue: 'Disabled',
      newValue: 'Enabled',
      modifiedBy: 'Marketing Team',
      modifiedDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)
    }
  ]);

  displayedHistoryColumns = ['setting', 'change', 'user', 'date'];

  constructor(
    private router: Router,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    // Initialize with default category
    this.selectedCategory.set('general');
  }

  selectCategory(categoryId: string): void {
    this.selectedCategory.set(categoryId);
  }

  saveAllSettings(): void {
    console.log('Saving all settings...');
    this.toastService.success('All settings saved successfully!');
    
    // Update last updated time
    this.settingsHistory.update(history => [
      {
        id: Date.now().toString(),
        settingName: 'Multiple Settings',
        category: 'System',
        type: 'update',
        changeDescription: 'Bulk settings update',
        oldValue: 'Previous values',
        newValue: 'Current values',
        modifiedBy: 'Current User',
        modifiedDate: new Date()
      },
      ...history
    ]);
  }

  resetToDefaults(): void {
    console.log('Resetting to defaults...');
    this.toastService.info('Settings reset to default values');
    
    // Reset all settings to defaults
    this.generalSettings.set({
      companyName: 'Inventory Management Corp',
      appTitle: 'Inventory Management System',
      defaultLanguage: 'en',
      defaultCurrency: 'USD',
      timezone: 'UTC',
      dateFormat: 'MM/DD/YYYY',
      enableNotifications: true,
      autoSave: true,
      darkMode: false
    });

    this.securitySettings.set({
      sessionTimeout: 30,
      passwordExpiry: 90,
      minPasswordLength: 12,
      maxLoginAttempts: 5,
      twoFactorAuth: true,
      sslRequired: true,
      auditLogging: true
    });

    // Add to history
    this.settingsHistory.update(history => [
      {
        id: Date.now().toString(),
        settingName: 'All Settings',
        category: 'System',
        type: 'reset',
        changeDescription: 'Reset all settings to defaults',
        oldValue: 'Custom values',
        newValue: 'Default values',
        modifiedBy: 'Current User',
        modifiedDate: new Date()
      },
      ...history
    ]);
  }

  createBackup(): void {
    console.log('Creating backup...');
    this.toastService.success('Backup created successfully!');
  }

  restoreBackup(): void {
    console.log('Restoring from backup...');
    this.toastService.info('Backup restoration initiated');
  }

  // Helper methods for UI
  getActiveSettingsCount(): number {
    return 42; // Simulated count
  }

  getModifiedSettingsCount(): number {
    return this.settingsHistory().filter(h => h.type === 'update').length;
  }

  getSettingsCategoriesCount(): number {
    return this.settingsCategories().length;
  }

  getLastUpdatedTime(): Date {
    const latestHistory = this.settingsHistory()[0];
    return latestHistory ? latestHistory.modifiedDate : new Date();
  }

  getHistoryTypeColor(type: string): string {
    const colors: { [key: string]: string } = {
      update: 'bg-blue-500',
      enable: 'bg-green-500',
      disable: 'bg-red-500',
      reset: 'bg-yellow-500'
    };
    return colors[type] || 'bg-gray-500';
  }

  getHistoryTypeIcon(type: string): string {
    const icons: { [key: string]: string } = {
      update: 'edit',
      enable: 'check_circle',
      disable: 'cancel',
      reset: 'restore'
    };
    return icons[type] || 'info';
  }
}
