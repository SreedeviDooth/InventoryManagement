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

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastService } from '@shared/services/toast.service';

@Component({
  selector: 'app-profile',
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

    FormsModule,
    ReactiveFormsModule
  ],
  template: `
    <div class="p-6 space-y-6">
      <!-- Header -->
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">My Profile</h1>
          <p class="text-gray-600 dark:text-gray-400">Manage your personal information and account settings</p>
        </div>
        
        <div class="flex space-x-3">
          <button 
            mat-raised-button 
            color="primary" 
            class="flex items-center space-x-2"
            (click)="saveProfile()"
          >
            <mat-icon>save</mat-icon>
            <span>Save Changes</span>
          </button>
          
          <button 
            mat-stroked-button 
            class="flex items-center space-x-2"
            (click)="resetProfile()"
          >
            <mat-icon>restore</mat-icon>
            <span>Reset</span>
          </button>
        </div>
      </div>

      <!-- Profile Overview Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Account Status</p>
              <p class="text-2xl font-bold text-green-600">{{ getAccountStatus() }}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-green-600 dark:text-green-400">verified</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Last Login</p>
              <p class="text-lg font-bold text-blue-600">{{ getLastLoginTime() | date:'short' }}</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-blue-600 dark:text-blue-400">schedule</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Security Score</p>
              <p class="text-2xl font-bold text-purple-600">{{ getSecurityScore() }}%</p>
            </div>
            <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-purple-600 dark:text-purple-400">security</mat-icon>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Notifications</p>
              <p class="text-2xl font-bold text-orange-600">{{ getNotificationCount() }}</p>
            </div>
            <div class="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
              <mat-icon class="text-orange-600 dark:text-orange-400">notifications</mat-icon>
            </div>
          </div>
        </div>
      </div>

      <!-- Profile Content -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Left Column - Profile Info -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Personal Information -->
          <mat-card class="p-6">
            <div class="flex items-center space-x-4 mb-6">
              <div class="w-20 h-20 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center overflow-hidden">
                <img 
                  *ngIf="profileData().avatar" 
                  [src]="profileData().avatar" 
                  alt="Profile Avatar"
                  class="w-full h-full object-cover"
                >
                <mat-icon 
                  *ngIf="!profileData().avatar" 
                  class="text-gray-500 dark:text-gray-400 text-3xl"
                >
                  person
                </mat-icon>
              </div>
              <div>
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white">{{ profileData().fullName }}</h3>
                <p class="text-gray-600 dark:text-gray-400">{{ profileData().email }}</p>
                <p class="text-sm text-gray-500 dark:text-gray-400">{{ profileData().role }} • {{ profileData().department }}</p>
              </div>
              <button 
                mat-icon-button 
                class="text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                (click)="changeAvatar()"
                matTooltip="Change Avatar"
              >
                <mat-icon>photo_camera</mat-icon>
              </button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <mat-form-field class="w-full">
                <mat-label>First Name</mat-label>
                <input matInput [(ngModel)]="profileData().firstName" placeholder="Enter first name">
              </mat-form-field>

              <mat-form-field class="w-full">
                <mat-label>Last Name</mat-label>
                <input matInput [(ngModel)]="profileData().lastName" placeholder="Enter last name">
              </mat-form-field>

              <mat-form-field class="w-full">
                <mat-label>Email Address</mat-label>
                <input matInput type="email" [(ngModel)]="profileData().email" placeholder="Enter email address">
              </mat-form-field>

              <mat-form-field class="w-full">
                <mat-label>Phone Number</mat-label>
                <input matInput [(ngModel)]="profileData().phone" placeholder="Enter phone number">
              </mat-form-field>

              <mat-form-field class="w-full">
                <mat-label>Job Title</mat-label>
                <input matInput [(ngModel)]="profileData().jobTitle" placeholder="Enter job title">
              </mat-form-field>

              <mat-form-field class="w-full">
                <mat-label>Department</mat-label>
                <mat-select [(ngModel)]="profileData().department">
                  <mat-option value="IT">Information Technology</mat-option>
                  <mat-option value="HR">Human Resources</mat-option>
                  <mat-option value="Finance">Finance</mat-option>
                  <mat-option value="Operations">Operations</mat-option>
                  <mat-option value="Sales">Sales</mat-option>
                  <mat-option value="Marketing">Marketing</mat-option>
                </mat-select>
              </mat-form-field>

              <mat-form-field class="w-full">
                <mat-label>Location</mat-label>
                <input matInput [(ngModel)]="profileData().location" placeholder="Enter location">
              </mat-form-field>

              <mat-form-field class="w-full">
                <mat-label>Time Zone</mat-label>
                <mat-select [(ngModel)]="profileData().timezone">
                  <mat-option value="UTC">UTC</mat-option>
                  <mat-option value="EST">Eastern Time</mat-option>
                  <mat-option value="PST">Pacific Time</mat-option>
                  <mat-option value="GMT">Greenwich Mean Time</mat-option>
                </mat-select>
              </mat-form-field>
            </div>

            <div class="mt-4">
              <mat-form-field class="w-full">
                <mat-label>Bio</mat-label>
                <textarea matInput [(ngModel)]="profileData().bio" rows="3" placeholder="Tell us about yourself"></textarea>
              </mat-form-field>
            </div>
          </mat-card>

          <!-- Security Settings -->
          <mat-card class="p-6">
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">Security Settings</h3>
            
            <div class="space-y-6">
              <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <h4 class="font-medium text-gray-900 dark:text-white mb-4">Password Management</h4>
                <div class="space-y-4">
                  <mat-form-field class="w-full">
                    <mat-label>Current Password</mat-label>
                    <input matInput type="password" [(ngModel)]="securityData().currentPassword" placeholder="Enter current password">
                  </mat-form-field>
                  
                  <mat-form-field class="w-full">
                    <mat-label>New Password</mat-label>
                    <input matInput type="password" [(ngModel)]="securityData().newPassword" placeholder="Enter new password">
                  </mat-form-field>
                  
                  <mat-form-field class="w-full">
                    <mat-label>Confirm New Password</mat-label>
                    <input matInput type="password" [(ngModel)]="securityData().confirmPassword" placeholder="Confirm new password">
                  </mat-form-field>
                  
                  <button 
                    mat-raised-button 
                    color="primary"
                    (click)="changePassword()"
                  >
                    <mat-icon>lock</mat-icon>
                    Change Password
                  </button>
                </div>
              </div>

              <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <h4 class="font-medium text-gray-900 dark:text-white mb-4">Two-Factor Authentication</h4>
                <div class="space-y-3">
                  <div class="flex items-center justify-between">
                    <div>
                      <span class="text-sm text-gray-600 dark:text-gray-400">Enable 2FA</span>
                      <p class="text-xs text-gray-500 dark:text-gray-400">Add an extra layer of security to your account</p>
                    </div>
                    <mat-slide-toggle [(ngModel)]="securityData().twoFactorEnabled"></mat-slide-toggle>
                  </div>
                  
                  <div class="flex items-center justify-between">
                    <div>
                      <span class="text-sm text-gray-600 dark:text-gray-400">Backup Codes</span>
                      <p class="text-xs text-gray-500 dark:text-gray-400">Generate backup codes for emergency access</p>
                    </div>
                    <button 
                      mat-stroked-button 
                      size="small"
                      (click)="generateBackupCodes()"
                    >
                      Generate
                    </button>
                  </div>
                </div>
              </div>

              <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <h4 class="font-medium text-gray-900 dark:text-white mb-4">Login Security</h4>
                <div class="space-y-3">
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600 dark:text-gray-400">Login Notifications</span>
                    <mat-slide-toggle [(ngModel)]="securityData().loginNotifications"></mat-slide-toggle>
                  </div>
                  
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600 dark:text-gray-400">Device Management</span>
                    <button 
                      mat-stroked-button 
                      size="small"
                      (click)="manageDevices()"
                    >
                      Manage
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </mat-card>

          <!-- Preferences -->
          <mat-card class="p-6">
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">Preferences</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-4">
                <h4 class="font-medium text-gray-900 dark:text-white">Display Settings</h4>
                <div class="space-y-3">
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600 dark:text-gray-400">Dark Mode</span>
                    <mat-slide-toggle [(ngModel)]="preferences().darkMode"></mat-slide-toggle>
                  </div>
                  
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600 dark:text-gray-400">Compact Layout</span>
                    <mat-slide-toggle [(ngModel)]="preferences().compactLayout"></mat-slide-toggle>
                  </div>
                  
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600 dark:text-gray-400">Show Animations</span>
                    <mat-slide-toggle [(ngModel)]="preferences().showAnimations"></mat-slide-toggle>
                  </div>
                </div>
              </div>

              <div class="space-y-4">
                <h4 class="font-medium text-gray-900 dark:text-white">Notification Preferences</h4>
                <div class="space-y-3">
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600 dark:text-gray-400">Email Notifications</span>
                    <mat-slide-toggle [(ngModel)]="preferences().emailNotifications"></mat-slide-toggle>
                  </div>
                  
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600 dark:text-gray-400">Push Notifications</span>
                    <mat-slide-toggle [(ngModel)]="preferences().pushNotifications"></mat-slide-toggle>
                  </div>
                  
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600 dark:text-gray-400">SMS Notifications</span>
                    <mat-slide-toggle [(ngModel)]="preferences().smsNotifications"></mat-slide-toggle>
                  </div>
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
                (click)="exportProfile()"
              >
                <mat-icon>download</mat-icon>
                Export Profile Data
              </button>
              
              <button 
                mat-stroked-button 
                class="w-full justify-start"
                (click)="downloadBackup()"
              >
                <mat-icon>backup</mat-icon>
                Download Backup
              </button>
              
              <button 
                mat-stroked-button 
                class="w-full justify-start"
                (click)="viewActivity()"
              >
                <mat-icon>timeline</mat-icon>
                View Activity Log
              </button>
              
              <button 
                mat-stroked-button 
                class="w-full justify-start"
                (click)="contactSupport()"
              >
                <mat-icon>support_agent</mat-icon>
                Contact Support
              </button>
            </div>
          </mat-card>

          <!-- Account Statistics -->
          <mat-card class="p-6">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Account Statistics</h3>
            <div class="space-y-4">
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600 dark:text-gray-400">Member Since</span>
                <span class="text-sm font-medium text-gray-900 dark:text-white">{{ profileData().memberSince | date:'MMM yyyy' }}</span>
              </div>
              
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600 dark:text-gray-400">Total Logins</span>
                <span class="text-sm font-medium text-gray-900 dark:text-white">{{ getTotalLogins() }}</span>
              </div>
              
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600 dark:text-gray-400">Last Activity</span>
                <span class="text-sm font-medium text-gray-900 dark:text-white">{{ getLastActivity() | date:'short' }}</span>
              </div>
              
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600 dark:text-gray-400">Profile Views</span>
                <span class="text-sm font-medium text-gray-900 dark:text-white">{{ getProfileViews() }}</span>
              </div>
            </div>
          </mat-card>

          <!-- Recent Activity -->
          <mat-card class="p-6">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
            <div class="space-y-3">
              <div *ngFor="let activity of recentActivity()" class="flex items-start space-x-3">
                <div class="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div class="flex-1">
                  <p class="text-sm text-gray-900 dark:text-white">{{ activity.description }}</p>
                  <p class="text-xs text-gray-500 dark:text-gray-400">{{ activity.timestamp | date:'short' }}</p>
                </div>
              </div>
            </div>
          </mat-card>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class ProfileComponent implements OnInit {
  // Profile Data
  profileData = signal({
    firstName: 'John',
    lastName: 'Doe',
    fullName: 'John Doe',
    email: 'john.doe@company.com',
    phone: '+1 (555) 123-4567',
    jobTitle: 'Senior Software Engineer',
    department: 'IT',
    location: 'New York, NY',
    timezone: 'EST',
    bio: 'Experienced software engineer with expertise in Angular, TypeScript, and modern web technologies.',
    avatar: null,
    role: 'ADMIN',
    memberSince: new Date('2023-01-15')
  });

  // Security Data
  securityData = signal({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    twoFactorEnabled: true,
    loginNotifications: true
  });

  // Preferences
  preferences = signal({
    darkMode: false,
    compactLayout: false,
    showAnimations: true,
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false
  });

  // Recent Activity
  recentActivity = signal([
    {
      id: '1',
      description: 'Updated profile information',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
    },
    {
      id: '2',
      description: 'Changed password',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000)
    },
    {
      id: '3',
      description: 'Enabled two-factor authentication',
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
    },
    {
      id: '4',
      description: 'Updated notification preferences',
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
    }
  ]);

  constructor(
    private router: Router,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    // Initialize component
  }

  saveProfile(): void {
    console.log('Saving profile...');
    this.toastService.success('Profile updated successfully!');
  }

  resetProfile(): void {
    console.log('Resetting profile...');
    this.toastService.info('Profile reset to original values');
  }

  changeAvatar(): void {
    console.log('Changing avatar...');
    this.toastService.info('Avatar change initiated');
  }

  changePassword(): void {
    if (this.securityData().newPassword !== this.securityData().confirmPassword) {
      this.toastService.error('New passwords do not match!');
      return;
    }
    console.log('Changing password...');
    this.toastService.success('Password changed successfully!');
  }

  generateBackupCodes(): void {
    console.log('Generating backup codes...');
    this.toastService.success('Backup codes generated successfully!');
  }

  manageDevices(): void {
    console.log('Managing devices...');
    this.toastService.info('Device management opened');
  }

  exportProfile(): void {
    console.log('Exporting profile...');
    this.toastService.success('Profile data exported successfully!');
  }

  downloadBackup(): void {
    console.log('Downloading backup...');
    this.toastService.success('Backup downloaded successfully!');
  }

  viewActivity(): void {
    console.log('Viewing activity log...');
    this.toastService.info('Activity log opened');
  }

  contactSupport(): void {
    console.log('Contacting support...');
    this.toastService.info('Support ticket created');
  }

  // Helper methods
  getAccountStatus(): string {
    return 'Active';
  }

  getLastLoginTime(): Date {
    return new Date(Date.now() - 2 * 60 * 60 * 1000); // 2 hours ago
  }

  getSecurityScore(): number {
    return 85;
  }

  getNotificationCount(): number {
    return 3;
  }

  getTotalLogins(): number {
    return 127;
  }

  getLastActivity(): Date {
    return new Date(Date.now() - 30 * 60 * 1000); // 30 minutes ago
  }

  getProfileViews(): number {
    return 45;
  }
}
