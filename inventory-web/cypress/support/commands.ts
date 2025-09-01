// Custom commands for common operations

Cypress.Commands.add('login', () => {
  cy.visit('/auth/login');
  cy.get('input[formControlName="email"]').type('admin@example.com');
  cy.get('input[formControlName="password"]').type('Admin@12345');
  cy.get('button[type="submit"]').click();
  cy.url().should('include', '/dashboard');
});

Cypress.Commands.add('createItem', (itemData) => {
  cy.visit('/inventory/items');
  cy.get('button').contains('Add Item').click();
  
  // Fill in item form
  cy.get('input[formControlName="sku"]').type(itemData.sku);
  cy.get('input[formControlName="name"]').type(itemData.name);
  cy.get('textarea[formControlName="description"]').type(itemData.description);
  cy.get('input[formControlName="cost"]').type(itemData.cost.toString());
  cy.get('input[formControlName="selling_price"]').type(itemData.selling_price.toString());
  cy.get('input[formControlName="reorder_point"]').type(itemData.reorder_point.toString());
  cy.get('input[formControlName="safety_stock"]').type(itemData.safety_stock.toString());
  
  cy.get('button').contains('Save').click();
  cy.contains('Item created successfully').should('be.visible');
});

Cypress.Commands.add('createPurchaseOrder', (poData) => {
  cy.visit('/purchase-orders');
  cy.get('button').contains('Create PO').click();
  
  // Fill in PO form
  cy.get('input[formControlName="supplier_id"]').type(poData.supplier_id);
  cy.get('input[formControlName="expected_date"]').type(poData.expected_date);
  
  // Add items
  poData.items.forEach((item: any, index: number) => {
    cy.get(`input[formControlName="items.${index}.item_id"]`).type(item.item_id);
    cy.get(`input[formControlName="items.${index}.quantity"]`).type(item.quantity.toString());
    cy.get(`input[formControlName="items.${index}.unit_cost"]`).type(item.unit_cost.toString());
  });
  
  cy.get('button').contains('Create PO').click();
  cy.contains('Purchase order created successfully').should('be.visible');
});

Cypress.Commands.add('createSalesOrder', (soData) => {
  cy.visit('/sales-orders');
  cy.get('button').contains('Create SO').click();
  
  // Fill in SO form
  cy.get('input[formControlName="customer_id"]').type(soData.customer_id);
  cy.get('input[formControlName="expected_date"]').type(soData.expected_date);
  
  // Add items
  soData.items.forEach((item: any, index: number) => {
    cy.get(`input[formControlName="items.${index}.item_id"]`).type(item.item_id);
    cy.get(`input[formControlName="items.${index}.quantity"]`).type(item.quantity.toString());
    cy.get(`input[formControlName="items.${index}.unit_price"]`).type(item.unit_price.toString());
  });
  
  cy.get('button').contains('Create SO').click();
  cy.contains('Sales order created successfully').should('be.visible');
});




