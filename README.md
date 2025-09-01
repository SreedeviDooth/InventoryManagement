# Inventory Management System

A comprehensive, full-stack inventory management system built with NestJS (backend) and Angular (frontend).

## 🏗️ Architecture

- **Backend**: NestJS API with PostgreSQL, TypeORM, JWT authentication
- **Frontend**: Angular 18 with Material Design and Tailwind CSS
- **Database**: PostgreSQL 16 with comprehensive schema
- **Containerization**: 100% Dockerized with docker-compose

## 🚀 Quickstart

### Prerequisites

- **Docker and Docker Compose** (version 3.3+)
- **Node.js 18+** (for development only)
- **At least 4GB RAM** available for containers

### 1. Clone and Setup

```bash
git clone <repository-url>
cd InventoryManagement
cp env.example .env
```

### 2. Start the System

#### **Development Environment**
```bash
# Start all services (database, API, adminer, web)
make dev

# Or manually:
docker-compose up -d
```

#### **Production Environment**
```bash
# Start production build
make prod

# Or manually:
docker-compose -f docker-compose.yml -f docker-compose.prod.yml --profile production up -d
```

### 3. Access the System

| Service | Development | Production |
|---------|-------------|------------|
| **API** | http://localhost:3000 | http://localhost:3000 |
| **Swagger Docs** | http://localhost:3000/docs | http://localhost:3000/docs |
| **Frontend** | http://localhost:4200 | http://localhost:8081 |
| **Adminer (DB)** | http://localhost:8080 | http://localhost:8080 |

### 4. Quick Commands

```bash
# Show all available commands
make help

# Start development environment
make dev

# Start production environment
make prod

# Reset database and seed demo data
make demo

# Run all tests
make test

# Run E2E tests
make test-e2e

# Check service health
make health

# View logs
make logs
```

## 🔐 Default Credentials

- **Email**: admin@example.com
- **Password**: Admin@12345
- **Role**: ADMIN

## 📁 Project Structure

```
InventoryManagement/
├── inventory-api/           # NestJS Backend
│   ├── src/
│   │   ├── modules/        # Feature modules
│   │   ├── shared/         # Common utilities
│   │   └── config/         # Configuration
│   ├── Dockerfile          # Backend container
│   └── package.json
├── inventory-web/           # Angular Frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/       # Core services
│   │   │   ├── shared/     # Shared components
│   │   │   ├── layout/     # Layout components
│   │   │   └── features/   # Feature modules
│   │   └── styles.css      # Tailwind + custom CSS
│   └── package.json
├── init-scripts/            # Database initialization
├── docker-compose.yml       # Service orchestration
└── README.md               # This file
```

## 🛠️ Backend Features

### Core Modules
- **Authentication**: JWT-based auth with refresh tokens
- **Users & Roles**: RBAC with ADMIN, MANAGER, CLERK, VIEWER
- **Companies**: Multi-tenant support
- **Inventory**: Items, categories, stock management
- **Orders**: Purchase orders, sales orders, returns
- **Financial**: Accounts, transactions, reporting
- **Warehouses**: Location management
- **Suppliers & Customers**: Partner management

### API Features
- RESTful endpoints with consistent response format
- Pagination, filtering, and sorting
- Input validation with class-validator
- Global error handling and logging
- Rate limiting and security headers
- Swagger/OpenAPI documentation

### Database Design
- PostgreSQL with proper indexing
- UUID primary keys
- Soft delete support
- Audit logging
- Multi-tenancy with company_id

## 🎨 Frontend Features

### Core Features
- **Modern Angular 18**: Standalone components and signals
- **Material Design**: Professional UI components
- **Tailwind CSS**: Utility-first styling with dark mode
- **Responsive Design**: Mobile-first approach
- **JWT Authentication**: Secure token management
- **Role-Based Access**: Granular permission control

### Key Components
- **Dashboard**: KPIs, charts, and recent activity
- **Inventory Management**: Items, categories, stock movements
- **Order Management**: PO/SO creation and fulfillment
- **Reporting**: Analytics and data visualization
- **User Management**: User creation and role assignment

### Technical Features
- Lazy-loaded modules for performance
- HTTP interceptors for authentication
- Global state management with RxJS
- Chart.js integration for data visualization
- Progressive Web App capabilities

## 🔧 Development Commands

### Backend (via Docker)

```bash
# Run migrations
docker-compose run api npm run migration:run

# Seed database
docker-compose run api npm run seed

# Run tests
docker-compose run api npm test

# Generate OpenAPI spec
docker-compose run api npm run openapi:generate
```

### Frontend

```bash
cd inventory-web

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Lint code
npm run lint

# Format code
npm run format
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh token
- `POST /api/auth/logout` - User logout

### Inventory
- `GET /api/items` - List items with pagination
- `POST /api/items` - Create new item
- `GET /api/items/:id` - Get item details
- `PATCH /api/items/:id` - Update item
- `DELETE /api/items/:id` - Soft delete item

### Stock Management
- `GET /api/stock-movements` - Stock movement ledger
- `POST /api/stock-movements` - Create stock movement
- `GET /api/items/:id/stock` - Get current stock level

### Orders
- `GET /api/purchase-orders` - List purchase orders
- `POST /api/purchase-orders` - Create PO
- `POST /api/purchase-orders/:id/receive` - Receive goods
- `GET /api/sales-orders` - List sales orders
- `POST /api/sales-orders` - Create SO
- `POST /api/sales-orders/:id/fulfill` - Fulfill order

## 📊 Business Workflows

### 1. Purchase Order Workflow
1. Create PO with supplier and items
2. Receive goods → automatic stock increase
3. View stock movements and updated levels

### 2. Sales Order Workflow
1. Create SO with customer and items
2. Fulfill order → automatic stock decrease
3. Track inventory changes

### 3. Stock Management
- Real-time stock levels
- Low stock alerts
- Stock movement history
- Inventory valuation reports

## 🔒 Security Features

- JWT authentication with refresh tokens
- Role-based access control (RBAC)
- Input validation and sanitization
- Rate limiting and CORS protection
- Secure password hashing (bcrypt)
- Audit logging for sensitive operations

## 🧪 Testing

### Backend Testing
```bash
# Unit tests
docker-compose run api npm run test

# E2E tests
docker-compose run api npm run test:e2e

# Test coverage
docker-compose run api npm run test:cov
```

### Frontend Testing
```bash
cd inventory-web

# Unit tests
npm test

# E2E tests (if configured)
npm run e2e
```

## 🚀 Deployment

### Production Build
```bash
# Backend
docker-compose -f docker-compose.prod.yml up --build

# Frontend
cd inventory-web
npm run build
# Deploy dist/ folder to web server
```

### Environment Variables
- `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASS`, `DB_NAME`
- `JWT_SECRET`, `JWT_EXPIRES_IN`
- `NODE_ENV`, `PORT`

## 🤝 Contributing

1. Follow the established code style
2. Write tests for new features
3. Update documentation
4. Ensure responsive design
5. Test in multiple browsers

## 📝 License

This project is part of the Inventory Management System.

## 🆘 Support

For issues and questions:
1. Check the documentation
2. Review existing issues
3. Create a detailed bug report
4. Provide environment details and steps to reproduce

## 🔧 Troubleshooting

### Common Issues

#### **Port Already in Use**
```bash
# Check what's using the port
sudo lsof -i :3000
sudo lsof -i :4200
sudo lsof -i :8081

# Stop conflicting services
sudo systemctl stop <service-name>

# Or use different ports in .env
PORT=3001
```

#### **Database Connection Issues**
```bash
# Check database container status
docker-compose ps db

# View database logs
docker-compose logs db

# Reset database completely
make clean
make demo
```

#### **Permission Issues on Volumes**
```bash
# Fix volume permissions
sudo chown -R $USER:$USER postgres_data/

# Or recreate volumes
docker-compose down -v
docker volume prune
```

#### **Memory Issues**
```bash
# Check available memory
free -h

# Increase Docker memory limit
# In Docker Desktop: Settings > Resources > Memory
```

### Database Operations

#### **Backup Database**
```bash
# Create backup
make backup

# Or manually:
docker-compose exec db pg_dump -U postgres inventory > backup.sql
```

#### **Restore Database**
```bash
# Restore from backup
make restore file=backup.sql

# Or manually:
docker-compose exec -T db psql -U postgres inventory < backup.sql
```

#### **Reset Database**
```bash
# Reset and seed with demo data
make demo

# Or manually:
docker-compose down -v
docker-compose up -d db
sleep 30
docker-compose run --rm api npm run seed
```

### Development Issues

#### **Frontend Build Errors**
```bash
# Clear node_modules and reinstall
cd inventory-web
rm -rf node_modules package-lock.json
npm install

# Check Angular version compatibility
ng version
```

#### **Backend Build Errors**
```bash
# Clear and rebuild
cd inventory-api
rm -rf dist node_modules package-lock.json
npm install
npm run build
```

#### **API Client Generation**
```bash
# Generate from running backend
cd inventory-web
npm run api:gen:dev

# Or specify custom API URL
API_URL=http://localhost:3000 npm run api:gen
```

### Performance Issues

#### **Slow Database Queries**
```bash
# Check database performance
docker-compose exec db psql -U postgres inventory -c "SELECT * FROM pg_stat_activity;"

# Analyze slow queries
docker-compose exec db psql -U postgres inventory -c "SELECT * FROM pg_stat_statements ORDER BY mean_time DESC LIMIT 10;"
```

#### **High Memory Usage**
```bash
# Check container resource usage
docker stats

# Restart services
docker-compose restart
```

### Logs and Debugging

#### **View All Logs**
```bash
# All services
make logs

# Specific service
make logs-api
make logs-web
make logs-db
```

#### **Debug Mode**
```bash
# Start API in debug mode
cd inventory-api
npm run start:debug

# Start frontend with verbose logging
cd inventory-web
DEBUG=* npm start
```

---

**Note**: This is a comprehensive system designed for production use. Ensure proper security measures and testing before deploying to production environments.
