# 🛒 E-commerce API

A complete RESTful API for an e-commerce application built with Node.js, Express, and MongoDB.

## 🚀 Features

- **User Authentication** - Register, Login, JWT tokens
- **Product Management** - CRUD operations, search, pagination, reviews
- **Order Management** - Create orders, payment tracking, order status
- **User Management** - Admin user management, role-based access
- **Security** - JWT authentication, password hashing, role-based authorization

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## ⚡ Quick Start

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd ecommerce-project
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
   - The `.env` file is already configured with default values
   - Update `JWT_SECRET` with a secure secret key
   - Update `MONGODB_URI` if using a different database

4. **Start MongoDB** (if running locally)
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

5. **Run the application**
```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:5000`

## 📚 API Endpoints

### 🔐 Authentication (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - Login user
- `GET /profile` - Get user profile (Protected)
- `PUT /profile` - Update user profile (Protected)

### 🛍️ Products (`/api/products`)
- `GET /` - Get all products (with pagination & search)
- `GET /top` - Get top-rated products
- `GET /:id` - Get product by ID
- `POST /` - Create product (Admin only)
- `PUT /:id` - Update product (Admin only)
- `DELETE /:id` - Delete product (Admin only)
- `POST /:id/reviews` - Add product review (Protected)

### 📦 Orders (`/api/orders`)
- `POST /` - Create new order (Protected)
- `GET /` - Get all orders (Admin only)
- `GET /myorders` - Get user's orders (Protected)
- `GET /:id` - Get order by ID (Protected)
- `PUT /:id/pay` - Update order to paid (Protected)
- `PUT /:id/deliver` - Mark order as delivered (Admin only)
- `PUT /:id/status` - Update order status (Admin only)
- `DELETE /:id` - Delete order (Admin only)

### 👥 Users (`/api/users`)
- `GET /` - Get all users (Admin only)
- `GET /stats` - Get user statistics (Admin only)
- `GET /:id` - Get user by ID (Admin only)
- `PUT /:id` - Update user (Admin only)
- `DELETE /:id` - Delete user (Admin only)

## 🔧 Project Structure

```
ecommerce-project/
├── config/
│   └── database.js          # Database connection
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── orderController.js   # Order management
│   ├── productController.js # Product management
│   └── userController.js    # User management
├── middleware/
│   └── auth.js              # Authentication & authorization
├── models/
│   ├── Order.js             # Order schema
│   ├── Product.js           # Product schema
│   └── User.js              # User schema
├── routes/
│   ├── authRoutes.js        # Auth routes
│   ├── orderRoutes.js       # Order routes
│   ├── productRoutes.js     # Product routes
│   └── userRoutes.js        # User routes
├── .env                     # Environment variables
├── package.json
├── server.js                # Main server file
└── test-server.js           # Test server (no DB)
```

## 🧪 Testing

To test the API without MongoDB:
```bash
node test-server.js
```

## 📝 Sample Requests

### Register User
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456"
}
```

### Login User
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "123456"
}
```

### Get Products
```bash
GET http://localhost:5000/api/products?keyword=phone&pageNumber=1
```

### Create Product (Admin)
```bash
POST http://localhost:5000/api/products
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "name": "iPhone 15",
  "description": "Latest iPhone model",
  "price": 999,
  "image": "iphone15.jpg",
  "brand": "Apple",
  "category": "Electronics",
  "countInStock": 10
}
```

## 🔐 Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## 🛡️ Role-based Access

- **User Role**: Can access their own profile, create orders, add reviews
- **Admin Role**: Full access to all resources, user management

## 🗄️ Database Models

### User
- Personal information, authentication, address, role

### Product
- Product details, pricing, inventory, reviews, categories

### Order
- Order items, shipping, payment, delivery status

## ⚙️ Environment Variables

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=30d
NODE_ENV=development
```

## 🚀 Deployment

The application is ready for deployment to platforms like:
- Heroku
- Vercel
- Railway
- DigitalOcean

Update the `MONGODB_URI` to use MongoDB Atlas for production.

## 📄 License

ISC License

## 🤝 Contributing

1. Fork the project
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

---

**Your E-commerce API is fully functional and ready for development!** 🎉
