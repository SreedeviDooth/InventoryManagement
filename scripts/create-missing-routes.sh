#!/bin/bash

# Create missing route files and components for the Angular app

echo "Creating missing route files and components..."

# Function to create route file
create_route_file() {
    local feature=$1
    local feature_singular=$2
    local route_file="inventory-web/src/app/features/${feature}/${feature}.routes.ts"
    
    mkdir -p "inventory-web/src/app/features/${feature}"
    
    cat > "$route_file" << EOF
import { Routes } from '@angular/router';
import { roleGuard } from '@core/guards/role.guard';

export const ${feature_singular^^}_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./${feature}-list/${feature}-list.component').then(m => m.${feature_singular^}ListComponent),
    canActivate: [() => roleGuard(['ADMIN', 'MANAGER', 'CLERK'])]
  }
];
EOF

    echo "Created $route_file"
}

# Function to create component file
create_component_file() {
    local feature=$1
    local feature_singular=$2
    local component_file="inventory-web/src/app/features/${feature}/${feature}-list/${feature}-list.component.ts"
    
    mkdir -p "inventory-web/src/app/features/${feature}/${feature}-list"
    
    cat > "$component_file" << EOF
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-${feature}-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  template: \`
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">${feature_singular^}</h1>
          <p class="text-gray-600 dark:text-gray-400">Manage ${feature} and related data</p>
        </div>
        <button mat-raised-button color="primary">
          <mat-icon>add</mat-icon>
          Create ${feature_singular^}
        </button>
      </div>
      
      <mat-card class="p-6">
        <p class="text-gray-600 dark:text-gray-400">${feature_singular^} management coming soon...</p>
      </mat-card>
    </div>
  \`,
  styles: []
})
export class ${feature_singular^}ListComponent {}
EOF

    echo "Created $component_file"
}

# Create all missing features
create_route_file "sales-orders" "sales-order"
create_component_file "sales-orders" "sales-order"

create_route_file "returns" "return"
create_component_file "returns" "return"

create_route_file "suppliers" "supplier"
create_component_file "suppliers" "supplier"

create_route_file "customers" "customer"
create_component_file "customers" "customer"

create_route_file "warehouses" "warehouse"
create_component_file "warehouses" "warehouse"

create_route_file "reports" "report"
create_component_file "reports" "report"

create_route_file "financial" "financial"
create_component_file "financial" "financial"

create_route_file "lease-agreements" "lease-agreement"
create_component_file "lease-agreements" "lease-agreement"

create_route_file "settings" "setting"
create_component_file "settings" "setting"

echo "All missing route files and components created!"



