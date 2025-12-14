# Test Setup Instructions

## 📦 Install Test Dependencies

### Backend:
```bash
cd backend
npm install
```

This will install:
- jest
- supertest
- @jest/globals

### Frontend:
```bash
cd frontend
npm install
```

This will install:
- vitest
- @testing-library/react
- @testing-library/jest-dom
- @testing-library/user-event
- jsdom

## 🚀 Running Tests

### Backend Tests:
```bash
cd backend
npm test
```

### Frontend Tests:
```bash
cd frontend
npm test
```

## 📊 Test Output

### Backend:
- Console output with test results
- Coverage report in `backend/coverage/`
- Test log in `backend/tests/test-output.log`

### Frontend:
- Console output with test results
- Coverage report in `frontend/coverage/`
- Test log in `frontend/src/tests/test-output.log`

## ⚙️ Configuration

### Backend:
- Config: `backend/jest.config.js`
- Setup: `backend/tests/setup.js`
- Test DB: `sweet_shop_management_test`

### Frontend:
- Config: `frontend/vitest.config.js`
- Setup: `frontend/src/tests/setup.js`

## ✅ Test Coverage

Run with coverage:
- Backend: `npm test` (coverage included)
- Frontend: `npm run test:coverage`

View coverage reports:
- Backend: Open `backend/coverage/index.html`
- Frontend: Open `frontend/coverage/index.html`

