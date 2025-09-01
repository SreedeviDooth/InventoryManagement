.PHONY: help install dev prod test clean demo backup restore

help: ## Show this help message
	@echo 'Usage: make [target]'
	@echo ''
	@echo 'Targets:'
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  %-15s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

install: ## Install all dependencies
	@echo "Installing backend dependencies..."
	cd inventory-api && npm install
	@echo "Installing frontend dependencies..."
	cd inventory-web && npm install

dev: ## Start development environment
	@echo "Starting development environment..."
	docker-compose -f docker-compose.yml -f docker-compose.simple.yml -f docker-compose.dev.yml up -d
	@echo "Development environment started!"
	@echo "API: http://localhost:3000"
	@echo "Frontend: http://localhost:4201"
	@echo "Adminer: http://localhost:8080"
	@echo "To start frontend dev server: cd inventory-web && npm start"

prod: ## Start production environment
	@echo "Starting production environment..."
	docker-compose -f docker-compose.yml -f docker-compose.prod.yml --profile production up -d
	@echo "Production environment started!"
	@echo "API: http://localhost:3000"
	@echo "Frontend: http://localhost:8081"
	@echo "Adminer: http://localhost:8080"

stop: ## Stop all services
	@echo "Stopping all services..."
	docker-compose -f docker-compose.yml -f docker-compose.simple.yml -f docker-compose.dev.yml down

stop-prod: ## Stop production services
	@echo "Stopping production services..."
	docker-compose -f docker-compose.yml -f docker-compose.prod.yml --profile production down

clean: ## Clean up containers, images, and volumes
	@echo "Cleaning up Docker resources..."
	docker-compose down -v --remove-orphans
	docker system prune -f

test: ## Run all tests
	@echo "Running backend tests..."
	cd inventory-api && npm test
	@echo "Running frontend tests..."
	cd inventory-web && npm test

test-e2e: ## Run E2E tests
	@echo "Starting services for E2E testing..."
	docker-compose up -d db api
	@echo "Waiting for services to be ready..."
	sleep 30
	@echo "Running E2E tests..."
	cd inventory-web && npm run test:e2e

demo: ## Reset database and seed with demo data
	@echo "Resetting database and seeding demo data..."
	docker-compose down -v
	docker-compose up -d db
	@echo "Waiting for database to be ready..."
	sleep 30
	docker-compose run --rm api npm run seed
	@echo "Demo data seeded successfully!"
	@echo "Login: admin@example.com / Admin@12345"

backup: ## Backup database
	@echo "Creating database backup..."
	docker-compose exec db pg_dump -U postgres inventory > backup_$(shell date +%Y%m%d_%H%M%S).sql
	@echo "Backup created successfully!"

restore: ## Restore database from backup file
	@if [ -z "$(file)" ]; then \
		echo "Usage: make restore file=backup_file.sql"; \
		exit 1; \
	fi
	@echo "Restoring database from $(file)..."
	docker-compose exec -T db psql -U postgres inventory < $(file)
	@echo "Database restored successfully!"

logs: ## Show logs for all services
	docker-compose logs -f

logs-api: ## Show API logs
	docker-compose logs -f api

logs-web: ## Show frontend logs
	docker-compose logs -f web

logs-db: ## Show database logs
	docker-compose logs -f db

build: ## Build all Docker images
	@echo "Building Docker images..."
	docker-compose build --no-cache

build-prod: ## Build production Docker images
	@echo "Building production Docker images..."
	docker-compose -f docker-compose.yml -f docker-compose.prod.yml --profile production build --no-cache

api-gen: ## Generate API client from OpenAPI spec
	@echo "Generating API client..."
	cd inventory-web && npm run api:gen

lint: ## Run linting on all projects
	@echo "Linting backend..."
	cd inventory-api && npm run lint
	@echo "Linting frontend..."
	cd inventory-web && npm run lint

format: ## Format code in all projects
	@echo "Formatting backend..."
	cd inventory-api && npm run format
	@echo "Formatting frontend..."
	cd inventory-web && npm run format

health: ## Check health of all services
	@echo "Checking service health..."
	@echo "Database: $(shell curl -s http://localhost:3000/health | grep -q "healthy" && echo "✅" || echo "❌")"
	@echo "API: $(shell curl -s http://localhost:3000/health | grep -q "healthy" && echo "✅" || echo "❌")"
	@echo "Frontend: $(shell curl -s http://localhost:4200/health | grep -q "healthy" && echo "✅" || echo "❌")"

status: ## Show status of all services
	docker-compose ps

update: ## Update dependencies in all projects
	@echo "Updating backend dependencies..."
	cd inventory-api && npm update
	@echo "Updating frontend dependencies..."
	cd inventory-web && npm update



