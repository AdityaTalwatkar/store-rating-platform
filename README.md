# Store Rating Platform

A full-stack web application that allows users to submit ratings (1–5) for registered stores. Built with ReactJS, ExpressJS, and MySQL.

---

## Project Overview

The platform supports three user roles:
- **System Administrator** — Manages users and stores, views analytics dashboard
- **Normal User** — Browses stores, submits and updates ratings
- **Store Owner** — Views their store's ratings and reviewer list

---

## Folder Structure

```
roxiler-fullstack-assessment/
├── README.md
├── database/
│   ├── schema.sql          # Table definitions
│   └── seed.sql            # Dummy data
├── backend/
│   ├── package.json
│   ├── .env
│   ├── server.js
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── adminController.js
│   │   ├── storeController.js
│   │   └── ratingController.js
│   ├── middlewares/
│   │   ├── authMiddleware.js
│   │   ├── roleMiddleware.js
│   │   └── validation.js
│   └── routes/
│       ├── authRoutes.js
│       ├── adminRoutes.js
│       ├── storeRoutes.js
│       └── ratingRoutes.js
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    ├── .env
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── pages/
        │   ├── Login.jsx
        │   ├── Register.jsx
        │   ├── AdminDashboard.jsx
        │   ├── UserDashboard.jsx
        │   ├── OwnerDashboard.jsx
        │   └── NotFound.jsx
        ├── components/
        │   ├── Navbar.jsx
        │   ├── StoreTable.jsx
        │   ├── UserTable.jsx
        │   ├── RatingModal.jsx
        │   ├── StarRating.jsx
        │   ├── Pagination.jsx
        │   ├── Toast.jsx
        │   └── ConfirmDialog.jsx
        ├── services/
        │   └── api.js
        ├── utils/
        │   └── validators.js
        └── styles/
            └── global.css
```

---

## MySQL Setup

1. Start your MySQL server.
2. Create the database and tables:
   ```bash
   mysql -u root -p < database/schema.sql
   ```
3. Load seed data with correct bcrypt hashes (recommended):
   ```bash
   cd backend && npm install && node seed.js
   ```
   > Alternatively, use `database/seed.sql` (contains placeholder hashes — update them with output from `node database/generate_seed_hashes.js`).

---

## Backend Setup

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure `.env`:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=store_rating_platform
   JWT_SECRET=your_super_secret_key
   JWT_EXPIRES_IN=7d
   ```
4. Start the server:
   ```bash
   npm run dev     # development (nodemon)
   npm start       # production
   ```

---

## Frontend Setup

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure `.env`:
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:5173` in your browser.

---

## API Endpoints

### Auth
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Login | Public |
| PUT | `/api/auth/change-password` | Update password | Any logged-in user |
| GET | `/api/auth/profile` | Get current user profile | Any logged-in user |

### Admin (requires admin role)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/dashboard` | Dashboard stats |
| GET | `/api/admin/users` | List users (filter/sort/paginate) |
| GET | `/api/admin/users/:id` | User detail |
| POST | `/api/admin/users` | Create user |
| PUT | `/api/admin/users/:id` | Update user |
| DELETE | `/api/admin/users/:id` | Delete user |
| GET | `/api/admin/stores` | List stores (filter/sort/paginate) |
| POST | `/api/admin/stores` | Create store |
| PUT | `/api/admin/stores/:id` | Update store |
| DELETE | `/api/admin/stores/:id` | Delete store |
| GET | `/api/admin/owners` | List all store owners |

### Stores
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/stores` | Browse stores with user's rating | user, admin |
| GET | `/api/stores/owner/dashboard` | Owner dashboard data | owner |

### Ratings
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/ratings/stores/:store_id` | Submit or update rating | user |
| GET | `/api/ratings/stores/:store_id` | Get own rating for a store | user |
| DELETE | `/api/ratings/stores/:store_id` | Delete rating | user |

---

## Features

- **JWT Authentication** with role-based access control
- **bcrypt** password hashing (salt rounds: 12)
- **Input validation** — name 20–60 chars, password 8–16 chars with uppercase + special char, address max 400 chars
- **MySQL connection pooling** for performance
- **Parameterized queries** to prevent SQL injection
- **Sorting** (ascending/descending) on all tables
- **Pagination** on all list views
- **Search** by name, email, address
- **Toast notifications** for all actions
- **Loading spinners** and empty states
- **Responsive design** using Bootstrap 5 + custom CSS
- **Protected routes** with role-based redirects

---

## Test Credentials

| Role | Email | Password |
|------|-------|----------|
| System Admin | admin@storerating.com | Admin@123! |
| Store Owner | owner@storerating.com | Owner@123! |
| Normal User | alice@example.com | User@1234! |
| Normal User | bob@example.com | User@1234! |
| Normal User | carol@example.com | User@1234! |

> **Note:** The seed.sql uses pre-hashed passwords. If bcrypt hash generation varies, use the app's register flow to create your own test accounts, or re-hash the passwords by running the seed with your own hash values.

---

## Tech Stack

- **Frontend:** ReactJS 18, React Router DOM v6, Axios, Bootstrap 5, Vite
- **Backend:** Node.js, Express.js, mysql2, jsonwebtoken, bcryptjs, express-validator
- **Database:** MySQL 8.0+
