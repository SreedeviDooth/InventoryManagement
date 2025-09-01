describe('Inventory Management Workflow', () => {
  beforeEach(() => {
    cy.login();
  });

  it('should complete full inventory workflow: login → create item → create PO → receive → create SO → fulfill → verify stock ledger', () => {
    // Step 1: Create a new item
    const itemData = {
      sku: 'TEST-001',
      name: 'Test Product',
      description: 'A test product for E2E testing',
      cost: 10.50,
      selling_price: 19.99,
      reorder_point: 5,
      safety_stock: 3
    };

    cy.createItem(itemData);

    // Step 2: Create a purchase order
    const poData = {
      supplier_id: '1', // Assuming supplier exists
      expected_date: '2024-12-31',
      items: [
        {
          item_id: '1', // The item we just created
          quantity: 20,
          unit_cost: 10.50
        }
      ]
    };

    cy.createPurchaseOrder(poData);

    // Step 3: Receive the purchase order
    cy.visit('/purchase-orders');
    cy.get('table').contains('TEST-001').parent().within(() => {
      cy.get('button').contains('Receive').click();
    });

    // Fill receive form
    cy.get('input[formControlName="received_date"]').type('2024-01-15');
    cy.get('input[formControlName="received_quantity"]').type('20');
    cy.get('button').contains('Receive Goods').click();

    cy.contains('Goods received successfully').should('be.visible');

    // Step 4: Create a sales order
    const soData = {
      customer_id: '1', // Assuming customer exists
      expected_date: '2024-01-20',
      items: [
        {
          item_id: '1',
          quantity: 5,
          unit_price: 19.99
        }
      ]
    };

    cy.createSalesOrder(soData);

    // Step 5: Fulfill the sales order
    cy.visit('/sales-orders');
    cy.get('table').contains('TEST-001').parent().within(() => {
      cy.get('button').contains('Fulfill').click();
    });

    // Fill fulfill form
    cy.get('input[formControlName="fulfilled_date"]').type('2024-01-18');
    cy.get('input[formControlName="fulfilled_quantity"]').type('5');
    cy.get('button').contains('Fulfill Order').click();

    cy.contains('Order fulfilled successfully').should('be.visible');

    // Step 6: Verify stock ledger
    cy.visit('/inventory/stock-movements');
    
    // Check that we have the expected movements
    cy.get('table').should('contain', 'IN');
    cy.get('table').should('contain', 'OUT');
    cy.get('table').should('contain', '20'); // Received quantity
    cy.get('table').should('contain', '5');  // Fulfilled quantity

    // Step 7: Verify current stock level
    cy.visit('/inventory/items');
    cy.get('table').contains('TEST-001').parent().within(() => {
      cy.get('[data-testid="current-stock"]').should('contain', '15'); // 20 received - 5 fulfilled
    });

    // Step 8: Check dashboard KPIs
    cy.visit('/dashboard');
    cy.get('[data-testid="total-stock-value"]').should('be.visible');
    cy.get('[data-testid="low-stock-count"]').should('be.visible');
  });

  it('should handle authentication and authorization correctly', () => {
    // Test logout
    cy.get('[data-testid="user-menu"]').click();
    cy.get('button').contains('Sign out').click();
    cy.url().should('include', '/auth/login');

    // Test invalid login
    cy.get('input[formControlName="email"]').type('invalid@example.com');
    cy.get('input[formControlName="password"]').type('wrongpassword');
    cy.get('button[type="submit"]').click();
    cy.contains('Login failed').should('be.visible');

    // Test valid login
    cy.login();
    cy.url().should('include', '/dashboard');
  });

  it('should handle theme switching', () => {
    // Check initial theme
    cy.get('body').should('have.attr', 'data-theme', 'light');

    // Toggle theme
    cy.get('[data-testid="theme-toggle"]').click();
    cy.get('body').should('have.attr', 'data-theme', 'dark');

    // Toggle back
    cy.get('[data-testid="theme-toggle"]').click();
    cy.get('body').should('have.attr', 'data-theme', 'light');
  });

  it('should handle responsive navigation', () => {
    // Test mobile navigation
    cy.viewport('iphone-6');
    cy.get('[data-testid="mobile-menu"]').should('be.visible');
    cy.get('[data-testid="desktop-menu"]').should('not.be.visible');

    // Test desktop navigation
    cy.viewport(1280, 720);
    cy.get('[data-testid="mobile-menu"]').should('not.be.visible');
    cy.get('[data-testid="desktop-menu"]').should('be.visible');
  });
});




