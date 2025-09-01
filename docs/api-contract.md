# API Contract - Inventory Management System

## Overview

This document defines the RESTful API contract for the Inventory Management System, including endpoint specifications, request/response schemas, authentication, and common patterns. The API follows REST principles and OpenAPI 3.0 specifications.

## Base Information

- **Base URL**: `https://api.inventory-system.com/v1`
- **Content Type**: `application/json`
- **Authentication**: JWT Bearer Token
- **API Version**: v1
- **Rate Limiting**: 1000 requests per hour per user

## Authentication

### JWT Token Structure

```json
{
  "header": {
    "alg": "HS256",
    "typ": "JWT"
  },
  "payload": {
    "sub": "user-uuid",
    "company_id": "company-uuid",
    "roles": ["admin", "manager"],
    "permissions": ["inventory:read", "inventory:write"],
    "iat": 1640995200,
    "exp": 1641081600,
    "jti": "token-uuid"
  }
}
```

### Authentication Endpoints

#### POST /auth/login
**Description**: Authenticate user and receive JWT token

**Request Body**:
```json
{
  "email": "user@company.com",
  "password": "securePassword123"
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expires_in": 3600,
    "token_type": "Bearer",
    "user": {
      "id": "user-uuid",
      "email": "user@company.com",
      "first_name": "John",
      "last_name": "Doe",
      "roles": ["manager"],
      "company_id": "company-uuid"
    }
  }
}
```

#### POST /auth/refresh
**Description**: Refresh expired access token

**Request Body**:
```json
{
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response**: Same as login response

#### POST /auth/logout
**Description**: Invalidate current token

**Headers**: `Authorization: Bearer {token}`

**Response**:
```json
{
  "success": true,
  "message": "Successfully logged out"
}
```

## Common Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation completed successfully",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": [
      {
        "field": "email",
        "message": "Invalid email format"
      }
    ]
  },
  "timestamp": "2024-01-01T00:00:00Z"
}
```

### Paginated Response
```json
{
  "success": true,
  "data": {
    "items": [ ... ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 150,
      "total_pages": 8,
      "has_next": true,
      "has_prev": false
    }
  }
}
```

## Common Query Parameters

### Pagination
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20, max: 100)
- `offset`: Alternative to page (default: 0)

### Filtering
- `search`: Text search across multiple fields
- `filter[field]`: Filter by specific field value
- `filter[field][operator]`: Filter with operator (eq, ne, gt, lt, gte, lte, in, nin, like)

### Sorting
- `sort`: Sort field (default: created_at)
- `order`: Sort order (asc, desc, default: desc)

### Date Ranges
- `date_from`: Start date (ISO 8601)
- `date_to`: End date (ISO 8601)
- `date_field`: Field to filter on (created_at, updated_at, etc.)

## User Management API

### Users

#### GET /users
**Description**: List users with pagination and filtering

**Query Parameters**:
- `search`: Search by name or email
- `filter[role_id]`: Filter by role
- `filter[is_active]`: Filter by active status
- `sort`: Sort by field (name, email, created_at)
- `page`, `limit`: Pagination

**Response**:
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "user-uuid",
        "email": "user@company.com",
        "first_name": "John",
        "last_name": "Doe",
        "is_active": true,
        "roles": [
          {
            "id": "role-uuid",
            "name": "Manager",
            "description": "Business manager role"
          }
        ],
        "last_login_at": "2024-01-01T10:00:00Z",
        "created_at": "2024-01-01T00:00:00Z"
      }
    ],
    "pagination": { ... }
  }
}
```

#### POST /users
**Description**: Create new user

**Request Body**:
```json
{
  "email": "newuser@company.com",
  "first_name": "Jane",
  "last_name": "Smith",
  "phone": "+1234567890",
  "role_ids": ["role-uuid-1", "role-uuid-2"],
  "is_active": true
}
```

**Response**: Created user object

#### GET /users/{id}
**Description**: Get user by ID

**Response**: Single user object

#### PUT /users/{id}
**Description**: Update user

**Request Body**: Same as POST, all fields optional

**Response**: Updated user object

#### DELETE /users/{id}
**Description**: Soft delete user

**Response**:
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

### Roles

#### GET /roles
**Description**: List roles

**Response**:
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "role-uuid",
        "name": "Manager",
        "description": "Business manager role",
        "permissions": [
          {
            "id": "permission-uuid",
            "name": "inventory:read",
            "description": "Read inventory data"
          }
        ],
        "is_system_role": false,
        "is_active": true
      }
    ]
  }
}
```

#### POST /roles
**Description**: Create new role

**Request Body**:
```json
{
  "name": "Custom Role",
  "description": "Custom role description",
  "permission_ids": ["permission-uuid-1", "permission-uuid-2"]
}
```

## Inventory Management API

### Items

#### GET /items
**Description**: List inventory items

**Query Parameters**:
- `search`: Search by SKU, name, or description
- `filter[category_id]`: Filter by category
- `filter[warehouse_id]`: Filter by warehouse
- `filter[is_active]`: Filter by active status
- `filter[is_tracked]`: Filter by tracking status
- `sort`: Sort by field (name, sku, cost, created_at)

**Response**:
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "item-uuid",
        "sku": "ITEM-001",
        "name": "Product Name",
        "description": "Product description",
        "category": {
          "id": "category-uuid",
          "name": "Electronics"
        },
        "unit_of_measure": "EA",
        "cost": 25.50,
        "selling_price": 49.99,
        "reorder_point": 10,
        "safety_stock": 5,
        "current_stock": 15,
        "is_active": true,
        "is_tracked": true,
        "created_at": "2024-01-01T00:00:00Z"
      }
    ],
    "pagination": { ... }
  }
}
```

#### POST /items
**Description**: Create new item

**Request Body**:
```json
{
  "sku": "ITEM-001",
  "name": "Product Name",
  "description": "Product description",
  "category_id": "category-uuid",
  "unit_of_measure": "EA",
  "cost": 25.50,
  "selling_price": 49.99,
  "reorder_point": 10,
  "safety_stock": 5,
  "max_stock": 100,
  "weight": 0.5,
  "dimensions": "10x5x2 cm",
  "barcode": "1234567890123"
}
```

#### GET /items/{id}
**Description**: Get item by ID

**Response**: Single item object with detailed information

#### PUT /items/{id}
**Description**: Update item

**Request Body**: Same as POST, all fields optional

#### DELETE /items/{id}
**Description**: Soft delete item

### Categories

#### GET /categories
**Description**: List categories with hierarchy

**Query Parameters**:
- `parent_id`: Filter by parent category
- `is_active`: Filter by active status

**Response**:
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "category-uuid",
        "name": "Electronics",
        "description": "Electronic products",
        "parent_id": null,
        "children": [
          {
            "id": "subcategory-uuid",
            "name": "Computers",
            "description": "Computer products",
            "parent_id": "category-uuid",
            "children": []
          }
        ],
        "item_count": 25,
        "is_active": true
      }
    ]
  }
}
```

#### POST /categories
**Description**: Create new category

**Request Body**:
```json
{
  "name": "New Category",
  "description": "Category description",
  "parent_id": "parent-category-uuid",
  "sort_order": 1
}
```

### Stock Movements

#### GET /stock-movements
**Description**: List stock movements

**Query Parameters**:
- `filter[item_id]`: Filter by item
- `filter[warehouse_id]`: Filter by warehouse
- `filter[movement_type]`: Filter by type (IN, OUT, ADJUST, TRANSFER)
- `filter[reference_type]`: Filter by reference type
- `filter[reference_id]`: Filter by reference ID
- `date_from`, `date_to`: Filter by date range

**Response**:
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "movement-uuid",
        "movement_type": "IN",
        "item": {
          "id": "item-uuid",
          "sku": "ITEM-001",
          "name": "Product Name"
        },
        "warehouse": {
          "id": "warehouse-uuid",
          "name": "Main Warehouse"
        },
        "quantity": 100,
        "unit_cost": 25.50,
        "total_cost": 2550.00,
        "reference_type": "PURCHASE_ORDER",
        "reference_id": "po-uuid",
        "notes": "Received from supplier",
        "created_by": {
          "id": "user-uuid",
          "name": "John Doe"
        },
        "created_at": "2024-01-01T10:00:00Z"
      }
    ],
    "pagination": { ... }
  }
}
```

#### POST /stock-movements
**Description**: Create stock movement

**Request Body**:
```json
{
  "movement_type": "IN",
  "item_id": "item-uuid",
  "warehouse_id": "warehouse-uuid",
  "quantity": 100,
  "unit_cost": 25.50,
  "reference_type": "PURCHASE_ORDER",
  "reference_id": "po-uuid",
  "notes": "Received from supplier"
}
```

## Purchase Order API

### Purchase Orders

#### GET /purchase-orders
**Description**: List purchase orders

**Query Parameters**:
- `search`: Search by PO number
- `filter[supplier_id]`: Filter by supplier
- `filter[warehouse_id]`: Filter by warehouse
- `filter[status]`: Filter by status
- `filter[created_by]`: Filter by creator
- `date_from`, `date_to`: Filter by order date

**Response**:
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "po-uuid",
        "po_number": "PO-2024-001",
        "supplier": {
          "id": "supplier-uuid",
          "name": "Supplier Name"
        },
        "warehouse": {
          "id": "warehouse-uuid",
          "name": "Main Warehouse"
        },
        "status": "APPROVED",
        "order_date": "2024-01-01",
        "expected_delivery_date": "2024-01-15",
        "subtotal": 2500.00,
        "tax_amount": 250.00,
        "shipping_amount": 100.00,
        "total_amount": 2850.00,
        "created_by": {
          "id": "user-uuid",
          "name": "John Doe"
        },
        "approved_by": {
          "id": "approver-uuid",
          "name": "Jane Smith"
        },
        "approved_at": "2024-01-01T09:00:00Z",
        "created_at": "2024-01-01T08:00:00Z"
      }
    ],
    "pagination": { ... }
  }
}
```

#### POST /purchase-orders
**Description**: Create purchase order

**Request Body**:
```json
{
  "supplier_id": "supplier-uuid",
  "warehouse_id": "warehouse-uuid",
  "expected_delivery_date": "2024-01-15",
  "delivery_address": "123 Main St, City, State",
  "special_instructions": "Handle with care",
  "items": [
    {
      "item_id": "item-uuid",
      "quantity": 100,
      "unit_cost": 25.00
    }
  ]
}
```

#### GET /purchase-orders/{id}
**Description**: Get purchase order by ID

**Response**: Purchase order with line items

#### PUT /purchase-orders/{id}
**Description**: Update purchase order

**Request Body**: Same as POST, all fields optional

#### POST /purchase-orders/{id}/approve
**Description**: Approve purchase order

**Request Body**:
```json
{
  "notes": "Approved for purchase"
}
```

#### POST /purchase-orders/{id}/receive
**Description**: Receive items from purchase order

**Request Body**:
```json
{
  "items": [
    {
      "item_id": "item-uuid",
      "quantity_received": 95,
      "notes": "5 items damaged in transit"
    }
  ],
  "receiving_notes": "Items received with some damage"
}
```

### Purchase Order Items

#### GET /purchase-orders/{id}/items
**Description**: List items for purchase order

**Response**: Array of purchase order items

## Sales Order API

### Sales Orders

#### GET /sales-orders
**Description**: List sales orders

**Query Parameters**:
- `search`: Search by SO number
- `filter[customer_id]`: Filter by customer
- `filter[warehouse_id]`: Filter by warehouse
- `filter[status]`: Filter by status
- `filter[created_by]`: Filter by creator
- `date_from`, `date_to`: Filter by order date

**Response**:
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "so-uuid",
        "so_number": "SO-2024-001",
        "customer": {
          "id": "customer-uuid",
          "name": "Customer Name"
        },
        "warehouse": {
          "id": "warehouse-uuid",
          "name": "Main Warehouse"
        },
        "status": "CONFIRMED",
        "order_date": "2024-01-01",
        "expected_ship_date": "2024-01-03",
        "subtotal": 500.00,
        "tax_amount": 50.00,
        "shipping_amount": 25.00,
        "discount_amount": 0.00,
        "total_amount": 575.00,
        "created_by": {
          "id": "user-uuid",
          "name": "John Doe"
        },
        "created_at": "2024-01-01T10:00:00Z"
      }
    ],
    "pagination": { ... }
  }
}
```

#### POST /sales-orders
**Description**: Create sales order

**Request Body**:
```json
{
  "customer_id": "customer-uuid",
  "warehouse_id": "warehouse-uuid",
  "expected_ship_date": "2024-01-03",
  "ship_to_address": "456 Customer St, City, State",
  "special_instructions": "Gift wrapping requested",
  "items": [
    {
      "item_id": "item-uuid",
      "quantity": 2,
      "unit_price": 250.00
    }
  ]
}
```

#### GET /sales-orders/{id}
**Description**: Get sales order by ID

**Response**: Sales order with line items

#### PUT /sales-orders/{id}
**Description**: Update sales order

**Request Body**: Same as POST, all fields optional

#### POST /sales-orders/{id}/fulfill
**Description**: Fulfill sales order

**Request Body**:
```json
{
  "items": [
    {
      "item_id": "item-uuid",
      "quantity_shipped": 2,
      "tracking_number": "TRK123456789"
    }
  ],
  "shipping_notes": "Items shipped via express delivery"
}
```

## Financial API

### Accounts

#### GET /accounts
**Description**: List financial accounts

**Query Parameters**:
- `filter[type]`: Filter by account type
- `filter[category]`: Filter by account category
- `filter[is_active]`: Filter by active status

**Response**:
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "account-uuid",
        "account_number": "1000",
        "name": "Cash",
        "type": "ASSET",
        "category": "Current Assets",
        "balance": 50000.00,
        "currency_code": "USD",
        "is_active": true
      }
    ]
  }
}
```

### Transactions

#### GET /transactions
**Description**: List financial transactions

**Query Parameters**:
- `filter[account_id]`: Filter by account
- `filter[reference_type]`: Filter by reference type
- `filter[reference_id]`: Filter by reference ID
- `date_from`, `date_to`: Filter by transaction date

**Response**:
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "transaction-uuid",
        "transaction_date": "2024-01-01",
        "description": "Purchase order payment",
        "amount": 2850.00,
        "debit_account": {
          "id": "account-uuid",
          "name": "Accounts Payable"
        },
        "credit_account": {
          "id": "account-uuid",
          "name": "Cash"
        },
        "reference_type": "PURCHASE_ORDER",
        "reference_id": "po-uuid",
        "created_by": {
          "id": "user-uuid",
          "name": "John Doe"
        },
        "created_at": "2024-01-01T11:00:00Z"
      }
    ],
    "pagination": { ... }
  }
}
```

## Reporting API

### Reports

#### GET /reports/inventory-valuation
**Description**: Get inventory valuation report

**Query Parameters**:
- `warehouse_id`: Filter by warehouse
- `category_id`: Filter by category
- `valuation_method`: FIFO, LIFO, or AVERAGE
- `as_of_date`: Valuation date (default: current date)

**Response**:
```json
{
  "success": true,
  "data": {
    "report_date": "2024-01-01",
    "valuation_method": "FIFO",
    "summary": {
      "total_items": 150,
      "total_value": 125000.00,
      "total_cost": 100000.00,
      "total_margin": 25000.00
    },
    "by_category": [
      {
        "category_name": "Electronics",
        "item_count": 50,
        "total_value": 50000.00,
        "total_cost": 40000.00,
        "margin_percentage": 20.0
      }
    ],
    "by_warehouse": [
      {
        "warehouse_name": "Main Warehouse",
        "item_count": 100,
        "total_value": 80000.00,
        "total_cost": 65000.00,
        "margin_percentage": 18.75
      }
    ]
  }
}
```

#### GET /reports/low-stock
**Description**: Get low stock report

**Query Parameters**:
- `warehouse_id`: Filter by warehouse
- `threshold_percentage`: Stock level threshold (default: 20%)

**Response**:
```json
{
  "success": true,
  "data": {
    "report_date": "2024-01-01",
    "threshold_percentage": 20,
    "items": [
      {
        "item_id": "item-uuid",
        "sku": "ITEM-001",
        "name": "Product Name",
        "current_stock": 8,
        "reorder_point": 10,
        "safety_stock": 5,
        "days_until_stockout": 3,
        "last_movement_date": "2024-01-01T10:00:00Z"
      }
    ]
  }
}
```

#### GET /reports/sales-by-period
**Description**: Get sales report by period

**Query Parameters**:
- `period`: daily, weekly, monthly, quarterly, yearly
- `date_from`, `date_to`: Date range
- `warehouse_id`: Filter by warehouse
- `category_id`: Filter by category

**Response**:
```json
{
  "success": true,
  "data": {
    "period": "monthly",
    "date_from": "2024-01-01",
    "date_to": "2024-12-31",
    "summary": {
      "total_orders": 150,
      "total_revenue": 75000.00,
      "total_items_sold": 300,
      "average_order_value": 500.00
    },
    "by_period": [
      {
        "period": "2024-01",
        "orders": 12,
        "revenue": 6000.00,
        "items_sold": 24
      }
    ],
    "by_category": [
      {
        "category_name": "Electronics",
        "orders": 75,
        "revenue": 37500.00,
        "items_sold": 150
      }
    ]
  }
}
```

## Error Codes

### Common Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `VALIDATION_ERROR` | 400 | Request validation failed |
| `UNAUTHORIZED` | 401 | Authentication required |
| `FORBIDDEN` | 403 | Insufficient permissions |
| `NOT_FOUND` | 404 | Resource not found |
| `CONFLICT` | 409 | Resource conflict |
| `RATE_LIMIT_EXCEEDED` | 429 | Rate limit exceeded |
| `INTERNAL_ERROR` | 500 | Internal server error |

### Business Logic Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `INSUFFICIENT_STOCK` | 400 | Insufficient stock for operation |
| `INVALID_STATUS_TRANSITION` | 400 | Invalid status change |
| `DUPLICATE_SKU` | 409 | SKU already exists |
| `WAREHOUSE_FULL` | 400 | Warehouse capacity exceeded |
| `SUPPLIER_INACTIVE` | 400 | Supplier account inactive |

## Rate Limiting

### Limits by Endpoint Type

- **Read Operations**: 1000 requests/hour
- **Write Operations**: 500 requests/hour
- **Bulk Operations**: 100 requests/hour
- **Report Generation**: 50 requests/hour

### Rate Limit Headers

```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1640995200
```

## Idempotency

### Idempotent Operations

The following POST endpoints support idempotency:

- `/stock-movements`
- `/purchase-orders`
- `/sales-orders`
- `/transactions`

### Idempotency Key

Include `Idempotency-Key` header with a unique value:

```
Idempotency-Key: unique-request-id-123
```

### Response for Duplicate Requests

```json
{
  "success": true,
  "data": { ... },
  "message": "Request already processed",
  "idempotency_key": "unique-request-id-123"
}
```

## Webhooks

### Webhook Events

| Event | Description | Payload |
|-------|-------------|---------|
| `item.low_stock` | Item stock below reorder point | Item details, current stock |
| `purchase_order.approved` | Purchase order approved | PO details, approver info |
| `purchase_order.received` | Purchase order received | PO details, received items |
| `sales_order.fulfilled` | Sales order fulfilled | SO details, shipped items |
| `stock_movement.created` | New stock movement | Movement details |

### Webhook Configuration

#### POST /webhooks
**Description**: Configure webhook endpoint

**Request Body**:
```json
{
  "url": "https://your-app.com/webhooks",
  "events": ["item.low_stock", "purchase_order.approved"],
  "secret": "webhook-secret-key",
  "is_active": true
}
```

## File Upload

### Supported File Types

- **Images**: JPG, PNG, GIF, WebP (max 5MB)
- **Documents**: PDF, DOC, DOCX (max 10MB)
- **Spreadsheets**: XLS, XLSX, CSV (max 5MB)

### Upload Endpoints

#### POST /upload/item-image
**Description**: Upload item image

**Request**: `multipart/form-data`

**Form Fields**:
- `file`: Image file
- `item_id`: Item UUID
- `is_primary`: Boolean flag
- `alt_text`: Alternative text

**Response**:
```json
{
  "success": true,
  "data": {
    "id": "image-uuid",
    "url": "https://cdn.inventory-system.com/images/item-123.jpg",
    "filename": "product-image.jpg",
    "size": 1024000,
    "mime_type": "image/jpeg"
  }
}
```

## Bulk Operations

### Bulk Import

#### POST /bulk/items
**Description**: Bulk import items from CSV/Excel

**Request**: `multipart/form-data`

**Form Fields**:
- `file`: CSV/Excel file
- `template_id`: Import template ID (optional)
- `options`: JSON string with import options

**Response**:
```json
{
  "success": true,
  "data": {
    "job_id": "job-uuid",
    "total_records": 1000,
    "status": "PROCESSING",
    "estimated_completion": "2024-01-01T12:00:00Z"
  }
}
```

### Bulk Export

#### GET /export/items
**Description**: Export items to CSV/Excel

**Query Parameters**:
- `format`: csv, xlsx, json
- `filters`: Same as GET /items
- `fields`: Comma-separated list of fields to export

**Response**: File download with appropriate content type

## API Versioning

### Version Header

```
Accept: application/vnd.inventory-system.v1+json
```

### Deprecation Notice

When an API version is deprecated, the response includes:

```json
{
  "success": true,
  "data": { ... },
  "deprecation": {
    "version": "v1",
    "deprecated_at": "2024-06-01T00:00:00Z",
    "sunset_date": "2024-12-01T00:00:00Z",
    "migration_guide": "https://docs.inventory-system.com/migration/v1-to-v2"
  }
}
```

## Conclusion

This API contract provides a comprehensive interface for the Inventory Management System with:

- **RESTful Design**: Following REST principles and conventions
- **Comprehensive Coverage**: All major business operations supported
- **Security**: JWT authentication and role-based access control
- **Performance**: Pagination, filtering, and rate limiting
- **Reliability**: Idempotency and error handling
- **Extensibility**: Webhooks and bulk operations
- **Documentation**: OpenAPI 3.0 compatible specifications

The API is designed to be developer-friendly while maintaining security and performance standards required for enterprise use.



