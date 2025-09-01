-- Seed essential demo data

-- Insert default company
INSERT INTO companies (id, name, legal_name, currency_code, timezone) VALUES 
('550e8400-e29b-41d4-a716-446655440000', 'Demo Company Inc.', 'Demo Company Incorporated', 'USD', 'UTC')
ON CONFLICT (name) DO NOTHING;

-- Insert system roles
INSERT INTO roles (id, company_id, name, description, is_system_role) VALUES 
('550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440000', 'ADMIN', 'System Administrator', true),
('550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440000', 'MANAGER', 'Manager', true),
('550e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440000', 'CLERK', 'Clerk', true),
('550e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440000', 'VIEWER', 'Viewer', true)
ON CONFLICT (company_id, name) DO NOTHING;

-- Insert admin user (password: Admin@12345)
INSERT INTO users (id, company_id, email, password_hash, first_name, last_name, is_active, is_verified) VALUES 
('550e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440000', 'admin@example.com', '$2b$10$rQZ9K8mN2pL1vX3yU7wJqO5sA8bC4dE6fG9hI0jK1lM2nO3pQ4rS5tU6vW7xY8z', 'Admin', 'User', true, true)
ON CONFLICT (email) DO NOTHING;

-- Assign admin role to admin user
INSERT INTO user_roles (user_id, role_id) VALUES 
('550e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440001')
ON CONFLICT (user_id, role_id) DO NOTHING;

-- Insert additional demo users with different privileges
-- Manager (password: Manager@12345)
INSERT INTO users (id, company_id, email, password_hash, first_name, last_name, is_active, is_verified) VALUES 
('550e8400-e29b-41d4-a716-446655440013', '550e8400-e29b-41d4-a716-446655440000', 'manager@example.com', crypt('Manager@12345', gen_salt('bf', 10)), 'Manager', 'User', true, true)
ON CONFLICT (email) DO NOTHING;

-- Clerk (password: Clerk@12345)
INSERT INTO users (id, company_id, email, password_hash, first_name, last_name, is_active, is_verified) VALUES 
('550e8400-e29b-41d4-a716-446655440014', '550e8400-e29b-41d4-a716-446655440000', 'clerk@example.com', crypt('Clerk@12345', gen_salt('bf', 10)), 'Clerk', 'User', true, true)
ON CONFLICT (email) DO NOTHING;

-- Viewer (password: Viewer@12345)
INSERT INTO users (id, company_id, email, password_hash, first_name, last_name, is_active, is_verified) VALUES 
('550e8400-e29b-41d4-a716-446655440015', '550e8400-e29b-41d4-a716-446655440000', 'viewer@example.com', crypt('Viewer@12345', gen_salt('bf', 10)), 'Viewer', 'User', true, true)
ON CONFLICT (email) DO NOTHING;

-- Assign roles to new users
INSERT INTO user_roles (user_id, role_id) VALUES 
('550e8400-e29b-41d4-a716-446655440013', '550e8400-e29b-41d4-a716-446655440002')
ON CONFLICT (user_id, role_id) DO NOTHING;

INSERT INTO user_roles (user_id, role_id) VALUES 
('550e8400-e29b-41d4-a716-446655440014', '550e8400-e29b-41d4-a716-446655440003')
ON CONFLICT (user_id, role_id) DO NOTHING;

INSERT INTO user_roles (user_id, role_id) VALUES 
('550e8400-e29b-41d4-a716-446655440015', '550e8400-e29b-41d4-a716-446655440004')
ON CONFLICT (user_id, role_id) DO NOTHING;

-- Insert demo warehouse
INSERT INTO warehouses (id, company_id, name, code, address, city, state, country) VALUES 
('550e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440000', 'Main Warehouse', 'MW001', '123 Main St', 'Demo City', 'Demo State', 'USA')
ON CONFLICT (company_id, code) DO NOTHING;

-- Insert demo categories
INSERT INTO categories (id, company_id, name, description) VALUES 
('550e8400-e29b-41d4-a716-446655440007', '550e8400-e29b-41d4-a716-446655440000', 'Electronics', 'Electronic devices and components'),
('550e8400-e29b-41d4-a716-446655440008', '550e8400-e29b-41d4-a716-446655440000', 'Office Supplies', 'Office and stationery items')
ON CONFLICT (company_id, name) DO NOTHING;

-- Insert demo items
INSERT INTO items (id, company_id, sku, name, description, category_id, unit_of_measure, cost, selling_price, reorder_point, safety_stock) VALUES 
('550e8400-e29b-41d4-a716-446655440009', '550e8400-e29b-41d4-a716-446655440000', 'LAPTOP001', 'Dell Laptop', 'Dell Inspiron 15-inch laptop', '550e8400-e29b-41d4-a716-446655440007', 'EA', 599.99, 799.99, 5, 2),
('550e8400-e29b-41d4-a716-446655440010', '550e8400-e29b-41d4-a716-446655440000', 'PEN001', 'Blue Pen', 'Blue ballpoint pen', '550e8400-e29b-41d4-a716-446655440008', 'EA', 0.50, 1.00, 100, 50)
ON CONFLICT (company_id, sku) DO NOTHING;

-- Insert demo supplier
INSERT INTO suppliers (id, company_id, name, contact_person, email, phone) VALUES 
('550e8400-e29b-41d4-a716-446655440011', '550e8400-e29b-41d4-a716-446655440000', 'Tech Supplies Co.', 'John Supplier', 'john@techsupplies.com', '555-0101')
ON CONFLICT (company_id, name) DO NOTHING;

-- Insert demo customer
INSERT INTO customers (id, company_id, name, contact_person, email, phone) VALUES 
('550e8400-e29b-41d4-a716-446655440012', '550e8400-e29b-41d4-a716-446655440000', 'Office Corp', 'Jane Customer', 'jane@officecorp.com', '555-0202')
ON CONFLICT (company_id, name) DO NOTHING;




