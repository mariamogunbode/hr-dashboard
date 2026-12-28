Technify HR Dashboard

A responsive Human Resource Management Dashboard built with React, Vite, Node.js, Express, and PostgreSQL.

Technify HR Dashboard is a web application designed to provide an organized overview of essential HR activities through a clean and responsive interface.

The application features an administrator authentication system, employee statistics, leave application tracking, departmental insights, and an employee overview.

---

Live Demo

Live Application: https://technify-hr-dashboard.vercel.app

GitHub Repository: https://github.com/mariamogunbode/hr-dashboard

---

Demo Login

- Email: [Mariamadmin@gmail.com]
- Password: [Mariamadministrative53421]

Use these credentials to access the administrator dashboard and explore the application's features.

---
## Screenshots

### Login Page
![Technify Login Page](Screenshots/login-page.png)

### Desktop Dashboard
![Technify Desktop Dashboard](Screenshots/desktop-dashboard.png)

### Mobile Dashboard
![Technify Mobile Dashboard](Screenshots/mobile-dashboard.png)

---

Key Features

- Admin Authentication: Administrator login with password hashing and JWT authentication.
- Protected Routes: Restricts dashboard access to authenticated administrators.
- Dashboard Overview: Displays summary cards containing key employee statistics.
- Leave Applications: Displays leave requests with pending, approved, and declined status options.
- Departmental Overview: Visualizes employee gender distribution and staff numbers across departments.
- Employee Overview: Displays employee information in an organized table.
- Responsive Design: Adapts the interface to desktop, tablet, and mobile screens.
- Logout Functionality: Allows administrators to end their sessions.

---

Technologies Used

Frontend

- React
- Vite
- JavaScript
- CSS3
- React Router
- Chart.js

Backend

- Node.js
- Express.js
- JSON Web Tokens (JWT)
- bcryptjs

Database

- PostgreSQL
- Neon

Deployment & Version Control

- Vercel
- Render
- Git
- GitHub

---

Technical Implementation

Admin Authentication

Implemented an administrator authentication system using Node.js and Express. Passwords are hashed using bcryptjs before being stored in the PostgreSQL database.

JWT Authentication

JSON Web Tokens (JWT) are generated after successful administrator login and used to authenticate requests to protected routes.

API Integration

The React frontend communicates with the Express backend through API requests for login and authentication verification.

Database Connection

PostgreSQL is used to store administrator account information. The backend connects to the database using the "pg" package.

---

Limitations and Future Improvements

Current Limitations

- Employee records and dashboard statistics currently use static sample data.
- Leave application information is not yet connected to a dynamic database management system.

Future Improvements

- Implement database-driven employee management.
- Add dynamic leave application submission and management.
- Introduce role-based access for different HR users.
- Add more interactive dashboard analytics and reporting.
