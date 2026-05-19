# FreshBasket India - Full-Stack Grocery Web App

A modern, responsive grocery shopping application tailored for the Indian market, focusing on fresh vegetables with localized features like UPI payments and time-slot based delivery.

## 🚀 Features

- **Beautiful Indian Grocery UI**: Clean, modern interface with Green/White/Orange color palette.
- **Product Management**: Browse vegetables with responsive cards, price per kg, and quantity selectors.
- **Shopping Cart**: Real-time updates, local storage persistence, and dynamic delivery fee calculation.
- **Authentication**: Simulated Mobile OTP login for a seamless user experience.
- **Checkout System**:
  - Delivery address management.
  - 3-hour delivery time slots (9 AM - 9 PM).
  - Razorpay UPI Integration (Demo mode).
- **Admin Panel**: Dashboard to manage inventory (Add/Edit/Delete products) and view stats.
- **Order Tracking**: View past orders and current order status.

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, Tailwind CSS, Framer Motion, Zustand (State Management).
- **Backend**: Node.js, Express.
- **Database**: JSON-based file storage (for Demo persistence).
- **Icons**: Lucide React.
- **Notifications**: React Hot Toast.

## 📦 Project Structure

```
.
├── backend/            # Express Server
│   ├── data/           # JSON Database files
│   ├── controllers/    # API Logic
│   ├── routes/         # API Routes
│   └── server.js       # Entry point
├── frontend/           # Next.js Application
│   ├── src/app/        # Pages & Layouts
│   ├── src/components/ # UI Components
│   └── src/store/      # Zustand Stores
└── package.json        # Workspace configuration
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v18+)
- npm

### Installation

1. **Install Dependencies**:
   ```bash
   npm run install:all
   ```

2. **Configure Environment**:
   - Create a `.env` file in the `backend` folder (already provided in demo).
   - Create a `.env.local` file in the `frontend` folder with:
     ```
     NEXT_PUBLIC_API_URL=http://localhost:5000/api
     ```

3. **Run the Application**:
   ```bash
   npm run dev
   ```
   - Frontend will run on: `http://localhost:3000`
   - Backend will run on: `http://localhost:5000`

## 🧪 Demo Credentials

- **Mobile Login**: Use any 10-digit number.
- **OTP**: Use `123456` (Simulated).
- **Admin Access**: Currently open for demo purposes in the `/admin` route.

## 📝 API Documentation

### Auth
- `POST /api/auth/send-otp`: Sends a simulated OTP to the mobile number.
- `POST /api/auth/verify-otp`: Verifies OTP and returns a JWT token.

### Products
- `GET /api/products`: Get all vegetables.
- `POST /api/products`: Add a new vegetable (Admin).
- `DELETE /api/products/:id`: Delete a vegetable (Admin).

### Orders
- `POST /api/orders`: Place a new order.
- `GET /api/orders/my-orders`: Get order history for the logged-in user.

## 📸 UI Inspiration
Design language inspired by Blinkit and Zepto, featuring high-speed interactions and a premium mobile-first approach.
