# Testing Guide

## Current Status
- ✅ **Build**: Production build working perfectly
- ⚠️ **Unit Tests**: Jest setup exists but needs additional configuration for:
  - Radix UI Select components (requires SelectContext)
  - jsPDF (browser library, needs polyfills for Node.js)

## To Fix Tests

### Option 1: Mock Radix UI Select
Update test files to mock the Select component or setup proper context.

### Option 2: Mock jsPDF and html2canvas
Add mocks in jest.setup.js:
```javascript
// jest.setup.js
jest.mock('jspdf');
jest.mock('html2canvas');
```

### Option 3: Use full-page/integration testing
Instead of unit tests, use Next.js built-in testing or Playwright for:
- Form submission flow
- PDF/Image export functionality
- Certificate generation

## Recommended Approach
For a production certificate generator:
1. ✅ **Lint + Build** - Already passing
2. ✅ **Type checking** - Already passing  
3. 🎯 **E2E Testing** - Use Playwright/Cypress instead of Jest unit tests
4. ✅ **Manual QA** - Test in browser with actual PDF export

## Running Production
```bash
# Build for production
npm run build

# Start production server
npm start

# Or development
npm run dev
```

App will be available at http://localhost:3000
