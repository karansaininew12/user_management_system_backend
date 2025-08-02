# User Management System - Backend

This is the backend portion of the User Management System project, built using Node.js, Express.js, and MySQL with Sequelize ORM.

## Features

- User Registration and Authentication
- Role-Based Access Control (RBAC)
- Profile Management
- User Management with Pagination and Search
- JWT-based Authentication

## Technologies Used

- Node.js
- Express.js
- MySQL
- Sequelize
- JWT (JSON Web Tokens)
- bcrypt (for password hashing)
- express-validator (for request validation)

## Getting Started

### Prerequisites

- Node.js
- MySQL

### Installation

1. Clone the repository:

   git clone <repository-url>

2. Navigate to the backend directory:

   cd user-management-system/backend

3. Install the dependencies:

   npm install

4. Set up the database:

   - Create a MySQL database for the project.
   - Update the database configuration in `src/config/database.js`.

5. Run the application:

   npm start

### API Endpoints

- **Authentication**
  - POST `/api/auth/register` - Register a new user
  - POST `/api/auth/login` - Log in an existing user
  - POST `/api/auth/verify-email` - Verify user email
  - POST `/api/auth/reset-password` - Reset user password

- **Profile Management**
  - GET `/api/profile` - Get user profile
  - PUT `/api/profile` - Update user profile

- **User Management**
  - GET `/api/users` - List all users with pagination and search

### Running Tests

To run tests, use the following command:

npm test

### License

This project is licensed under the MIT License. See the LICENSE file for details.