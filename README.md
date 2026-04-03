# Finance Data Processing & Access Control System

A RESTful backend API built with Node.js, Express, and MongoDB that handles financial records management with role-based access control.

## Tech Stack

- **Runtime** — Node.js
- **Framework** — Express.js v4
- **Database** — MongoDB + Mongoose
- **Authentication** — JWT (jsonwebtoken)
- **Password Hashing** — bcryptjs
- **Validation** — express-validator
- **Dev Tool** — nodemon

## Project Structure

```
finance-backend/
├── config/
│   └── db.js                    # MongoDB connection
├── controllers/
│   ├── authController.js        # Register & login logic
│   ├── userController.js        # User management logic
│   ├── transactionController.js # CRUD logic
│   └── dashboardController.js   # Aggregation logic
├── middleware/
│   ├── authMiddleware.js        # JWT verification + role authorization
├── models/
│   ├── User.js                  # User schema
│   └── Transaction.js           # Transaction schema
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   ├── transactionRoutes.js
│   └── dashboardRoutes.js
├── validators/
│   ├── authValidator.js
│   └── transactionValidator.js
├── utils/
│   └── responseHelper.js        # Standardized API responses
├── .env
├── server.js
└── package.json
```

## Getting Started

### Prerequisites

- Node.js v18+
- MongoDB running locally or a MongoDB Atlas URI

### Installation

```bash
git clone https://github.com/AyushMourya43/Backend--finance.git
cd Backend--finance
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5001
MONGO_URI=mongodb://localhost:27017/financedb
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d
```

### Run the Server

```bash
# Development
npm run dev

# Production
npm start
```

Server runs at `http://localhost:5001`

---

## API Endpoints

### Auth Routes — `/api/auth`

| Method | Endpoint    | Access | Description          |
|--------|-------------|--------|----------------------|
| POST   | /register   | Public | Register a new user  |
| POST   | /login      | Public | Login and get token  |

### User Routes — `/api/users`

| Method | Endpoint      | Access     | Description        |
|--------|---------------|------------|--------------------|
| GET    | /             | Admin only | Get all users      |
| PATCH  | /:id/role     | Admin only | Update user role   |
| DELETE | /:id          | Admin only | Delete a user      |

### Transaction Routes — `/api/transactions`

| Method | Endpoint | Access          | Description              |
|--------|----------|-----------------|--------------------------|
| POST   | /        | Analyst, Admin  | Create a transaction     |
| GET    | /        | All roles       | Get transactions         |
| GET    | /:id     | All roles       | Get single transaction   |
| PUT    | /:id     | Analyst, Admin  | Update a transaction     |
| DELETE | /:id     | Admin only      | Delete a transaction     |

### Dashboard Routes — `/api/dashboard`

| Method | Endpoint | Access          | Description                    |
|--------|----------|-----------------|--------------------------------|
| GET    | /summary | All roles       | Total income, expenses, balance |
| GET    | /trends  | Analyst, Admin  | Monthly income vs expense breakdown |

---

## Authentication

All protected routes require a Bearer token in the `Authorization` header:

```
Authorization: Bearer <your_jwt_token>
```

Get your token from the `/api/auth/login` response.

---

## Roles & Permissions

| Permission              | Viewer | Analyst | Admin |
|-------------------------|--------|---------|-------|
| View own transactions   | ✅     | ✅      | ✅    |
| View all transactions   | ❌     | ❌      | ✅    |
| Create transaction      | ❌     | ✅      | ✅    |
| Update transaction      | ❌     | ✅      | ✅    |
| Delete transaction      | ❌     | ❌      | ✅    |
| View dashboard summary  | ✅     | ✅      | ✅    |
| View dashboard trends   | ❌     | ✅      | ✅    |
| Manage users            | ❌     | ❌      | ✅    |

---

## Example Requests

### Register

```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "Ayush",
  "email": "ayush@test.com",
  "password": "123456",
  "role": "admin"
}
```

### Create Transaction

```bash
POST /api/transactions
Authorization: Bearer <token>
Content-Type: application/json

{
  "type": "income",
  "category": "salary",
  "amount": 50000,
  "description": "Monthly salary"
}
```

### Dashboard Summary Response

```json
{
  "success": true,
  "message": "Summary fetched successfully",
  "data": {
    "totalIncome": 100000,
    "totalExpenses": 15000,
    "balance": 85000
  }
}
```

### Trends Response

```json
{
  "success": true,
  "message": "Trends fetched successfully",
  "data": [
    {
      "month": "2026-04",
      "income": 100000,
      "expenses": 15000
    }
  ]
}
```

---

## Error Handling

All error responses follow a consistent structure:

```json
{
  "success": false,
  "message": "Description of the error"
}
```

Common status codes used: `200`, `201`, `400`, `401`, `403`, `404`, `500`

---

## Data Models

### User

```js
{
  name: String,
  email: String (unique),
  password: String (bcrypt hashed),
  role: "viewer" | "analyst" | "admin",
  timestamps: true
}
```

### Transaction

```js
{
  userId: ObjectId (ref: User),
  type: "income" | "expense",
  category: String,
  amount: Number,
  description: String,
  date: Date,
  timestamps: true
}
```

---

## License

MIT
