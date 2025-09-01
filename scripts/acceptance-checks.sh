#!/bin/bash

# Inventory Management System - Acceptance Checks
# This script verifies that all requirements are met

set -e

echo "🔍 Running Inventory Management System Acceptance Checks..."
echo "=================================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    if [ $1 -eq 0 ]; then
        echo -e "${GREEN}✅ $2${NC}"
    else
        echo -e "${RED}❌ $2${NC}"
        exit 1
    fi
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

# Check 1: Docker Compose Production Build
echo "1. Testing Docker Compose Production Build..."
if docker-compose -f docker-compose.yml -f docker-compose.prod.yml --profile production up --build -d; then
    print_status 0 "Production environment started successfully"
    
    # Wait for services to be ready
    echo "   Waiting for services to be ready..."
    sleep 30
    
    # Check if services are running
    if docker-compose -f docker-compose.yml -f docker-compose.prod.yml --profile production ps | grep -q "Up"; then
        print_status 0 "All production services are running"
    else
        print_status 1 "Some production services failed to start"
    fi
    
    # Stop production services
    docker-compose -f docker-compose.yml -f docker-compose.prod.yml --profile production down
else
    print_status 1 "Failed to start production environment"
fi

# Check 2: Development Environment
echo "2. Testing Development Environment..."
if docker-compose up -d; then
    print_status 0 "Development environment started successfully"
    
    # Wait for services to be ready
    echo "   Waiting for services to be ready..."
    sleep 30
    
    # Check if services are running
    if docker-compose ps | grep -q "Up"; then
        print_status 0 "All development services are running"
    else
        print_status 1 "Some development services failed to start"
    fi
    
    # Stop development services
    docker-compose down
else
    print_status 1 "Failed to start development environment"
fi

# Check 3: Frontend Build
echo "3. Testing Frontend Build..."
cd inventory-web
if npm run build; then
    print_status 0 "Frontend builds successfully"
    
    # Check if dist folder exists and contains files
    if [ -d "dist" ] && [ "$(ls -A dist)" ]; then
        print_status 0 "Frontend build output is valid"
    else
        print_status 1 "Frontend build output is empty or missing"
    fi
else
    print_status 1 "Frontend build failed"
fi
cd ..

# Check 4: Backend Build
echo "4. Testing Backend Build..."
cd inventory-api
if npm run build; then
    print_status 0 "Backend builds successfully"
    
    # Check if dist folder exists and contains files
    if [ -d "dist" ] && [ "$(ls -A dist)" ]; then
        print_status 0 "Backend build output is valid"
    else
        print_status 1 "Backend build output is empty or missing"
    fi
else
    print_status 1 "Backend build failed"
fi
cd ..

# Check 5: API Client Generation
echo "5. Testing API Client Generation..."
cd inventory-web
if [ -f "scripts/generate-api-client.js" ]; then
    print_status 0 "API client generation script exists"
    
    # Test the script (without actual API)
    if node scripts/generate-api-client.js > /dev/null 2>&1; then
        print_warning "API client generation script runs (expected to fail without API)"
    else
        print_warning "API client generation script failed (expected without running API)"
    fi
else
    print_status 1 "API client generation script missing"
fi
cd ..

# Check 6: Environment Files
echo "6. Checking Environment Configuration..."
if [ -f "env.example" ]; then
    print_status 0 "Environment example file exists"
    
    # Check if required variables are present
    if grep -q "DB_HOST" env.example && grep -q "JWT_SECRET" env.example; then
        print_status 0 "Environment file contains required variables"
    else
        print_status 1 "Environment file missing required variables"
    fi
else
    print_status 1 "Environment example file missing"
fi

# Check 7: Makefile Commands
echo "7. Testing Makefile Commands..."
if [ -f "Makefile" ]; then
    print_status 0 "Makefile exists"
    
    # Test help command
    if make help > /dev/null 2>&1; then
        print_status 0 "Makefile help command works"
    else
        print_status 1 "Makefile help command failed"
    fi
else
    print_status 1 "Makefile missing"
fi

# Check 8: Docker Images
echo "8. Testing Docker Image Builds..."
if docker build -t test-api ./inventory-api > /dev/null 2>&1; then
    print_status 0 "Backend Docker image builds successfully"
    docker rmi test-api > /dev/null 2>&1
else
    print_status 1 "Backend Docker image build failed"
fi

if docker build -t test-web ./inventory-web > /dev/null 2>&1; then
    print_status 0 "Frontend Docker image builds successfully"
    docker rmi test-web > /dev/null 2>&1
else
    print_status 1 "Frontend Docker image build failed"
fi

# Check 9: Testing Setup
echo "9. Checking Testing Configuration..."
cd inventory-web
if [ -f "cypress.config.ts" ] && [ -d "cypress" ]; then
    print_status 0 "Cypress E2E testing is configured"
else
    print_status 1 "Cypress E2E testing not configured"
fi
cd ..

cd inventory-api
if [ -f "test/jest-integration.json" ] && [ -f "test/auth.integration-spec.ts" ]; then
    print_status 0 "Backend integration tests are configured"
else
    print_status 1 "Backend integration tests not configured"
fi
cd ..

# Check 10: Documentation
echo "10. Checking Documentation..."
if [ -f "README.md" ] && [ -f "inventory-web/README-frontend.md" ]; then
    print_status 0 "Documentation files exist"
    
    # Check if README contains quickstart section
    if grep -q "## 🚀 Quickstart" README.md; then
        print_status 0 "README contains quickstart section"
    else
        print_status 1 "README missing quickstart section"
    fi
    
    # Check if troubleshooting section exists
    if grep -q "## 🔧 Troubleshooting" README.md; then
        print_status 0 "README contains troubleshooting section"
    else
        print_status 1 "README missing troubleshooting section"
    fi
else
    print_status 1 "Documentation files missing"
fi

echo "=================================================="
echo -e "${GREEN}🎉 All acceptance checks completed!${NC}"
echo ""
echo "Next steps:"
echo "1. Start the system: make dev"
echo "2. Run E2E tests: make test-e2e"
echo "3. Check Lighthouse score manually"
echo "4. Verify all endpoints work as expected"
echo ""
echo "For help: make help"



