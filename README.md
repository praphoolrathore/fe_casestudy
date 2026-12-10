# Front-End Case Study

Minimal multi-step React application built with Create React App, React Router v6, and Axios.

## Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/praphoolrathore/fe_casestudy.git
   cd fe_casestudy
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Route Map

| Route | Page | Description |
| :--- | :--- | :--- |
| `/` | Redirect | Redirects to `/login` |
| `/login` | Login | Hardcoded demo credentials (`demo@example.com` / `Password123`) with inline validation |
| `/user-details` | User Details | 3-field form (`Full Name`, `Email`, `Phone`) with inline validation |
| `/welcome` | Welcome | Axios `GET` from JSONPlaceholder `/users` rendered as a table |
| `/next` | Next | Short message and `Continue` button |
| `/thank-you` | Thank You | Final confirmation page |
