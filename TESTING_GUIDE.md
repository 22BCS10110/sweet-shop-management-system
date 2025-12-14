# Testing Guide - Sweet Shop Management System

## 📋 Test Structure

### Backend Tests
- Location: `backend/tests/__tests__/`
- Framework: Jest
- Test Database: `sweet_shop_management_test`

### Frontend Tests
- Location: `frontend/src/tests/__tests__/`
- Framework: Vitest
- Environment: jsdom

## 🚀 Running Tests

### Backend Tests

```bash
cd backend

# Run all tests
npm test

# Watch mode (auto-rerun on changes)
npm run test:watch

# Verbose output
npm run test:verbose
```

### Frontend Tests

```bash
cd frontend

# Run all tests
npm test

# Watch mode
npm run test:watch

# UI mode (interactive)
npm run test:ui

# Coverage report
npm run test:coverage
```

## 📁 Test Files

### Backend Test Files:
- `category.test.js` - Category CRUD operations
- `product.test.js` - Product management
- `order.test.js` - Order creation and approval
- `customer.test.js` - Customer management
- `admin.test.js` - Admin authentication
- `inventory.test.js` - Inventory management

### Frontend Test Files:
- `Login.test.jsx` - Login component tests
- `CustomerDashboard.test.jsx` - Customer dashboard tests
- `api.test.js` - API service tests

## 📊 Test Coverage

Test coverage reports are generated in:
- Backend: `backend/coverage/`
- Frontend: `frontend/coverage/`

## 📝 Test Output Logs

- Backend: `backend/tests/test-output.log`
- Frontend: `frontend/src/tests/test-output.log`

## 🧪 Test Cases Covered

### Backend:
✅ Category CRUD operations
✅ Product management
✅ Order creation and approval
✅ Customer management
✅ Admin authentication
✅ Inventory management
✅ Error handling
✅ Validation

### Frontend:
✅ Component rendering
✅ User interactions
✅ API calls
✅ Form submissions
✅ Error handling

## 🔧 Test Configuration

### Backend (Jest):
- Test environment: Node.js
- Database: Separate test database
- Auto-cleanup after each test
- Coverage reporting enabled

### Frontend (Vitest):
- Test environment: jsdom
- React Testing Library
- Mocked localStorage and fetch
- Coverage reporting enabled

## 📈 Writing New Tests

### Backend Test Example:
```javascript
describe('Feature Name', () => {
  it('should do something', async () => {
    // Arrange
    // Act
    // Assert
  });
});
```

### Frontend Test Example:
```javascript
describe('Component Name', () => {
  it('should render correctly', () => {
    render(<Component />);
    expect(screen.getByText('Text')).toBeInTheDocument();
  });
});
```

## ⚠️ Important Notes

1. **Test Database**: Tests use a separate test database
2. **Cleanup**: Database is cleaned after each test
3. **Isolation**: Each test is independent
4. **Mocking**: External services are mocked
5. **Coverage**: Aim for >80% coverage

## 🐛 Debugging Tests

### Backend:
```bash
# Run specific test file
npm test category.test.js

# Run with debug output
NODE_ENV=test jest --verbose category.test.js
```

### Frontend:
```bash
# Run specific test
npm test Login.test.jsx

# Watch specific file
npm run test:watch Login.test.jsx
```

## 📋 Test Checklist

Before committing:
- [ ] All tests pass
- [ ] Coverage > 80%
- [ ] No console errors
- [ ] Test output logs updated
- [ ] New features have tests

