export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:3000',
  apiUrl: 'http://localhost:3000/api',
  appName: 'Inventory Management System',
  version: '1.0.0',
  defaultLanguage: 'en',
  supportedLanguages: ['en', 'hi'],
  dateFormat: 'MMM dd, yyyy',
  timeFormat: 'HH:mm',
  currency: 'USD',
  locale: 'en-US',
  timezone: 'UTC',
  pagination: {
    defaultPageSize: 20,
    pageSizeOptions: [10, 20, 50, 100]
  },
  features: {
    darkMode: true,
    notifications: true,
    export: true,
    bulkOperations: true
  }
};
