# Architecture - Inventory Management System

## Overview

This document defines the comprehensive system architecture for the Inventory Management System, including component design, system interactions, deployment architecture, and technical implementation details. The architecture follows modern microservices principles while maintaining enterprise-grade reliability and scalability.

## System Architecture Overview

### High-Level Architecture

```mermaid
graph TB
    subgraph "Client Layer"
        Web[Web Application<br/>Angular 18]
        Mobile[Mobile Web<br/>Responsive Design]
        API[API Clients<br/>Third-party Integrations]
    end

    subgraph "Presentation Layer"
        LB[Load Balancer<br/>NGINX/HAProxy]
        CDN[CDN<br/>Static Assets]
        WAF[Web Application Firewall<br/>Security Protection]
    end

    subgraph "Application Layer"
        API_GW[API Gateway<br/>NestJS]
        Auth[Authentication Service<br/>JWT + RBAC]
        Core[Core Business Logic<br/>NestJS Modules]
        Queue[Message Queue<br/>Redis/RabbitMQ]
    end

    subgraph "Data Layer"
        DB[(PostgreSQL<br/>Primary Database)]
        Cache[(Redis<br/>Caching & Sessions)]
        Search[(Elasticsearch<br/>Search & Analytics)]
        Storage[File Storage<br/>S3/Blob Storage]
    end

    subgraph "Infrastructure Layer"
        Docker[Docker Containers]
        K8s[Kubernetes<br/>Orchestration]
        Monitor[Monitoring<br/>Prometheus + Grafana]
        Log[Logging<br/>ELK Stack]
    end

    Web --> LB
    Mobile --> LB
    API --> LB
    LB --> WAF
    WAF --> API_GW
    API_GW --> Auth
    API_GW --> Core
    Core --> Queue
    Core --> DB
    Core --> Cache
    Core --> Search
    Core --> Storage
    Auth --> DB
    Auth --> Cache
    Queue --> Core
    Monitor --> Core
    Monitor --> DB
    Log --> Core
    Log --> DB
```

## Component Architecture

### 1. Frontend Architecture (Angular 18)

#### Component Structure
```
src/
├── app/
│   ├── core/                    # Core functionality
│   │   ├── guards/             # Route guards
│   │   ├── interceptors/       # HTTP interceptors
│   │   ├── services/           # Core services
│   │   └── models/             # Core data models
│   ├── shared/                 # Shared components
│   │   ├── components/         # Reusable UI components
│   │   ├── directives/         # Custom directives
│   │   ├── pipes/              # Custom pipes
│   │   └── utils/              # Utility functions
│   ├── features/               # Feature modules
│   │   ├── auth/               # Authentication
│   │   ├── dashboard/          # Dashboard views
│   │   ├── inventory/          # Inventory management
│   │   ├── orders/             # Order management
│   │   ├── reports/            # Reporting & analytics
│   │   └── admin/              # Administration
│   └── app.component.ts        # Root component
├── assets/                     # Static assets
├── environments/               # Environment configs
└── styles/                     # Global styles
```

#### State Management
```typescript
// NgRx Store Structure
interface AppState {
  auth: AuthState;
  inventory: InventoryState;
  orders: OrdersState;
  reports: ReportsState;
  ui: UIState;
}

interface InventoryState {
  items: Item[];
  categories: Category[];
  warehouses: Warehouse[];
  stockMovements: StockMovement[];
  loading: boolean;
  error: string | null;
}
```

#### Service Architecture
```typescript
@Injectable({
  providedIn: 'root'
})
export class InventoryService {
  constructor(
    private http: HttpClient,
    private store: Store<AppState>
  ) {}

  getItems(filters: ItemFilters): Observable<Item[]> {
    return this.http.get<Item[]>('/api/items', { params: filters })
      .pipe(
        tap(items => this.store.dispatch(loadItemsSuccess({ items }))),
        catchError(error => {
          this.store.dispatch(loadItemsFailure({ error }));
          return throwError(error);
        })
      );
  }
}
```

### 2. Backend Architecture (NestJS)

#### Module Structure
```
src/
├── main.ts                     # Application entry point
├── app.module.ts              # Root module
├── modules/
│   ├── auth/                  # Authentication module
│   │   ├── auth.module.ts
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── guards/
│   │   ├── strategies/
│   │   └── dto/
│   ├── users/                 # User management
│   ├── inventory/             # Inventory management
│   ├── orders/                # Order management
│   ├── financial/             # Financial management
│   ├── reporting/             # Reporting & analytics
│   └── common/                # Common utilities
├── shared/                    # Shared resources
│   ├── decorators/
│   ├── filters/
│   ├── interceptors/
│   ├── pipes/
│   └── guards/
└── config/                    # Configuration
```

#### Service Layer Architecture
```typescript
@Injectable()
export class InventoryService {
  constructor(
    @InjectRepository(Item)
    private itemRepository: Repository<Item>,
    @InjectRepository(StockMovement)
    private stockMovementRepository: Repository<StockMovement>,
    private eventEmitter: EventEmitter2
  ) {}

  async createStockMovement(movementData: CreateStockMovementDto): Promise<StockMovement> {
    // Validate movement
    await this.validateStockMovement(movementData);
    
    // Create movement
    const movement = this.stockMovementRepository.create(movementData);
    const savedMovement = await this.stockMovementRepository.save(movement);
    
    // Update inventory levels
    await this.updateInventoryLevels(movementData);
    
    // Emit events
    this.eventEmitter.emit('stock.movement.created', savedMovement);
    
    return savedMovement;
  }
}
```

#### Controller Architecture
```typescript
@Controller('inventory')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiTags('Inventory Management')
export class InventoryController {
  constructor(private inventoryService: InventoryService) {}

  @Get('items')
  @Roles('admin', 'manager', 'clerk')
  @Permissions('inventory:read')
  async getItems(@Query() filters: GetItemsDto): Promise<PaginatedResponse<Item>> {
    return this.inventoryService.getItems(filters);
  }

  @Post('items')
  @Roles('admin', 'manager', 'clerk')
  @Permissions('inventory:write')
  @UseInterceptors(FileInterceptor('image'))
  async createItem(
    @Body() createItemDto: CreateItemDto,
    @UploadedFile() image?: Express.Multer.File
  ): Promise<Item> {
    return this.inventoryService.createItem(createItemDto, image);
  }
}
```

### 3. Database Architecture

#### Database Schema Design
```sql
-- Core tables with proper indexing
CREATE TABLE companies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    -- ... other fields
);

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id),
    email VARCHAR(255) NOT NULL,
    -- ... other fields
);

-- Composite indexes for performance
CREATE INDEX idx_users_company_email ON users(company_id, email);
CREATE INDEX idx_items_company_sku ON items(company_id, sku);
CREATE INDEX idx_stock_movements_company_date ON stock_movements(company_id, created_at);

-- Partitioning for large tables
CREATE TABLE stock_movements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    -- ... other fields
) PARTITION BY RANGE (created_at);

-- Create partitions by month
CREATE TABLE stock_movements_2024_01 PARTITION OF stock_movements
    FOR VALUES FROM ('2024-01-01') TO ('2024-02-01');
```

#### Data Access Patterns
```typescript
@EntityRepository(Item)
export class ItemRepository extends Repository<Item> {
  async findByCompanyWithFilters(
    companyId: string,
    filters: ItemFilters,
    pagination: PaginationOptions
  ): Promise<[Item[], number]> {
    const queryBuilder = this.createQueryBuilder('item')
      .leftJoinAndSelect('item.category', 'category')
      .leftJoinAndSelect('item.warehouses', 'warehouse')
      .where('item.company_id = :companyId', { companyId });

    // Apply filters
    if (filters.search) {
      queryBuilder.andWhere(
        '(item.name ILIKE :search OR item.sku ILIKE :search)',
        { search: `%${filters.search}%` }
      );
    }

    if (filters.categoryId) {
      queryBuilder.andWhere('category.id = :categoryId', { categoryId: filters.categoryId });
    }

    // Apply pagination
    queryBuilder
      .skip(pagination.offset)
      .take(pagination.limit)
      .orderBy('item.created_at', 'DESC');

    return queryBuilder.getManyAndCount();
  }
}
```

## System Interactions

### 1. Core Business Flows

#### Receive Purchase Order Flow

```mermaid
sequenceDiagram
    participant Clerk
    participant API
    participant Auth
    participant PO_Service
    participant Inventory_Service
    participant DB
    participant Event_Bus

    Clerk->>API: Create PO
    API->>Auth: Validate JWT Token
    Auth->>API: Token Valid + User Info
    API->>PO_Service: Create Purchase Order
    PO_Service->>DB: Save PO + Items
    DB->>PO_Service: PO Created
    PO_Service->>Event_Bus: PO Created Event
    PO_Service->>API: PO Created Response
    API->>Clerk: PO Created Success

    Note over PO_Service,Event_Bus: PO Approval Process
    Event_Bus->>PO_Service: Send for Approval
    PO_Service->>API: Approval Required
    API->>Clerk: Approval Notification

    Note over Clerk,Inventory_Service: PO Receiving Process
    Clerk->>API: Receive PO Items
    API->>Inventory_Service: Process Receipt
    Inventory_Service->>DB: Update Inventory
    Inventory_Service->>DB: Create Stock Movements
    Inventory_Service->>Event_Bus: Inventory Updated Event
    Inventory_Service->>API: Receipt Processed
    API->>Clerk: Receipt Confirmation
```

#### Ship Sales Order Flow

```mermaid
sequenceDiagram
    participant Clerk
    participant API
    participant Auth
    participant SO_Service
    participant Inventory_Service
    participant DB
    participant Event_Bus

    Clerk->>API: Fulfill Sales Order
    API->>Auth: Validate JWT Token
    Auth->>API: Token Valid + User Info
    API->>SO_Service: Process Fulfillment
    SO_Service->>Inventory_Service: Check Stock Availability
    Inventory_Service->>DB: Query Current Stock
    DB->>Inventory_Service: Stock Levels
    Inventory_Service->>SO_Service: Stock Available

    SO_Service->>Inventory_Service: Create Stock Movements
    Inventory_Service->>DB: Update Inventory Levels
    Inventory_Service->>DB: Record Stock Movements
    Inventory_Service->>Event_Bus: Inventory Updated Event

    SO_Service->>DB: Update SO Status
    SO_Service->>Event_Bus: SO Fulfilled Event
    SO_Service->>API: Fulfillment Complete
    API->>Clerk: Fulfillment Confirmation
```

#### Return Processing Flow

```mermaid
sequenceDiagram
    participant Clerk
    participant API
    participant Auth
    participant Return_Service
    participant Inventory_Service
    participant Financial_Service
    participant DB
    participant Event_Bus

    Clerk->>API: Process Return
    API->>Auth: Validate JWT Token
    Auth->>API: Token Valid + User Info
    API->>Return_Service: Create Return
    Return_Service->>DB: Save Return + Items
    DB->>Return_Service: Return Created

    Return_Service->>Inventory_Service: Process Stock Return
    Inventory_Service->>DB: Update Inventory
    Inventory_Service->>DB: Create Stock Movements
    Inventory_Service->>Event_Bus: Inventory Updated Event

    Return_Service->>Financial_Service: Process Refund
    Financial_Service->>DB: Create Refund Transaction
    Financial_Service->>Event_Bus: Refund Processed Event

    Return_Service->>API: Return Processed
    API->>Clerk: Return Confirmation
```

#### Warehouse Transfer Flow

```mermaid
sequenceDiagram
    participant Clerk
    participant API
    participant Auth
    participant Transfer_Service
    participant Inventory_Service
    participant DB
    participant Event_Bus

    Clerk->>API: Initiate Transfer
    API->>Auth: Validate JWT Token
    Auth->>API: Token Valid + User Info
    API->>Transfer_Service: Create Transfer
    Transfer_Service->>DB: Save Transfer Request
    DB->>Transfer_Service: Transfer Created

    Transfer_Service->>Inventory_Service: Validate Source Stock
    Inventory_Service->>DB: Check Available Stock
    DB->>Inventory_Service: Stock Available
    Inventory_Service->>Transfer_Service: Stock Validated

    Transfer_Service->>Inventory_Service: Process Transfer
    Inventory_Service->>DB: Reduce Source Stock
    Inventory_Service->>DB: Increase Destination Stock
    Inventory_Service->>DB: Create Stock Movements
    Inventory_Service->>Event_Bus: Transfer Completed Event

    Transfer_Service->>API: Transfer Complete
    API->>Clerk: Transfer Confirmation
```

### 2. Authentication & Authorization Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant API
    participant Auth_Service
    participant DB
    participant Redis

    User->>Frontend: Login Credentials
    Frontend->>API: POST /auth/login
    API->>Auth_Service: Validate Credentials
    Auth_Service->>DB: Query User + Roles
    DB->>Auth_Service: User Data
    Auth_Service->>Auth_Service: Generate JWT Tokens
    Auth_Service->>Redis: Store Refresh Token
    Auth_Service->>API: JWT Tokens
    API->>Frontend: Login Success + Tokens
    Frontend->>Frontend: Store Tokens

    Note over User,Frontend: Subsequent API Calls
    User->>Frontend: Access Protected Resource
    Frontend->>API: GET /api/resource (with JWT)
    API->>Auth_Service: Validate JWT
    Auth_Service->>API: Token Valid + User Info
    API->>API: Check Permissions
    API->>API: Execute Business Logic
    API->>Frontend: Resource Data
    Frontend->>User: Display Resource
```

## Deployment Architecture

### 1. Environment Layout

#### Development Environment
```yaml
# docker-compose.dev.yml
version: '3.8'
services:
  # Database
  postgres:
    image: postgres:15
    environment:
      POSTGRES_DB: inventory_dev
      POSTGRES_USER: dev_user
      POSTGRES_PASSWORD: dev_password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  # Redis
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

  # Adminer (Database Admin)
  adminer:
    image: adminer:latest
    ports:
      - "8080:8080"
    environment:
      ADMINER_DEFAULT_SERVER: postgres

  # Backend API
  api:
    build:
      context: ./backend
      dockerfile: Dockerfile.dev
    ports:
      - "3000:3000"
    environment:
      NODE_ENV: development
      DATABASE_URL: postgresql://dev_user:dev_password@postgres:5432/inventory_dev
      REDIS_URL: redis://redis:6379
    volumes:
      - ./backend:/app
      - /app/node_modules
    depends_on:
      - postgres
      - redis

  # Frontend
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile.dev
    ports:
      - "4200:4200"
    volumes:
      - ./frontend:/app
      - /app/node_modules
    environment:
      API_URL: http://localhost:3000

volumes:
  postgres_data:
```

#### Staging Environment
```yaml
# docker-compose.staging.yml
version: '3.8'
services:
  # Load Balancer
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf
      - ./nginx/ssl:/etc/nginx/ssl
    depends_on:
      - api
      - frontend

  # Backend API
  api:
    build:
      context: ./backend
      dockerfile: Dockerfile.prod
    environment:
      NODE_ENV: staging
      DATABASE_URL: ${DATABASE_URL}
      REDIS_URL: ${REDIS_URL}
      JWT_SECRET: ${JWT_SECRET}
    deploy:
      replicas: 2
      resources:
        limits:
          cpus: '1.0'
          memory: 1G
        reservations:
          cpus: '0.5'
          memory: 512M

  # Frontend
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile.prod
    environment:
      API_URL: ${API_URL}
    deploy:
      replicas: 2
      resources:
        limits:
          cpus: '0.5'
          memory: 512M
        reservations:
          cpus: '0.25'
          memory: 256M

  # Database
  postgres:
    image: postgres:15
    environment:
      POSTGRES_DB: ${POSTGRES_DB}
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    deploy:
      resources:
        limits:
          cpus: '2.0'
          memory: 4G

  # Redis
  redis:
    image: redis:7-alpine
    command: redis-server --appendonly yes
    volumes:
      - redis_data:/data
    deploy:
      resources:
        limits:
          cpus: '0.5'
          memory: 1G

volumes:
  postgres_data:
  redis_data:
```

#### Production Environment
```yaml
# docker-compose.prod.yml
version: '3.8'
services:
  # Traefik (Reverse Proxy)
  traefik:
    image: traefik:v2.10
    command:
      - --api.insecure=false
      - --providers.docker=true
      - --providers.docker.exposedbydefault=false
      - --entrypoints.web.address=:80
      - --entrypoints.websecure.address=:443
      - --certificatesresolvers.letsencrypt.acme.email=${ACME_EMAIL}
      - --certificatesresolvers.letsencrypt.acme.storage=/letsencrypt/acme.json
      - --certificatesresolvers.letsencrypt.acme.httpchallenge.entrypoint=web
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock:ro
      - ./letsencrypt:/letsencrypt
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.traefik.rule=Host(`traefik.${DOMAIN}`)"
      - "traefik.http.routers.traefik.service=api@internal"
      - "traefik.http.routers.traefik.middlewares=auth"

  # Backend API
  api:
    build:
      context: ./backend
      dockerfile: Dockerfile.prod
    environment:
      NODE_ENV: production
      DATABASE_URL: ${DATABASE_URL}
      REDIS_URL: ${REDIS_URL}
      JWT_SECRET: ${JWT_SECRET}
      LOG_LEVEL: info
    deploy:
      replicas: 3
      resources:
        limits:
          cpus: '2.0'
          memory: 2G
        reservations:
          cpus: '1.0'
          memory: 1G
      restart_policy:
        condition: on-failure
        delay: 5s
        max_attempts: 3
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.api.rule=Host(`api.${DOMAIN}`)"
      - "traefik.http.routers.api.tls.certresolver=letsencrypt"
      - "traefik.http.services.api.loadbalancer.server.port=3000"

  # Frontend
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile.prod
    environment:
      API_URL: ${API_URL}
    deploy:
      replicas: 3
      resources:
        limits:
          cpus: '1.0'
          memory: 1G
        reservations:
          cpus: '0.5'
          memory: 512M
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.frontend.rule=Host(`${DOMAIN}`)"
      - "traefik.http.routers.frontend.tls.certresolver=letsencrypt"
      - "traefik.http.services.frontend.loadbalancer.server.port=80"

  # Database (External managed service)
  # postgres: Managed by cloud provider

  # Redis Cluster
  redis-master:
    image: redis:7-alpine
    command: redis-server --appendonly yes --requirepass ${REDIS_PASSWORD}
    volumes:
      - redis_master_data:/data
    deploy:
      resources:
        limits:
          cpus: '1.0'
          memory: 2G

  redis-replica:
    image: redis:7-alpine
    command: redis-server --slaveof redis-master 6379 --requirepass ${REDIS_PASSWORD}
    depends_on:
      - redis-master
    deploy:
      replicas: 2
      resources:
        limits:
          cpus: '0.5'
          memory: 1G

  # Monitoring
  prometheus:
    image: prom/prometheus:latest
    ports:
      - "9090:9090"
    volumes:
      - ./monitoring/prometheus.yml:/etc/prometheus/prometheus.yml
      - prometheus_data:/prometheus
    command:
      - '--config.file=/etc/prometheus/prometheus.yml'
      - '--storage.tsdb.path=/prometheus'
      - '--web.console.libraries=/etc/prometheus/console_libraries'
      - '--web.console.templates=/etc/prometheus/consoles'
      - '--storage.tsdb.retention.time=200h'
      - '--web.enable-lifecycle'

  grafana:
    image: grafana/grafana:latest
    ports:
      - "3001:3000"
    environment:
      GF_SECURITY_ADMIN_PASSWORD: ${GRAFANA_PASSWORD}
    volumes:
      - grafana_data:/var/lib/grafana

volumes:
  redis_master_data:
  prometheus_data:
  grafana_data:
```

### 2. Infrastructure Components

#### Load Balancer Configuration
```nginx
# nginx/nginx.conf
upstream api_backend {
    server api:3000;
    server api:3001;
    server api:3002;
}

upstream frontend_backend {
    server frontend:80;
    server frontend:81;
    server frontend:82;
}

server {
    listen 80;
    server_name inventory-system.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name inventory-system.com;

    ssl_certificate /etc/nginx/ssl/cert.pem;
    ssl_certificate_key /etc/nginx/ssl/key.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512;

    # Security headers
    add_header X-Frame-Options DENY;
    add_header X-Content-Type-Options nosniff;
    add_header X-XSS-Protection "1; mode=block";
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains";

    # API routes
    location /api/ {
        proxy_pass http://api_backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # Rate limiting
        limit_req zone=api burst=20 nodelay;
        limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
    }

    # Frontend routes
    location / {
        proxy_pass http://frontend_backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

#### Dockerfile Configurations

**Backend Dockerfile**
```dockerfile
# backend/Dockerfile.prod
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

FROM node:18-alpine AS production

WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./

# Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nestjs -u 1001
USER nestjs

EXPOSE 3000
CMD ["node", "dist/main"]
```

**Frontend Dockerfile**
```dockerfile
# frontend/Dockerfile.prod
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:alpine AS production

# Copy built application
COPY --from=builder /app/dist/inventory-system /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## Performance & Scalability

### 1. Caching Strategy

#### Redis Caching Layers
```typescript
@Injectable()
export class CacheService {
  constructor(
    private redis: Redis,
    private configService: ConfigService
  ) {}

  // User session caching
  async cacheUserSession(userId: string, sessionData: any): Promise<void> {
    const key = `session:${userId}`;
    await this.redis.setex(key, 3600, JSON.stringify(sessionData));
  }

  // Inventory data caching
  async cacheInventoryData(companyId: string, data: any): Promise<void> {
    const key = `inventory:${companyId}`;
    await this.redis.setex(key, 300, JSON.stringify(data));
  }

  // Report result caching
  async cacheReportResult(reportId: string, result: any): Promise<void> {
    const key = `report:${reportId}`;
    await this.redis.setex(key, 1800, JSON.stringify(result));
  }
}
```

#### Database Query Optimization
```typescript
@EntityRepository(Item)
export class ItemRepository extends Repository<Item> {
  async getItemsWithCache(
    companyId: string,
    filters: ItemFilters
  ): Promise<Item[]> {
    const cacheKey = `items:${companyId}:${JSON.stringify(filters)}`;
    
    // Try cache first
    const cached = await this.cacheService.get(cacheKey);
    if (cached) {
      return JSON.parse(cached);
    }

    // Query database
    const items = await this.findByCompanyWithFilters(companyId, filters);
    
    // Cache result
    await this.cacheService.set(cacheKey, JSON.stringify(items), 300);
    
    return items;
  }
}
```

### 2. Database Optimization

#### Connection Pooling
```typescript
// database.config.ts
export const databaseConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  synchronize: false,
  logging: process.env.NODE_ENV === 'development',
  extra: {
    max: 20, // Maximum connections
    min: 5,  // Minimum connections
    acquire: 30000, // Connection acquire timeout
    idle: 10000,    // Connection idle timeout
  },
  pool: {
    max: 20,
    min: 5,
    acquire: 30000,
    idle: 10000,
  },
};
```

#### Query Optimization
```typescript
// Optimized queries with proper indexing
async getInventorySummary(companyId: string): Promise<InventorySummary> {
  return this.createQueryBuilder('item')
    .select([
      'COUNT(item.id) as total_items',
      'SUM(item.cost * COALESCE(ws.quantity, 0)) as total_value',
      'AVG(item.cost) as average_cost'
    ])
    .leftJoin('item.warehouse_stocks', 'ws')
    .where('item.company_id = :companyId', { companyId })
    .andWhere('item.is_active = true')
    .getRawOne();
}
```

### 3. Horizontal Scaling

#### Load Balancing Strategy
```typescript
// Health check endpoint for load balancer
@Controller('health')
export class HealthController {
  @Get()
  async check(): Promise<HealthCheckResult> {
    const checks = await Promise.all([
      this.checkDatabase(),
      this.checkRedis(),
      this.checkExternalServices()
    ]);

    const isHealthy = checks.every(check => check.status === 'up');
    
    return {
      status: isHealthy ? 'healthy' : 'unhealthy',
      timestamp: new Date().toISOString(),
      checks
    };
  }

  private async checkDatabase(): Promise<HealthCheck> {
    try {
      await this.dataSource.query('SELECT 1');
      return { name: 'database', status: 'up' };
    } catch (error) {
      return { name: 'database', status: 'down', error: error.message };
    }
  }
}
```

## Monitoring & Observability

### 1. Application Monitoring

#### Prometheus Metrics
```typescript
// metrics.service.ts
@Injectable()
export class MetricsService {
  private readonly httpRequestsTotal = new Counter({
    name: 'http_requests_total',
    help: 'Total number of HTTP requests',
    labelNames: ['method', 'route', 'status_code']
  });

  private readonly httpRequestDuration = new Histogram({
    name: 'http_request_duration_seconds',
    help: 'HTTP request duration in seconds',
    labelNames: ['method', 'route']
  });

  recordHttpRequest(method: string, route: string, statusCode: number, duration: number): void {
    this.httpRequestsTotal.inc({ method, route, status_code: statusCode });
    this.httpRequestDuration.observe({ method, route }, duration);
  }
}
```

#### Health Checks
```typescript
@Controller('health')
export class HealthController {
  constructor(
    private health: HealthCheckService,
    private db: TypeOrmHealthIndicator,
    private redis: RedisHealthIndicator
  ) {}

  @Get()
  @HealthCheck()
  check() {
    return this.health.check([
      () => this.db.pingCheck('database'),
      () => this.redis.pingCheck('redis'),
    ]);
  }
}
```

### 2. Logging Strategy

#### Structured Logging
```typescript
// logger.service.ts
@Injectable()
export class LoggerService {
  private logger = new Logger();

  logOperation(
    operation: string,
    userId: string,
    companyId: string,
    details: any
  ): void {
    this.logger.log({
      timestamp: new Date().toISOString(),
      level: 'info',
      operation,
      userId,
      companyId,
      details,
      traceId: this.getTraceId()
    });
  }

  logError(
    error: Error,
    userId: string,
    companyId: string,
    context: string
  ): void {
    this.logger.error({
      timestamp: new Date().toISOString(),
      level: 'error',
      error: {
        message: error.message,
        stack: error.stack,
        name: error.name
      },
      userId,
      companyId,
      context,
      traceId: this.getTraceId()
    });
  }
}
```

## Security Architecture

### 1. Network Security

#### Security Groups & Firewall Rules
```yaml
# Security group configuration
security_groups:
  web_tier:
    - port: 80
      source: 0.0.0.0/0
      protocol: tcp
    - port: 443
      source: 0.0.0.0/0
      protocol: tcp
  
  application_tier:
    - port: 3000
      source: web_tier
      protocol: tcp
  
  database_tier:
    - port: 5432
      source: application_tier
      protocol: tcp
    - port: 6379
      source: application_tier
      protocol: tcp
```

### 2. Application Security

#### Security Headers
```typescript
// security.middleware.ts
@Injectable()
export class SecurityMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // Security headers
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    res.setHeader('Content-Security-Policy', "default-src 'self'");
    
    next();
  }
}
```

## Conclusion

This comprehensive architecture provides:

- **Scalable Design**: Microservices architecture with horizontal scaling
- **High Performance**: Optimized database queries and caching strategies
- **Security First**: Multi-layered security with compliance readiness
- **Monitoring & Observability**: Comprehensive monitoring and logging
- **DevOps Ready**: Containerized deployment with infrastructure as code
- **Enterprise Grade**: Production-ready with disaster recovery

The architecture supports the business requirements while maintaining technical excellence and operational efficiency.



