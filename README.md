# Mock E-Commerce Cart Application

A full-stack e-commerce cart application built with React, Express, and MongoDB.

## 🚀 Tech Stack

- **Frontend**: React + Vite + TailwindCSS
- **Backend**: Node.js + Express + Mongoose (MongoDB)
- **Database**: MongoDB (Local or Atlas)


<img width="1648" height="833" alt="image" src="https://github.com/user-attachments/assets/bd496124-45e6-4626-9ca4-898c110800dd" />

<img width="1664" height="861" alt="image" src="https://github.com/user-attachments/assets/3de549ed-17f3-4860-8730-378c4973ebfb" />

<img width="1822" height="869" alt="image" src="https://github.com/user-attachments/assets/6484ace9-5864-4eef-8e4a-9677596c8c69" />








## 📁 Project Structure

```
.
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── productController.js
│   │   ├── cartController.js
│   │   └── userController.js
│   ├── models/
│   │   ├── Product.js
│   │   ├── CartItem.js
│   │   └── User.js
│   ├── routes/
│   │   ├── productRoutes.js
│   │   ├── cartRoutes.js
│   │   └── userRoutes.js
│   ├── middleware/
│   │   └── auth.js
│   ├── scripts/
│   │   └── seedProducts.js
│   ├── server.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── api.js
    │   ├── components/
    │   │   ├── ProductCard.jsx
    │   │   ├── CartItem.jsx
    │   │   └── CheckoutModal.jsx
    │   ├── pages/
    │   │   ├── Products.jsx
    │   │   └── Cart.jsx
    │   ├── utils/
    │   │   └── sessionManager.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── package.json
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (Local installation or Atlas account)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
MONGODB_URI=mongodb://127.0.0.1:27017/ecommerce
PORT=5000
```

4. Make sure MongoDB is running locally, or update the `MONGODB_URI` in `.env` with your Atlas connection string.

5. Seed the database with products (optional - uses Fake Store API):
```bash
npm run seed
```

6. Start the backend server:
```bash
npm run dev
```

The backend will be running on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be running on `http://localhost:5173`

## 🎯 Features

### Backend API Endpoints

**Products:**
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product by ID
- `POST /api/products/sync` - Sync products from Fake Store API
- `DELETE /api/products/clear` - Clear all products (use with caution)

**Cart:**
- `POST /api/cart` - Add item to cart (requires session)
- `GET /api/cart` - Get cart items with totals (user-specific)
- `DELETE /api/cart/:id` - Remove item from cart (user-specific)
- `PUT /api/cart/:id` - Update cart item quantity (user-specific)
- `POST /api/cart/checkout` - Process checkout (user-specific)

**Users:**
- `POST /api/users/session` - Get or create user session
- `GET /api/users/profile/:id` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/cart-stats/:sessionId` - Get user's cart statistics

### Frontend Features

- **User Session Management**: Automatic session creation and persistence
- **User-Specific Carts**: Each user has their own persistent cart
- **Products Page**: Browse all available products with add to cart functionality
- **Fake Store API Integration**: One-click sync to fetch real products from Fake Store API
- **Cart Page**: View cart items, update quantities, remove items
- **Checkout**: Complete order with name and email, receive order receipt
- **Responsive Design**: Mobile-friendly UI with TailwindCSS
- **Loading States**: Visual feedback during API calls
- **Error Handling**: User-friendly error messages

## 📝 API Usage Examples

### Get All Products
```bash
GET http://localhost:5000/api/products
```

### Sync Products from Fake Store API
```bash
POST http://localhost:5000/api/products/sync
```

### Create/Get User Session
```bash
POST http://localhost:5000/api/users/session
Content-Type: application/json

{
  "sessionId": "optional_existing_session_id"
}
```

### Add to Cart (requires session ID in header)
```bash
POST http://localhost:5000/api/cart
Content-Type: application/json
x-session-id: your_session_id_here

{
  "productId": "product_id_here",
  "qty": 1
}
```

### Get Cart (requires session ID)
```bash
GET http://localhost:5000/api/cart
x-session-id: your_session_id_here
```

### Checkout
```bash
POST http://localhost:5000/api/cart/checkout
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com"
}
```

## 🎨 UI Features

- Modern, clean design with TailwindCSS
- Hover effects and smooth transitions
- Responsive grid layout
- Loading spinners
- Toast notifications for actions
- Modal checkout form
- Order receipt display

## 🔧 Additional Notes

### User Session Management
- Each user gets a unique session ID stored in localStorage
- Sessions persist across page refreshes
- Each user has their own cart that persists in the database
- Cart is user-specific and isolated from other users

### Fake Store API Integration
- **Backend**: Use `POST /api/products/sync` to fetch and sync products
- **Frontend**: Click "Sync from Fake Store API" button on Products page
- Products are synced from https://fakestoreapi.com/products
- Existing products are updated, new products are created
- Sync statistics show created/updated counts

### Database Persistence
- **Users**: Stored in MongoDB with session IDs
- **Carts**: User-specific, persisted in MongoDB
- **Products**: Synced from Fake Store API or manually added
- Cart persists until checkout (then cleared for that user)
- All data persists across server restarts

### Session Headers
All API requests automatically include the session ID in the `x-session-id` header. The frontend handles this automatically through axios interceptors.

## 📦 Dependencies

### Backend
- express
- mongoose
- cors
- dotenv
- axios

### Frontend
- react
- react-dom
- react-router-dom
- axios
- tailwindcss
- vite

## 🚀 Running the Application

1. Start MongoDB (if running locally)
2. Start the backend server: `cd backend && npm run dev`
3. Start the frontend server: `cd frontend && npm run dev`
4. Open `http://localhost:5173` in your browser

## 📄 License

ISC

