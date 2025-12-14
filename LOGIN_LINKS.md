# Login Links Guide

## 🏠 Home Page
**URL:** `http://localhost:3000/`
- Landing page with options to choose between Admin and Customer login

## 👨‍💼 Admin Login
**URL:** `http://localhost:3000/admin/login`
- Username/Password login for shop administrators
- Redirects to: `/admin/dashboard` after successful login

**Default Credentials:**
- Username: `admin`
- Password: `admin123`

## 👤 Customer Login
**URL:** `http://localhost:3000/customer/login`
- Name and Phone number login for customers
- Redirects to: `/customer/dashboard` after successful login

## 📋 All Routes

### Public Routes
- `/` - Home page (login selection)
- `/admin/login` - Admin login page
- `/customer/login` - Customer login page

### Admin Protected Routes (require authentication)
- `/admin/dashboard` - Admin dashboard
- `/admin/categories` - Category management
- `/admin/products` - Product management
- `/admin/customers` - Customer management
- `/admin/orders` - Order management
- `/admin/inventory` - Inventory management

### Legacy Routes (redirects)
- `/login` → redirects to `/admin/login`
- `/dashboard` → redirects to `/admin/dashboard`

## 🔄 Navigation Flow

1. **Home** (`/`) → Choose login type
2. **Admin Login** (`/admin/login`) → Enter credentials → **Admin Dashboard**
3. **Customer Login** (`/customer/login`) → Enter info → **Customer Dashboard**

## ⚠️ Notes

- Admin routes require JWT token authentication
- Customer login is simplified (stores info in localStorage)
- All admin routes are protected and redirect to login if not authenticated

