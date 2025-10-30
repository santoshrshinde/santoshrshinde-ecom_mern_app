# eCommerce Application

This is a Node.js and MongoDB eCommerce application built using Express, Mongoose, dotenv, cors, bcryptjs, and jsonwebtoken.

## Features

- User registration and login
- JWT authentication
- MongoDB database integration
- CORS support

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd ecommerce-app
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Create a `.env` file in the root directory and add your MongoDB connection string and JWT secret key:
   ```
   MONGODB_URI=<your_mongodb_connection_string>
   JWT_SECRET=<your_jwt_secret>
   ```

## Usage

1. Start the application:
   ```
   npm start
   ```

2. The application will run on `http://localhost:3000`.

## API Endpoints

- **POST /api/users/register** - Register a new user
- **POST /api/users/login** - Login an existing user

## License

This project is licensed under the ISC License.