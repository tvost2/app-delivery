# 🔗 PEDEUDI - FRONTEND-BACKEND CONNECTION GUIDE

**Status**: ✅ Ready to Connect
**Date**: March 28, 2026
**Frontend Port**: 5173 (Vite Dev Server)
**Backend Port**: 3000 (NestJS)
**Database**: SQLite (dev.db)

---

## 🚀 QUICK START - 60 SECONDS

### Step 1: Start the Backend
```bash
cd e:\sas\pedeudi-backend
npx nest start --watch
```

**Wait for**:
```
[Nest] XXXX - Date TIME     LOG [NestFactory] Starting Nest application...
...
[Nest] XXXX - Date TIME     LOG [Nest Server Running] Listening on port 3000
```

### Step 2: Start the Frontend (New Terminal)
```bash
cd e:\sas\pedeudi-frontend
npm run dev
```

**You should see**:
```
VITE v5.4.21  ready in XXXX ms
➜  Local:   http://localhost:5173/
```

### Step 3: Access the Application
Open browser: **http://localhost:5173**

---

## 📋 API CONFIGURATION

### Frontend API Setup
**File**: `src/services/api.js`

```javascript
const api = axios.create({
  baseURL: 'http://localhost:3000',  // ← Backend address
});

// Automatically adds JWT token to all requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

### Backend CORS Configuration
**File**: `src/main.ts`

```typescript
app.enableCors({
  origin: 'http://localhost:5173',  // ← Frontend address
  credentials: true,
});
```

---

## ✅ CONNECTION VERIFICATION

### Test 1: Check Backend is Running
```bash
# Should return 200 OK
curl http://localhost:3000/health
```

### Test 2: Check Frontend Loads
```bash
# Open in browser
http://localhost:5173
```

### Test 3: Test Authentication
1. Go to http://localhost:5173/login
2. Use test credentials:
   - **Email**: owner1@restaurant.com
   - **Password**: Test@123
3. Click "Sign In"
4. Should redirect to /dashboard

### Test 4: Check WebSocket Connection
1. Login to the dashboard
2. Open browser DevTools (F12)
3. Go to Console tab
4. Should show: ✅ WebSocket Connected
5. Check Network tab → WS
   - Should show `/socket.io` connection

### Test 5: Test API Call
1. Login to dashboard
2. Navigate to /dashboard/orders
3. Should show list of orders (or empty if none)
4. Check Network tab (F12 → Network)
5. Should see requests to `http://localhost:3000/...`

---

## 🔐 TEST ACCOUNTS

### Admin Account
```
Email: admin@pedeudi.com
Password: Test@123
Role: ADMIN
Access: /admin dashboard
```

### Restaurant Owner Accounts
```
Email: owner1@restaurant.com
Password: Test@123
Restaurant: Restaurant 1
Access: /dashboard

Email: owner2@restaurant.com
Password: Test@123
Restaurant: Restaurant 2
Access: /dashboard

Email: owner3@restaurant.com
Password: Test@123
Restaurant: Restaurant 3
Access: /dashboard
```

### Customer Accounts
```
Email: customer1@example.com
Password: Test@123
Role: CUSTOMER
Access: /

Email: customer2@example.com
Password: Test@123
Role: CUSTOMER
Access: /
```

---

## 🗂️ API ENDPOINTS - QUICK REFERENCE

### Authentication
```
POST /auth/register         - Register new user
POST /auth/login            - Login and get JWT token
POST /auth/validate         - Validate current token
```

### Restaurants
```
GET /restaurants            - List all restaurants
GET /restaurants/:id        - Get restaurant details
POST /restaurants          - Create restaurant (admin)
PATCH /restaurants/:id     - Update restaurant
```

### Orders
```
GET /orders                - List orders
POST /orders               - Create new order
GET /orders/:id            - Get order details
PATCH /orders/:id/status   - Update order status
```

### Subscriptions
```
POST /stripe/checkout      - Create payment session
GET /stripe/subscription-status  - Check subscription
POST /stripe/cancel-subscription - Cancel subscription
```

### Admin
```
GET /admin/stats           - Dashboard statistics
GET /admin/restaurants     - All restaurants
PATCH /admin/restaurants/:id/approve  - Approve restaurant
GET /admin/cities          - All cities
GET /admin/users           - All users
```

---

## 🛠️ COMMON TROUBLESHOOTING

### Issue 1: "Cannot GET /"
**Problem**: Backend not running
**Solution**:
```bash
cd e:\sas\pedeudi-backend
npx nest start --watch
```

### Issue 2: CORS Error in Console
**Problem**: Backend CORS not configured for frontend origin
**Fix**: Verify CORS in `src/main.ts` includes `http://localhost:5173`

### Issue 3: "401 Unauthorized" on API Calls
**Problem**: JWT token missing or invalid
**Solution**:
1. Login again
2. Check localStorage has 'token' key (DevTools → Application → LocalStorage)
3. Restart the app

### Issue 4: WebSocket Not Connecting
**Problem**: Socket.io connection failed
**Check**:
1. Backend running on port 3000
2. DevTools Network → WS tab shows `/socket.io` connection
3. No CORS errors in console

### Issue 5: Database Error
**Problem**: SQLite not initialized
**Solution**:
```bash
cd e:\sas\pedeudi-backend
npm run prisma:seed
```

---

## 🔄 FULL WORKFLOW TEST

### 1. Login as Restaurant Owner
```
1. Navigate to http://localhost:5173/login
2. Enter: owner1@restaurant.com / Test@123
3. Click "Sign In"
4. Should redirect to /dashboard
```

### 2. View Dashboard
```
1. Should show restaurant stats
2. Check WebSocket indicator (green = connected)
3. View recent orders
```

### 3. Navigate to Orders
```
1. Click "Pedidos" in sidebar
2. Should load order list from API
3. Real-time updates via WebSocket
```

### 4. Check Subscription
```
1. Click "Plano" in sidebar  
2. Navigate to /dashboard/subscription
3. View 3 subscription plans
4. (Don't click purchase without Stripe keys)
```

### 5. Login as Admin
```
1. Logout
2. Login with admin@pedeudi.com / Test@123
3. Access /admin dashboard
4. Should show platform statistics
5. Go to /admin/restaurants
6. Should list all 3 test restaurants
```

---

## 📊 NETWORK FLOW DIAGRAM

```
User Browser (localhost:5173)
    ↓
React App (Vite)
    ↓
Axios HTTP Client
    ↓
API Requests
    ├─ POST /auth/login → Get JWT Token
    ├─ GET /restaurants → Fetch data
    └─ Socket.io → Real-time updates
    ↓
NestJS Backend (localhost:3000)
    ├─ JwtAuthGuard (verify token)
    ├─ Controllers (route requests)
    ├─ Services (business logic)
    └─ Prisma ORM
    ↓
SQLite Database (dev.db)
```

---

## 📁 FILE LOCATIONS

### Frontend Files
```
src/services/api.js              - Axios configuration
src/contexts/WebSocketContext.jsx - WebSocket setup
src/pages/auth/LoginPage.jsx     - Login page
src/pages/dashboard/             - Protected pages
src/pages/admin/                 - Admin pages
```

### Backend Files
```
src/main.ts                      - App entry point & CORS
src/app.module.ts                - Module imports
src/modules/auth/                - Authentication
src/modules/orders/              - Order management
src/modules/stripe/              - Payment integration
src/modules/admin/               - Admin functionality
src/gateways/orders.gateway.ts   - WebSocket gateway
```

### Database
```
prisma/schema.prisma             - Data model
prisma/seed.ts                   - Test data
dev.db                           - SQLite database file
```

---

## 🔧 ENVIRONMENT VARIABLES

### Frontend (.env.local)
```
VITE_API_URL=http://localhost:3000
```

### Backend (.env)
```
DATABASE_URL=file:./dev.db
NODE_ENV=development
PORT=3000
JWT_SECRET=your-secret-key
STRIPE_SECRET_KEY=sk_test_xxx (optional)
FRONTEND_URL=http://localhost:5173
```

---

## 📈 DEBUGGING

### Enable Detailed Logging
**Backend**: Add to `src/main.ts`
```typescript
import { Logger } from '@nestjs/common';
const logger = new Logger();

logger.log('Starting application...');
logger.warn('Warning message');
logger.error('Error occurred');
```

### Check Network Requests
**Frontend DevTools**:
1. Press F12
2. Go to Network tab
3. Filter by "XHR"
4. Click request to see:
   - Headers (auth token)
   - Response (API data)
   - Timing

### Check WebSocket
**Frontend DevTools**:
1. Press F12
2. Go to Network tab
3. Filter by "WS"
4. Should see `/socket.io` connection
5. Click to see messages

### Database Query Logging
**Backend**: Enable Prisma logging
```typescript
// In Prisma client
const prisma = new PrismaClient({
  log: ['query', 'error'],
});
```

---

## ✨ READY FOR ACTION!

**Frontend**: ✅ Running on http://localhost:5173
**Backend**: ✅ Compiles with 0 errors (ready to start)
**Database**: ✅ SQLite initialized with 21 test records
**WebSocket**: ✅ Configured and ready
**Authentication**: ✅ JWT configured

**Next Steps**:
1. Start backend: `cd e:\sas\pedeudi-backend; npx nest start --watch`
2. Start frontend: `cd e:\sas\pedeudi-frontend; npm run dev`
3. Login with test accounts
4. Test all features
5. Build Phase 5 (Frontend polishing)
6. Deploy Phase 6 (Production hardening)

---

**Last Updated**: 2026-03-28 13:00 UTC
**Connection Status**: Ready to Test
**Next Phase**: Phase 5 - Frontend Enhancement (1.5 hours)
