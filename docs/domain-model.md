# Domain Model - Inventory Management System

## Overview

This document defines the core domain model for the Inventory Management System, including entity relationships, table schemas, and data modeling decisions. The model follows normalized database design principles while maintaining performance and scalability.

## Entity Relationship Diagram

```mermaid
erDiagram
    Company ||--o{ User : employs
    Company ||--o{ Warehouse : owns
    Company ||--o{ Supplier : works_with
    Company ||--o{ Customer : serves
    Company ||--o{ Account : has
    Company ||--o{ Settings : configures

    User ||--o{ Role : has
    User ||--o{ AuditLog : creates
    User ||--o{ PurchaseOrder : creates
    User ||--o{ SalesOrder : creates
    User ||--o{ StockMovement : records
    User ||--o{ Return : processes

    Role ||--o{ Permission : contains
    Role ||--o{ User : assigned_to

    Warehouse ||--o{ Item : stores
    Warehouse ||--o{ StockMovement : source
    Warehouse ||--o{ StockMovement : destination
    Warehouse ||--o{ LeaseAgreement : leases

    Item ||--o{ Category : belongs_to
    Item ||--o{ StockMovement : moves
    Item ||--o{ PurchaseOrderItem : ordered
    Item ||--o{ SalesOrderItem : sold
    Item ||--o{ ReturnItem : returned
    Item ||--o{ ItemImage : has

    Category ||--o{ Item : contains
    Category ||--o{ Category : parent

    Supplier ||--o{ PurchaseOrder : receives
    Supplier ||--o{ Return : processes
    Supplier ||--o{ Account : owes

    Customer ||--o{ SalesOrder : places
    Customer ||--o{ Return : initiates
    Customer ||--o{ Account : owes

    PurchaseOrder ||--o{ PurchaseOrderItem : contains
    PurchaseOrder ||--o{ StockMovement : generates
    PurchaseOrder ||--o{ Return : can_create

    SalesOrder ||--o{ SalesOrderItem : contains
    SalesOrder ||--o{ StockMovement : generates
    SalesOrder ||--o{ Return : can_create

    StockMovement ||--o{ Transaction : creates
    StockMovement ||--o{ AuditLog : logs

    Return ||--o{ ReturnItem : contains
    Return ||--o{ StockMovement : generates
    Return ||--o{ Transaction : affects

    Account ||--o{ Transaction : records
    Account ||--o{ AuditLog : tracks

    Transaction ||--o{ AuditLog : logs

    LeaseAgreement ||--o{ Warehouse : covers
    LeaseAgreement ||--o{ Transaction : generates

    Settings ||--o{ Company : belongs_to
```

## Core Entities

### 1. Company
The root entity representing the business organization using the system.

### 2. User
System users with authentication and authorization capabilities.

### 3. Role
User roles defining permissions and access levels.

### 4. Warehouse
Physical locations where inventory is stored.

### 5. Item
Products or materials tracked in the system.

### 6. Category
Classification system for organizing items.

### 7. Supplier
External entities providing goods and services.

### 8. Customer
External entities purchasing goods and services.

### 9. PurchaseOrder
Orders placed with suppliers for inventory replenishment.

### 10. SalesOrder
Orders received from customers for goods/services.

### 11. StockMovement
Records of inventory changes (IN/OUT/ADJUST/TRANSFER).

### 12. Return
Records of returned goods (purchase or sales returns).

### 13. Account
Financial accounts for tracking receivables and payables.

### 14. Transaction
Financial transactions affecting account balances.

### 15. LeaseAgreement
Warehouse lease contracts and terms.

### 16. AuditLog
Comprehensive audit trail of all system activities.

### 17. Settings
System configuration and business rules.
