# Frontend Setup Guide

## Quick Start

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

## Important Notes

- Make sure the backend server is running on port 8000 before starting the frontend
- The frontend uses Vite as the build tool for fast development
- All API calls are configured to connect to `http://localhost:8000/api/v1`

## Login

For demo purposes, you can use any wallet address in the login form. The system will generate a demo token.

## Features

✅ Dashboard with statistics
✅ Category management
✅ Product management with search
✅ Customer management
✅ Order creation and management
✅ Inventory tracking
✅ Beautiful responsive UI

## Troubleshooting

If you encounter CORS errors:
- Make sure the backend is running
- Check that the backend CORS configuration includes `http://localhost:3000`

If you see authentication errors:
- Clear localStorage and try logging in again
- Make sure the backend token endpoint is working

