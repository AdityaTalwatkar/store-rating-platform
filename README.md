# Store Rating Platform

A full-stack web application built using **React.js, Node.js, Express.js, and MySQL**. The application allows users to browse stores, submit ratings, and manage data based on their role. It includes secure authentication, role-based authorization, and a responsive user interface.

---

## Features

### System Administrator

* Login with admin credentials
* View dashboard statistics
* Manage users (Add, Update, Delete)
* Manage stores
* Search, sort, and paginate users and stores

### Normal User

* Register and login
* Browse available stores
* Search stores by name or address
* Submit or update ratings (1–5)
* Change account password

### Store Owner

* Login to owner dashboard
* View average rating of owned store
* See users who submitted ratings
* Change account password

---

## Tech Stack

### Frontend

* React.js
* React Router DOM
* Axios
* Bootstrap 5
* Vite

### Backend

* Node.js
* Express.js
* JWT Authentication
* bcryptjs
* mysql2
* express-validator

### Database

* MySQL 8

---

## Project Structure

```
Store_Rating
│
├── backend
├── frontend
├── database
├── README.md
└── .gitignore
```

---

## Database Setup

Create the database and tables:

```bash
mysql -u root -p < database/schema.sql
```

Seed the database:

```bash
cd backend
npm install
npm run seed
```

---

## Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder.

```env
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=store_rating_platform

JWT_SECRET=your_secret_key
```

Start the backend server:

```bash
npm run dev
```

Backend runs on:

```
http://localhost:5000
```

---

## Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder.

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## API Modules

### Authentication

* User Registration
* User Login
* Change Password
* User Profile

### Admin

* Dashboard Statistics
* User Management
* Store Management

### Stores

* View Stores
* Search Stores
* Owner Dashboard

### Ratings

* Add Rating
* Update Rating
* Delete Rating

---

## Validation

The application validates user input before storing it.

* Name: 20–60 characters
* Password: 8–16 characters
* At least one uppercase letter
* At least one special character
* Address: Maximum 400 characters
* Rating: 1 to 5

---

## Test Accounts

| Role  | Email                                                 | Password   |
| ----- | ----------------------------------------------------- | ---------- |
| Admin | [admin@storerating.com](mailto:admin@storerating.com) | Admin@123! |
| Owner | [owner@storerating.com](mailto:owner@storerating.com) | Owner@123! |
| User  | [alice@example.com](mailto:alice@example.com)         | User@1234! |

---

## Security Features

* JWT-based Authentication
* Role-based Authorization
* Password Hashing using bcrypt
* Parameterized SQL Queries
* Input Validation
* Protected API Routes

---

## Future Improvements

* Image upload for stores
* Email verification
* Password reset
* Store categories
* Dashboard charts
* Deployment using Render and Railway

---

## Author

**Aditya Talwatkar**

GitHub: https://github.com/AdityaTalwatkar
