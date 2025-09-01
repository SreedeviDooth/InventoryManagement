# Inventory Management System - Frontend

This is the Angular frontend application for the Inventory Management System.

## Features

- **Modern Angular 18** with standalone components and signals
- **Angular Material** for UI components
- **Tailwind CSS** for utility-first styling
- **Responsive design** with mobile-first approach
- **Dark/Light theme** with localStorage persistence
- **Role-based access control** (RBAC)
- **Chart.js integration** for data visualization
- **JWT authentication** with automatic token refresh
- **Lazy-loaded modules** for optimal performance

## Tech Stack

- **Framework**: Angular 18
- **UI Library**: Angular Material + Tailwind CSS
- **Charts**: Chart.js with ng2-charts
- **State Management**: RxJS + Angular Signals
- **Authentication**: JWT with HTTP interceptors
- **Styling**: Tailwind CSS with custom CSS variables
- **Build Tool**: Angular CLI

## Prerequisites

- Node.js 18+ and npm
- Angular CLI 18+

## Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Install Angular CLI globally** (if not already installed):
   ```bash
   npm install -g @angular/cli@18
   ```

## Development

### Start Development Server

```bash
npm start
# or
ng serve
```

The application will be available at `http://localhost:4200`

### Build for Production

```bash
npm run build
# or
ng build --configuration production
```

### Run Tests

```bash
npm test
# or
ng test
```

### Lint Code

```bash
npm run lint
# or
ng lint
```

### Format Code

```bash
npm run format
# or
npm run format:check
```

## Project Structure

```
src/
├── app/
│   ├── core/                 # Core services, guards, interceptors
│   │   ├── services/        # Authentication, theme, etc.
│   │   ├── guards/          # Route guards
│   │   └── interceptors/    # HTTP interceptors
│   ├── shared/              # Shared components, models, pipes
│   │   ├── components/      # Reusable UI components
│   │   ├── models/          # TypeScript interfaces
│   │   └── services/        # Shared services
│   ├── layout/              # Layout components
│   │   └── components/      # Shell, navigation, etc.
│   └── features/            # Feature modules
│       ├── auth/            # Authentication
│       ├── dashboard/       # Dashboard with KPIs
│       ├── inventory/       # Items, categories, stock
│       ├── purchase-orders/ # Purchase order management
│       ├── sales-orders/    # Sales order management
│       ├── reports/         # Reporting and analytics
│       └── settings/        # User and system settings
├── assets/                  # Static assets
└── environments/            # Environment configuration
```

## Key Components

### Authentication
- **Login Component**: User authentication with JWT
- **Auth Guard**: Route protection
- **Role Guard**: Role-based access control
- **Auth Service**: Token management and user state

### Layout
- **Shell Component**: Main application shell
- **Sidebar Navigation**: Module-based navigation
- **Top Toolbar**: Search, theme toggle, user menu
- **Responsive Design**: Mobile-friendly layout

### Dashboard
- **KPI Cards**: Key performance indicators
- **Charts**: Stock value trends using Chart.js
- **Recent Activity**: Latest system activities
- **Low Stock Alerts**: Inventory warnings

### Shared Components
- **Data Table**: Server-driven pagination, sorting, filtering
- **Form Controls**: Currency, quantity, date inputs
- **Toast Service**: User notifications
- **Confirm Dialogs**: Action confirmations

## Environment Configuration

### Development (`environment.ts`)
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
  // ... other config
};
```

### Production (`environment.prod.ts`)
```typescript
export const environment = {
  production: true,
  apiUrl: '/api', // Relative to domain
  // ... other config
};
```

## API Integration

The frontend communicates with the backend API through:

- **HTTP Interceptors**: Automatic JWT token injection
- **Error Handling**: Global error handling with toasts
- **Authentication**: Automatic token refresh and logout
- **Type Safety**: Strongly-typed API responses

## Theming

### Light Theme
- Clean, professional appearance
- High contrast for readability
- Consistent color palette

### Dark Theme
- Modern dark interface
- Reduced eye strain
- Maintains accessibility standards

### CSS Variables
```css
:root {
  --primary-color: #3b82f6;
  --background-color: #ffffff;
  --text-primary: #0f172a;
  /* ... more variables */
}
```

## Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Breakpoints**: Tailwind CSS responsive utilities
- **Touch Friendly**: Mobile-optimized interactions
- **Progressive Enhancement**: Core functionality on all devices

## Performance Features

- **Lazy Loading**: Feature modules loaded on demand
- **Standalone Components**: Reduced bundle size
- **OnPush Change Detection**: Optimized rendering
- **Tree Shaking**: Unused code elimination

## Security Features

- **JWT Authentication**: Secure token-based auth
- **Role-Based Access**: Granular permission control
- **Route Guards**: Protected routes
- **Input Validation**: Form validation and sanitization
- **XSS Protection**: Angular's built-in security

## Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge
- **ES2022 Features**: Modern JavaScript support
- **Progressive Web App**: PWA capabilities

## Development Workflow

1. **Feature Development**:
   - Create feature module
   - Implement components and services
   - Add routing configuration
   - Update navigation

2. **Testing**:
   - Unit tests for services
   - Component testing
   - Integration testing
   - E2E testing (optional)

3. **Code Quality**:
   - ESLint for code quality
   - Prettier for formatting
   - TypeScript strict mode
   - Angular best practices

## Troubleshooting

### Common Issues

1. **Build Errors**:
   - Clear `node_modules` and reinstall
   - Check Angular version compatibility
   - Verify TypeScript configuration

2. **Styling Issues**:
   - Ensure Tailwind CSS is properly configured
   - Check CSS variable definitions
   - Verify Material Design theme

3. **Authentication Issues**:
   - Check JWT token expiration
   - Verify API endpoint configuration
   - Check browser localStorage

### Performance Tips

- Use `OnPush` change detection strategy
- Implement virtual scrolling for large lists
- Lazy load feature modules
- Optimize bundle size with tree shaking

## Contributing

1. Follow Angular style guide
2. Use conventional commits
3. Write unit tests for new features
4. Ensure responsive design
5. Test in multiple browsers

## License

This project is part of the Inventory Management System.








