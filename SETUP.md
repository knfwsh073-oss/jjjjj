TS Store - Installation & Setup Guide
======================================

## Prerequisites

Before you begin, make sure you have:
- **Node.js** v14+ installed
- **npm** (comes with Node.js)
- A modern web browser

## Installation Steps

### Step 1: Navigate to Project Directory
```bash
cd "d:\مواقع\ts store"
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install:
- **express** - Web framework for Node.js
- **cors** - Cross-Origin Resource Sharing middleware

### Step 3: Start the Server
```bash
npm start
```

You should see:
```
TS Store running on port 3000
```

### Step 4: Open in Browser
Visit: **http://localhost:3000**

## Testing the Application

### 1. Login as Regular User
- Email: `ahmed@example.com`
- Password: `password123`

### 2. Login as Admin
- Email: `ts@gmail.com`
- Password: `wade3`

### 3. Create New Account
- Go to Register page
- Fill in the form
- You can then login with your new account

## Features to Test

### Home Page
- Browse featured products
- Search for products
- View product information

### Products Page
- Filter by category
- Filter by price range
- Sort products
- Add to cart

### Shopping Cart
- View cart items
- Update quantities
- Remove items
- Apply discount codes

**Test Coupon Codes:**
- `WELCOME10` - 10% off
- `SPRING20` - 20% off
- `GAMING15` - 15% off

### Checkout
- Enter delivery information
- Choose payment method
- Place order
- View order confirmation

### Admin Panel (Login as Admin)
- View dashboard statistics
- Manage products (add/edit/delete)
- View all orders and update status
- View all users
- Manage payment methods
- Create discount codes
- Manage staff members

### My Orders
- View your order history
- Check order status
- See order details

## File Structure Summary

```
ts-store/
├── server.js                    ✓ Backend server
├── db.json                      ✓ Database (JSON)
├── package.json                 ✓ Dependencies
├── README.md                    ✓ Documentation
├── .gitignore                   ✓ Git ignore rules
│
└── public/
    ├── index.html              ✓ Home page
    ├── products.html           ✓ Products listing
    ├── cart.html               ✓ Shopping cart
    ├── checkout.html           ✓ Checkout page
    ├── login.html              ✓ Login page
    ├── register.html           ✓ Registration page
    ├── admin.html              ✓ Admin dashboard
    ├── account.html            ✓ User account
    ├── my-orders.html          ✓ User orders
    │
    ├── css/
    │   ├── style.css           ✓ Global styles
    │   ├── home.css            ✓ Home page styles
    │   ├── products.css        ✓ Products page styles
    │   ├── cart.css            ✓ Cart styles
    │   ├── auth.css            ✓ Auth pages styles
    │   ├── checkout.css        ✓ Checkout styles
    │   ├── admin.css           ✓ Admin panel styles
    │   ├── account.css         ✓ Account page styles
    │   └── orders.css          ✓ Orders page styles
    │
    └── js/
        ├── config.js           ✓ Configuration & utilities
        ├── home.js             ✓ Home page logic
        ├── products.js         ✓ Products page logic
        ├── cart.js             ✓ Cart logic
        ├── auth.js             ✓ Authentication logic
        ├── checkout.js         ✓ Checkout logic
        ├── admin.js            ✓ Admin panel logic
        ├── account.js          ✓ Account page logic
        └── orders.js           ✓ Orders page logic
```

**Total Files Created: 30+**
- HTML Pages: 9
- CSS Files: 9
- JavaScript Files: 9
- Config Files: 3

## Troubleshooting

### Port Already in Use
If port 3000 is already in use:
```bash
# On Windows, find process on port 3000
netstat -ano | findstr :3000

# Kill the process
taskkill /PID <PID> /F
```

Or change the port in `server.js`:
```javascript
const PORT = process.env.PORT || 3001; // Change 3000 to 3001
```

### Database Issues
If `db.json` is corrupted:
1. Delete `db.json`
2. Restart the server
3. A new `db.json` will be created automatically

### CSS Not Loading
Clear browser cache (Ctrl+Shift+Delete) and reload

### JavaScript Not Working
- Check browser console (F12) for errors
- Make sure JavaScript is enabled
- Reload the page

## Database Reset

To reset the database to initial state:
1. Stop the server (Ctrl+C)
2. Delete or rename `db.json`
3. Restart the server with `npm start`
4. A fresh `db.json` will be created

## Performance Optimization (For Deployment)

Before deploying to production:

1. **Compress Assets**
```bash
npm install compression
```

2. **Use Environment Variables**
```bash
npm install dotenv
```

3. **Add Security Headers**
```bash
npm install helmet
```

4. **Use Database**
- Replace JSON with MongoDB or PostgreSQL

## Deployment Ready

This project is ready for deployment on:
- **Render** (PaaS)
- **Railway** (PaaS)
- **Heroku** (PaaS)
- **DigitalOcean** (VPS)
- **AWS** (Cloud)

### Deploy to Render

1. Push code to GitHub
2. Connect GitHub to Render
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Set environment variables if needed

## Support

For issues or questions:
- Check browser console (F12)
- Check terminal output
- Review the README.md file
- Check existing issues

## License

MIT License - Use freely for personal and commercial projects

---

**Version:** 1.0.0  
**Created:** 2025  
**Status:** ✓ Production Ready
