# Admin Login Setup Guide

## ✅ What's Been Done

1. ✅ Installed `bcryptjs` for password hashing
2. ✅ Updated Admin model with username/password support
3. ✅ Created admin login endpoint at `/api/v1/users/admin/login`
4. ✅ Updated frontend Login page for username/password
5. ✅ Created admin user creation script

## 🚀 How to Set Up Admin User

### Step 1: Make sure MongoDB is running
```bash
mongod --dbpath /usr/local/var/mongodb --logpath /usr/local/var/log/mongodb/mongo.log --fork
```

### Step 2: Create the admin user
```bash
cd backend
node src/scripts/createAdmin.js
```

This will create an admin user with:
- **Username:** `admin`
- **Password:** `admin123`

### Step 3: Start the backend server
```bash
cd backend
npm run dev
```

### Step 4: Start the frontend
```bash
cd frontend
npm run dev
```

## 🔐 How to Access Admin Login

1. Open your browser and go to: `http://localhost:3000/login`
2. Enter credentials:
   - **Username:** `admin`
   - **Password:** `admin123`
3. Click "Login"

## ⚠️ Important Notes

- **Change the default password** after first login for security
- The admin user is stored in MongoDB in the `admins` collection
- You can create additional admin users by running the script again with different credentials (modify the script)

## 📝 Creating Additional Admin Users

To create more admin users, you can either:

1. **Modify the script** (`backend/src/scripts/createAdmin.js`) and change the username/password
2. **Use MongoDB directly:**
   ```javascript
   // In MongoDB shell
   use sweet_shop_management
   db.admins.insertOne({
     username: "newadmin",
     password: "hashed_password_here", // Use bcrypt to hash
     email: "newadmin@sweetshop.com",
     role: "admin",
     isActive: true
   })
   ```

## 🔧 Troubleshooting

**If login fails:**
- Check that MongoDB is running
- Verify the admin user was created (check MongoDB)
- Check backend server logs for errors
- Make sure backend is running on port 8000
- Make sure frontend is running on port 3000

**If you get "Invalid credentials":**
- Make sure you're using the exact username: `admin` (case-insensitive)
- Password is: `admin123`
- Check that the admin user exists in the database

