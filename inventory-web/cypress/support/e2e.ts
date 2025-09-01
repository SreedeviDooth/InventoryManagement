// Import commands.js using ES2015 syntax:
import './commands';

// Alternatively you can use CommonJS syntax:
// require('./commands')

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Custom command to login with admin credentials
       * @example cy.login()
       */
      login(): Chainable<void>;
      
      /**
       * Custom command to create an item
       * @example cy.createItem(itemData)
       */
      createItem(itemData: any): Chainable<void>;
      
      /**
       * Custom command to create a purchase order
       * @example cy.createPurchaseOrder(poData)
       */
      createPurchaseOrder(poData: any): Chainable<void>;
      
      /**
       * Custom command to create a sales order
       * @example cy.createSalesOrder(soData)
       */
      createSalesOrder(soData: any): Chainable<void>;
    }
  }
}




