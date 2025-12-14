# Order Approval System

## ✅ Features Added

### 1. **Admin Order Approval**
- ✅ Approve button - Changes status from `pending` to `confirmed`
- ✅ Reject button - Changes status to `cancelled` (with optional reason)
- ✅ Cancel button - For orders that are confirmed/preparing/ready
- ✅ Status badges with colors
- ✅ Real-time status updates

### 2. **Customer Order Status**
- ✅ View order status in customer dashboard
- ✅ Status indicators with icons:
  - ⏳ Pending Approval
  - ✅ Approved
  - 👨‍🍳 Preparing
  - 📦 Ready
  - ✅ Completed
  - ❌ Cancelled
- ✅ Refresh button to check status updates
- ✅ Pending order notification

### 3. **Backend Endpoints**
- ✅ `POST /api/v1/orders/:id/approve` - Approve order (admin only)
- ✅ `POST /api/v1/orders/:id/reject` - Reject order (admin only)
- ✅ `GET /api/v1/orders/customer?phone=...` - Get customer orders (no auth)

## 🎯 How It Works

### Admin Side:
1. Go to Orders page: `/admin/orders`
2. See all orders with status badges
3. For pending orders, you'll see:
   - ✅ Approve button
   - ❌ Reject button
4. Click "Approve" → Order status changes to "confirmed"
5. Click "Reject" → Enter reason → Order status changes to "cancelled"

### Customer Side:
1. Place an order → Status is "pending"
2. Go to "My Orders" section
3. See order with "⏳ Pending Approval" status
4. When admin approves → Click "Refresh" button
5. Status updates to "✅ Approved"

## 🔄 Order Status Flow

```
pending → (Admin Approves) → confirmed → preparing → ready → completed
   ↓
(Admin Rejects) → cancelled
```

## 📋 Status Meanings

- **pending** - Order placed, waiting for admin approval
- **confirmed** - Admin approved, order is being processed
- **preparing** - Order is being prepared
- **ready** - Order is ready for pickup/delivery
- **completed** - Order fulfilled
- **cancelled** - Order rejected or cancelled

## 🎨 UI Features

### Admin Orders Page:
- Color-coded status badges
- Approve/Reject buttons for pending orders
- Cancel button for active orders
- View details button

### Customer Dashboard:
- Status badges with icons
- Pending order notification
- Refresh button to check updates
- Order history with all statuses

## 🔧 API Endpoints

### Approve Order
```
POST /api/v1/orders/:id/approve
Authorization: Bearer <admin_token>
```

### Reject Order
```
POST /api/v1/orders/:id/reject
Authorization: Bearer <admin_token>
Body: { "reason": "Optional reason" }
```

### Get Customer Orders
```
GET /api/v1/orders/customer?phone=1234567890
(No authentication required)
```

## ✅ Testing

1. **Customer places order:**
   - Login as customer
   - Add products to cart
   - Place order
   - See "Pending Approval" status

2. **Admin approves:**
   - Login as admin
   - Go to Orders page
   - Find pending order
   - Click "Approve" button
   - Status changes to "Confirmed"

3. **Customer sees update:**
   - Go back to customer dashboard
   - Click "Refresh" in My Orders
   - See status updated to "Approved"

## 📝 Notes

- Rejecting a confirmed/preparing order restores inventory
- Order status updates are reflected in both admin and customer views
- Customers can refresh to see latest status
- All status changes are logged in the order

