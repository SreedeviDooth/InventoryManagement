import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService, LoginRequest } from '@core/services/auth.service';
import { ToastService } from '@shared/services/toast.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-md w-full space-y-8">
        <div>
          <div class="mx-auto h-12 w-12 bg-blue-600 rounded-lg flex items-center justify-center">
            <svg class="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
            </svg>
          </div>
          <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white">
            Sign in to your account
          </h2>
          <p class="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
            Inventory Management System
          </p>
        </div>
        
        <mat-card class="p-8">
          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-4">
            <div class="space-y-2">
              <label class="block text-sm font-medium text-red-600">Email address*</label>
              <input 
                type="email" 
                formControlName="email" 
                class="w-full px-3 py-2 border border-red-500 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Enter your email"
                autocomplete="email"
                (keyup.enter)="onSubmit()"
                (blur)="markFieldAsTouched('email')"
                [class.border-green-500]="loginForm.get('email')?.valid && loginForm.get('email')?.touched"
              >
              <div *ngIf="loginForm.get('email')?.invalid && loginForm.get('email')?.touched" class="text-red-600 text-sm">
                <span *ngIf="loginForm.get('email')?.hasError('required')">Email is required</span>
                <span *ngIf="loginForm.get('email')?.hasError('email')">Please enter a valid email</span>
              </div>
            </div>

            <div class="space-y-2">
              <label class="block text-sm font-medium text-red-600">Password*</label>
              <div class="relative">
                <input 
                  [type]="showPassword() ? 'text' : 'password'" 
                  formControlName="password" 
                  class="w-full px-3 py-2 border border-red-500 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent pr-10"
                  placeholder="Enter your password"
                  autocomplete="current-password"
                  (keyup.enter)="onSubmit()"
                  (blur)="markFieldAsTouched('password')"
                  [class.border-green-500]="loginForm.get('password')?.valid && loginForm.get('password')?.touched"
                >
                <button 
                  type="button"
                  (click)="togglePasswordVisibility()" 
                  class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                >
                  <mat-icon>{{ showPassword() ? 'visibility_off' : 'visibility' }}</mat-icon>
                </button>
              </div>
              <div *ngIf="loginForm.get('password')?.invalid && loginForm.get('password')?.touched" class="text-red-600 text-sm">
                <span *ngIf="loginForm.get('password')?.hasError('required')">Password is required</span>
                <span *ngIf="loginForm.get('password')?.hasError('minlength')">Password must be at least 6 characters</span>
              </div>
            </div>

            <div class="pt-4">
              <button
                mat-raised-button
                color="primary"
                type="submit"
                [disabled]="loginForm.invalid || isLoading()"
                class="w-full h-12 text-lg font-semibold transition-all duration-200"
                [class.opacity-50]="loginForm.invalid"
                [class.cursor-not-allowed]="loginForm.invalid"
                [class.hover:shadow-lg]="!loginForm.invalid && !isLoading()"
              >
                <mat-spinner *ngIf="isLoading()" diameter="20" class="mr-2"></mat-spinner>
                {{ isLoading() ? 'Signing in...' : 'Sign in' }}
              </button>
              
              <!-- Form validation summary -->
              <div *ngIf="loginForm.invalid && loginForm.touched" class="mt-3 p-3 bg-red-50 border border-red-200 rounded-md">
                <p class="text-red-600 text-sm font-medium">Please fix the following errors:</p>
                <ul class="mt-2 text-red-600 text-sm space-y-1">
                  <li *ngIf="loginForm.get('email')?.hasError('required')">• Email address is required</li>
                  <li *ngIf="loginForm.get('email')?.hasError('email')">• Please enter a valid email address</li>
                  <li *ngIf="loginForm.get('password')?.hasError('required')">• Password is required</li>
                  <li *ngIf="loginForm.get('password')?.hasError('minlength')">• Password must be at least 6 characters</li>
                </ul>
              </div>
            </div>

            <div class="text-center pt-4">
              <p class="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Demo credentials: admin&#64;example.com / Admin&#64;12345
              </p>
              <button 
                type="button" 
                (click)="fillDemoCredentials()"
                class="text-sm text-blue-600 hover:text-blue-800 underline"
              >
                Use Demo Credentials
              </button>
            </div>
          </form>
        </mat-card>
      </div>
    </div>
  `,
  styles: []
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = signal(false);
  showPassword = signal(false);

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private toastService: ToastService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
    
    // Don't show validation errors until user interacts with the form
    this.loginForm.markAsUntouched();
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading.set(true);
      const credentials: LoginRequest = this.loginForm.value;

      console.log('Submitting login with credentials:', credentials);

      this.authService.login(credentials).subscribe({
        next: (response) => {
          console.log('Login successful:', response);
          console.log('User data:', response.user);
          console.log('Token:', response.access_token);
          this.toastService.success('Login successful! Welcome back!');
          this.isLoading.set(false);
          
          // Navigate to dashboard immediately after successful login
          console.log('Attempting to navigate to dashboard...');
          this.router.navigate(['/dashboard']).then(success => {
            console.log('Navigation result:', success);
            if (success) {
              console.log('Successfully navigated to dashboard');
            } else {
              console.log('Failed to navigate to dashboard');
            }
          }).catch(error => {
            console.error('Navigation error:', error);
          });
        },
        error: (error) => {
          console.error('Login error:', error);
          this.isLoading.set(false);
          
          let errorMessage = 'Login failed. Please try again.';
          
          if (error.status === 401) {
            errorMessage = 'Invalid email or password. Please check your credentials.';
          } else if (error.status === 0 || error.status === 500) {
            errorMessage = 'Unable to connect to server. Please check your connection.';
          } else if (error.error?.message) {
            errorMessage = error.error.message;
          }
          
          this.toastService.error(errorMessage);
        },
        complete: () => {
          this.isLoading.set(false);
        }
      });
    } else {
      // Mark all fields as touched to trigger validation display
      this.markFormAsTouched();
      this.toastService.error('Please fill in all required fields correctly.');
    }
  }

  private markFormAsTouched(): void {
    Object.keys(this.loginForm.controls).forEach(key => {
      const control = this.loginForm.get(key);
      control?.markAsTouched();
    });
  }

  private clearFormErrors(): void {
    // Reset any custom error states if needed
    this.loginForm.markAsUntouched();
  }

  togglePasswordVisibility(): void {
    this.showPassword.set(!this.showPassword());
  }

  public markFieldAsTouched(fieldName: string): void {
    const control = this.loginForm.get(fieldName);
    if (control) {
      control.markAsTouched();
    }
  }

  fillDemoCredentials(): void {
    this.loginForm.patchValue({
      email: 'admin@example.com',
      password: 'Admin@12345'
    });
    this.markFormAsTouched(); // Mark fields as touched after pre-filling
    this.toastService.success('Demo credentials filled successfully!');
  }
}
