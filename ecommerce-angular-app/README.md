# eCommerce Angular Application

This is an Angular application for an eCommerce platform that integrates with a backend API. The application allows users to browse products, manage their shopping cart, place orders, and handle payments.

## Features

- User authentication (registration and login)
- Product listing and details
- Shopping cart management
- Order history and checkout process
- Category-based product filtering
- Responsive design

## Project Structure

```
ecommerce-angular-app
├── src
│   ├── app
│   │   ├── core
│   │   │   ├── services
│   │   │   │   ├── auth.service.ts
│   │   │   │   ├── product.service.ts
│   │   │   │   ├── cart.service.ts
│   │   │   │   ├── order.service.ts
│   │   │   │   ├── payment.service.ts
│   │   │   │   └── category.service.ts
│   │   │   └── interceptors
│   │   │       └── auth.interceptor.ts
│   │   ├── models
│   │   │   ├── user.model.ts
│   │   │   ├── product.model.ts
│   │   │   ├── cart.model.ts
│   │   │   ├── order.model.ts
│   │   │   ├── payment.model.ts
│   │   │   └── category.model.ts
│   │   ├── components
│   │   │   ├── navbar
│   │   │   │   └── navbar.component.ts
│   │   │   ├── product-list
│   │   │   │   └── product-list.component.ts
│   │   │   ├── product-detail
│   │   │   │   └── product-detail.component.ts
│   │   │   ├── cart
│   │   │   │   └── cart.component.ts
│   │   │   ├── checkout
│   │   │   │   └── checkout.component.ts
│   │   │   ├── order-history
│   │   │   │   └── order-history.component.ts
│   │   │   ├── login
│   │   │   │   └── login.component.ts
│   │   │   ├── register
│   │   │   │   └── register.component.ts
│   │   │   └── category
│   │   │       └── category.component.ts
│   │   ├── app-routing.module.ts
│   │   └── app.module.ts
│   ├── assets
│   └── environments
│       ├── environment.ts
│       └── environment.prod.ts
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd ecommerce-angular-app
   ```

3. Install the dependencies:
   ```
   npm install
   ```

## Usage

1. Start the application:
   ```
   ng serve
   ```

2. The application will run on `http://localhost:4200`.

## API Integration

This application integrates with the following API endpoints:

- **User Authentication**
  - POST `/api/users/register` - Register a new user
  - POST `/api/users/login` - Login an existing user

- **Products**
  - GET `/api/products` - Fetch all products
  - GET `/api/products/:id` - Fetch product details by ID

- **Cart**
  - GET `/api/carts` - Get current user's cart
  - POST `/api/carts` - Add item to cart
  - POST `/api/carts/remove` - Remove item from cart
  - POST `/api/carts/clear` - Clear cart

- **Orders**
  - POST `/api/orders` - Create a new order
  - GET `/api/orders` - Get all orders for current user
  - GET `/api/orders/:id` - Get order by ID

- **Payments**
  - POST `/api/payments` - Create a new payment
  - GET `/api/payments` - Get all payments for current user
  - GET `/api/payments/:id` - Get payment by ID

- **Categories**
  - GET `/api/categories` - Fetch all categories

## License

This project is licensed under the ISC License.