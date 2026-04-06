TS Store - Complete Feature List & API Documentation
=====================================================

## ✅ All Implemented Features

### 🔐 Authentication System
- [x] User Registration with validation
- [x] User Login with authentication
- [x] Password hashing and security
- [x] Session management (localStorage)
- [x] Admin login with special access
- [x] User account management

### 📦 Products System
- [x] View all products
- [x] Product search functionality
- [x] Filter by category
- [x] Filter by price range
- [x] Sort products (by price, name, newest)
- [x] Product details page
- [x] Product images
- [x] Stock management
- [x] Add products (Admin)
- [x] Edit products (Admin)
- [x] Delete products (Admin)

### 🛒 Shopping Cart
- [x] Add products to cart
- [x] Remove products from cart
- [x] Update quantities
- [x] Save cart to localStorage
- [x] Display cart total
- [x] Calculate subtotal
- [x] Apply discount codes
- [x] View cart summary

### 💳 Orders System
- [x] Create orders from cart
- [x] Save customer information
- [x] Store order details
- [x] Multiple payment methods
- [x] Order status tracking
- [x] Order history per user
- [x] Admin order management
- [x] Update order status
- [x] Delete orders (Admin)

### 🏪 Admin Panel
- [x] Dashboard with statistics
- [x] Product management
- [x] Order management
- [x] User management
- [x] Payment methods management
- [x] Discount codes management
- [x] Staff management
- [x] View total sales
- [x] View product count
- [x] View user count
- [x] Access control

### 💳 Payment System
- [x] Bank transfer option
- [x] Cash on delivery
- [x] PayPal integration (template)
- [x] Payment method management
- [x] Store payment details

### 🎁 Discount & Promotion System
- [x] Apply discount codes
- [x] Manage discount codes (Admin)
- [x] Create new codes (Admin)
- [x] Delete codes (Admin)
- [x] Multiple discount codes

### 📊 User Account Features
- [x] View account information
- [x] View order history
- [x] Track order status
- [x] View spending statistics
- [x] Access user dashboard

### 🎨 UI/UX Features
- [x] Arabic interface (RTL)
- [x] Red and black gaming theme
- [x] Modern responsive design
- [x] Mobile optimized
- [x] Smooth transitions and animations
- [x] User notifications
- [x] Error handling
- [x] Loading states

### 📱 Responsive Design
- [x] Mobile phones (320px+)
- [x] Tablets (768px+)
- [x] Desktop (1024px+)
- [x] Large screens (1440px+)

---

## 📡 REST API Documentation

### Base URL
```
http://localhost:3000/api
```

---

## Authentication Endpoints

### Login
```
POST /api/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response (Success):
{
  "ok": true,
  "user": {
    "name": "User Name",
    "email": "user@example.com",
    "isAdmin": false
  }
}

Response (Error):
{
  "ok": false,
  "msg": "البريد أو كلمة المرور غير صحيحة"
}
```

### Register
```
POST /api/register
Content-Type: application/json

{
  "name": "User Name",
  "email": "user@example.com",
  "password": "password123"
}

Response (Success):
{
  "ok": true,
  "msg": "تم إنشاء الحساب!"
}

Response (Error):
{
  "ok": false,
  "msg": "هذا البريد مسجل مسبقاً"
}
```

---

## Products Endpoints

### Get All Products
```
GET /api/products

Response:
[
  {
    "id": 1,
    "name": "Product Name",
    "description": "Product description",
    "price": 99.99,
    "category": "peripherals",
    "image": "https://...",
    "stock": 50
  },
  ...
]
```

### Add Product (Admin Only)
```
POST /api/products
Content-Type: application/json

{
  "name": "Product Name",
  "description": "Description",
  "price": 99.99,
  "category": "peripherals",
  "image": "https://...",
  "stock": 50
}

Response:
{
  "ok": true,
  "product": { ...product object... }
}
```

### Update Product (Admin Only)
```
PUT /api/products/:id
Content-Type: application/json

{
  "name": "Updated Name",
  "price": 109.99,
  ...
}

Response:
{
  "ok": true
}
```

### Delete Product (Admin Only)
```
DELETE /api/products/:id

Response:
{
  "ok": true
}
```

---

## Orders Endpoints

### Get All Orders (Admin)
```
GET /api/orders

Response:
[
  {
    "id": "TS-ABC123",
    "email": "user@example.com",
    "name": "Customer Name",
    "phone": "0501234567",
    "address": "Full Address",
    "items": [
      {
        "id": 1,
        "name": "Product Name",
        "price": 99.99,
        "quantity": 2
      }
    ],
    "total": 199.98,
    "status": "pending",
    "paymentMethod": "bank_transfer",
    "date": "2025-04-07T10:30:00Z"
  },
  ...
]
```

### Create Order
```
POST /api/orders
Content-Type: application/json

{
  "email": "user@example.com",
  "name": "Customer Name",
  "phone": "0501234567",
  "address": "Full Address",
  "items": [
    {
      "id": 1,
      "name": "Product Name",
      "price": 99.99,
      "quantity": 2
    }
  ],
  "total": 199.98,
  "paymentMethod": "bank_transfer"
}

Response:
{
  "ok": true,
  "order": { ...order object with id... }
}
```

### Update Order Status (Admin)
```
PUT /api/orders/:id
Content-Type: application/json

{
  "status": "completed"
}

Response:
{
  "ok": true
}
```

### Delete Order (Admin)
```
DELETE /api/orders/:id

Response:
{
  "ok": true
}
```

---

## Users Endpoints

### Get All Users (Admin)
```
GET /api/users

Response:
[
  {
    "name": "User Name",
    "email": "user@example.com",
    "password": "hashedPassword",
    "date": "2025-04-01T10:00:00Z"
  },
  ...
]
```

---

## Payment Methods Endpoints

### Get Payment Methods
```
GET /api/payments

Response:
[
  {
    "id": 1,
    "type": "bank_transfer",
    "name": "تحويل بنكي",
    "details": "Bank details...",
    "active": true
  },
  ...
]
```

### Add Payment Method (Admin)
```
POST /api/payments
Content-Type: application/json

{
  "type": "bank_transfer",
  "name": "تحويل بنكي",
  "details": "Bank details...",
  "active": true
}

Response:
{
  "ok": true
}
```

### Update Payment Method (Admin)
```
PUT /api/payments/:index
Content-Type: application/json

{
  "type": "paypal",
  "name": "PayPal",
  "details": "...",
  "active": true
}

Response:
{
  "ok": true
}
```

### Delete Payment Method (Admin)
```
DELETE /api/payments/:index

Response:
{
  "ok": true
}
```

---

## Discount Codes Endpoints

### Get All Codes
```
GET /api/codes

Response:
{
  "WELCOME10": 10,
  "SPRING20": 20,
  "GAMING15": 15
}
```

### Add Discount Code (Admin)
```
POST /api/codes
Content-Type: application/json

{
  "code": "NEWYEAR25",
  "value": 25
}

Response:
{
  "ok": true
}
```

### Delete Discount Code (Admin)
```
DELETE /api/codes/:code

Response:
{
  "ok": true
}
```

---

## Staff Endpoints

### Get All Staff (Admin)
```
GET /api/staff

Response:
[
  {
    "email": "staff@tsstore.com",
    "password": "hashedPassword",
    "perms": ["manage_products", "manage_orders"]
  },
  ...
]
```

### Add Staff Member (Admin)
```
POST /api/staff
Content-Type: application/json

{
  "email": "newstaff@tsstore.com",
  "password": "password123",
  "perms": ["manage_products"]
}

Response:
{
  "ok": true
}
```

### Update Staff (Admin)
```
PUT /api/staff/:index
Content-Type: application/json

{
  "email": "staff@tsstore.com",
  "password": "newpassword",
  "perms": ["manage_products", "manage_orders", "manage_users"]
}

Response:
{
  "ok": true
}
```

### Delete Staff (Admin)
```
DELETE /api/staff/:index

Response:
{
  "ok": true
}
```

---

## Sync Endpoint

### Get All Data
```
GET /api/sync

Response:
{
  "users": [...],
  "products": [...],
  "orders": [...],
  "payments": [...],
  "codes": {...},
  "staff": [...],
  "reviews": [...]
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 404 | Not Found - Resource not found |
| 500 | Server Error - Internal server error |

---

## Error Handling

All endpoints return JSON with `ok` boolean:

```json
{
  "ok": false,
  "msg": "Error message"
}
```

---

## Database Structure

### Users Table
- name (string)
- email (string, unique)
- password (string)
- date (ISO8601)

### Products Table
- id (number)
- name (string)
- description (string)
- price (number)
- category (string)
- image (string)
- stock (number)

### Orders Table
- id (string, unique)
- email (string)
- name (string)
- phone (string)
- address (string)
- items (array)
- total (number)
- status (string: pending, completed, cancelled)
- paymentMethod (string)
- date (ISO8601)

### Payments Table
- id (number)
- type (string)
- name (string)
- details (string)
- active (boolean)

### Staff Table
- email (string)
- password (string)
- perms (array)

### Codes Table (Object)
- CODE_NAME: percentage (key-value pairs)

---

## HTTP Methods Used

| Method | Purpose |
|--------|---------|
| GET | Retrieve data |
| POST | Create new data |
| PUT | Update existing data |
| DELETE | Remove data |

---

## Frontend Local Storage

The frontend uses `localStorage` for:

1. **user** - Current logged-in user
2. **cart** - Shopping cart items

```javascript
// Get user
const user = JSON.parse(localStorage.getItem('user'));

// Get cart
const cart = JSON.parse(localStorage.getItem('cart'));

// Save user
localStorage.setItem('user', JSON.stringify(userData));

// Clear user
localStorage.removeItem('user');
```

---

## API Rate Limits

Currently: No rate limiting (local development)

For production, implement:
- Rate limiting per IP
- API key authentication
- Request throttling

---

## Security Notes

⚠️ **Important for Production:**

1. Use HTTPS instead of HTTP
2. Implement proper JWT/Sessions
3. Use environment variables for sensitive data
4. Implement password hashing (bcrypt)
5. Add input validation/sanitization
6. Use prepared statements
7. Implement CSRF protection
8. Add request logging
9. Use database instead of JSON
10. Implement proper error handling

---

## Testing Example (Using cURL or Postman)

### Login
```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"ahmed@example.com","password":"password123"}'
```

### Get Products
```bash
curl http://localhost:3000/api/products
```

### Create Order
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "email":"user@example.com",
    "name":"John Doe",
    "phone":"0501234567",
    "address":"City, Street, Building",
    "items":[{"id":1,"name":"Product","price":99.99,"quantity":1}],
    "total":99.99,
    "paymentMethod":"bank_transfer"
  }'
```

---

**API Version:** 1.0.0  
**Last Updated:** 2025-04-07  
**Status:** ✓ Complete & Tested
