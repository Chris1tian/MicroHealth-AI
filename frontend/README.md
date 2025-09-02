# MicroHealth AI Frontend Documentation

## Overview
MicroHealth AI is a full-stack application designed to provide users with personalized nutrition recommendations and payment functionalities. This frontend application is built using React and communicates with a Node.js (Express) backend.

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation
1. Clone the repository:
   ```
   git clone https://github.com/yourusername/MicroHealth-AI.git
   ```
2. Navigate to the frontend directory:
   ```
   cd MicroHealth-AI/frontend
   ```
3. Install the dependencies:
   ```
   npm install
   ```

### Running the Application
To start the development server, run:
```
npm start
```
This will launch the application in your default web browser at `http://localhost:3000`.

## Folder Structure
- `src/`: Contains all the source code for the frontend application.
  - `components/`: Reusable components for authentication, dashboard, and payment.
  - `pages/`: Main pages of the application.
  - `utils/`: Utility functions for API calls.

## Features
- User Authentication: Users can register, log in, and log out.
- User Dashboard: Displays personalized nutrition recommendations and payment history.
- Payment Integration: Users can make payments through a secure form.

## API Integration
The frontend communicates with the backend API for user authentication, fetching user data, and processing payments. Ensure the backend server is running to interact with the frontend.

## Contributing
Contributions are welcome! Please fork the repository and submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.