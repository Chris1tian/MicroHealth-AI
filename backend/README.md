# MicroHealth AI Backend

## Overview
MicroHealth AI is a full-stack application designed to provide users with personalized nutrition recommendations and payment management. The backend is built using Node.js with Express, and it connects to a MySQL database for data storage.

## Features
- User authentication (registration, login, logout)
- Payment processing and management
- User dashboard for personalized nutrition recommendations
- JWT-based authentication for secure route access

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- MySQL (version 5.7 or higher)
- npm (Node package manager)

### Installation
1. Clone the repository:
   ```
   git clone https://github.com/yourusername/MicroHealth-AI.git
   ```
2. Navigate to the backend directory:
   ```
   cd MicroHealth-AI/backend
   ```
3. Install dependencies:
   ```
   npm install
   ```

### Configuration
1. Create a `.env` file in the `backend` directory and add your database configuration:
   ```
   DB_HOST=localhost
   DB_USER=your_db_user
   DB_PASSWORD=your_db_password
   DB_NAME=microhealth_ai
   JWT_SECRET=your_jwt_secret
   ```

### Database Setup
Run the SQL migration scripts to set up the database:
1. Connect to your MySQL database and execute the migration scripts located in the `src/migrations` directory:
   ```
   source src/migrations/001-create-users-table.sql;
   source src/migrations/002-create-payments-table.sql;
   source src/migrations/003-create-dashboard-table.sql;
   ```

### Running the Application
Start the backend server:
```
npm start
```
The server will run on `http://localhost:5000`.

## API Endpoints
- **Authentication**
  - `POST /api/auth/register` - Register a new user
  - `POST /api/auth/login` - Login an existing user
  - `POST /api/auth/logout` - Logout the current user

- **Payments**
  - `POST /api/payments/initiate` - Initiate a payment
  - `GET /api/payments/history` - Fetch payment history

- **User Dashboard**
  - `GET /api/user/details` - Fetch user details
  - `GET /api/user/nutrition` - Fetch nutrition recommendations

## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.