# Front-End Case Study

Full-stack React + Express application with JWT authentication, React Router v6 step guards, Axios, and a SQLite database structured using MVC.

## Setup

### 1. Backend (`server/`)
```bash
cd server
npm install
npm start
```
The API server runs at [http://localhost:5000](http://localhost:5000) and automatically initializes `server/database.sqlite` with `users` and `user_details` tables.

### 2. Frontend (root)
```bash
npm install
npm start
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## Route Map

| Route | Page | Description |
| :--- | :--- | :--- |
| `/` | Redirect | Redirects to `/login` |
| `/register` | Register | Create an account (`POST /api/auth/register`) and redirect to `/login` |
| `/login` | Login | JWT sign-in (`POST /api/auth/login`) with inline validation |
| `/user-details` | User Details | Protected form saved to SQLite (`POST /api/user-details`) |
| `/welcome` | Welcome | Axios `GET` from JSONPlaceholder `/users` rendered as a table |
| `/thank-you` | Thank You | Final confirmation page |
