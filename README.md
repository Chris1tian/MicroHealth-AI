# MicroHealth AI

MicroHealth AI is a full-stack application designed to provide users with personalized nutrition recommendations and facilitate secure payment processing. The application is built using Node.js with Express for the backend, React for the frontend, and MySQL for the database.

## Features

- User authentication (registration, login, logout)
- Payment integration for processing transactions
- User dashboard displaying personalized nutrition recommendations and payment history
- Secure API endpoints protected by JWT authentication

## Technologies Used

- **Backend**: Node.js, Express, MySQL, Sequelize
- **Frontend**: React, Axios
- **Authentication**: JSON Web Tokens (JWT)
- **Payment Processing**: [Payment Gateway API] (e.g., Stripe, PayPal)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm (Node Package Manager)

### Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/MicroHealth-AI.git
   ```

2. Navigate to the backend directory and install dependencies:
   ```
   cd MicroHealth-AI/backend
   npm install
   ```

3. Set up the MySQL database:
   - Create a new database for the application.
   - Update the database configuration in `backend/src/config/db.js`.

4. Run the migrations to set up the database schema:
   - Execute the SQL migration files located in `backend/src/migrations/`.

5. Start the backend server:
   ```
   npm start
   ```

6. Navigate to the frontend directory and install dependencies:
   ```
   cd ../frontend
   npm install
   ```

7. Start the frontend application:
   ```
   npm start
   ```

### Environment Variables

Create a `.env` file in the backend directory and add the following variables:

```
DB_HOST=localhost
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=your_db_name
JWT_SECRET=your_jwt_secret
PAYMENT_API_KEY=your_payment_api_key
```

## Usage

- Access the application at `http://localhost:3000` for the frontend.
- Use the API endpoints for authentication and payment processing as documented in the backend.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or features.

## License

This project is licensed under the MIT License. See the LICENSE file for details.