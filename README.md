# Andy Shop

Andy Shop is an e-commerce API built with [NestJS](https://nestjs.com/). Users can sign up, open stores, list products, and shop with a cart, wishlist, checkout and reviews.

## Features

- **Authentication**: register, log in with email and password, and use a JWT token to reach protected routes. Passwords are hashed with bcrypt.
- **User profile**: view and update your own profile.
- **Stores**: create, view, edit and delete your own stores.
- **Categories**: organize products, with optional parent and child categories.
- **Products**: add products to a store, with price, stock and an image. Search and filter by name, category and price.
- **Media uploads**: upload images (up to 5MB) and use the returned link on products or stores.
- **Addresses**: save shipping addresses and choose a default one.
- **Cart and wishlist**: add, update and remove items, with stock checks.
- **Checkout and orders**: turns the cart into an order, lowers the stock, and saves a copy of the prices and address as they were at purchase time.
- **Payments**: simulated payments that move an order from pending to paid.
- **Reviews**: rate products from 1 to 5 and leave a comment.

## Tech Stack

- NestJS and TypeScript
- PostgreSQL with TypeORM
- Passport JWT for authentication
- class-validator and class-transformer for request validation

## Getting Started

**Requirements:** [Node.js](https://nodejs.org/) 18 or higher and a running [PostgreSQL](https://www.postgresql.org/) server.

1. Create an empty PostgreSQL database for the project.

2. Install the dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root (you can copy `.env.example`):

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_NAME=andyshop
JWT_SECRET=a_long_random_secret
PORT=3001
```

4. Start the app:

```bash
# watch mode (recommended while developing)
npm run start:dev

# normal mode
npm run start
```

The API runs at `http://localhost:3001`. Tables are created automatically on startup.

## API Overview

| Area | Routes |
|---|---|
| Auth | `POST /auth/registration`, `POST /auth/login`, `GET /auth/me`, `PATCH /auth/me` |
| Stores | `POST /stores`, `GET /stores`, `GET /stores/:id`, `PATCH /stores/:id`, `DELETE /stores/:id` |
| Categories | `POST /categories`, `GET /categories`, `GET /categories/:id`, `PATCH /categories/:id`, `DELETE /categories/:id` |
| Products | `POST /products`, `GET /products`, `GET /products/:id`, `GET /stores/:storeId/products`, `PATCH /products/:id`, `DELETE /products/:id` |
| Media | `POST /media/upload` (form-data, field name `file`) |
| Addresses | `POST /addresses`, `GET /addresses`, `GET /addresses/:id`, `PATCH /addresses/:id`, `DELETE /addresses/:id` |
| Cart | `GET /cart`, `POST /cart/items`, `PATCH /cart/items/:itemId`, `DELETE /cart/items/:itemId`, `DELETE /cart` |
| Wishlist | `GET /wishlist`, `POST /wishlist/items`, `DELETE /wishlist/items/:productId`, `DELETE /wishlist` |
| Orders | `POST /checkout`, `GET /orders`, `GET /merchant/orders`, `PATCH /orders/:id/status` |
| Payments | `POST /payments/:orderId/pay` |
| Reviews | `POST /products/:productId/reviews`, `GET /products/:productId/reviews`, `DELETE /reviews/:id` |

Protected routes need the header `Authorization: Bearer <token>`. Log in to get a token. Tokens expire after 10 minutes.

## Testing the API

Use [Postman](https://www.postman.com/) (or any API client). Create an environment with a `baseUrl` variable (`http://localhost:3001`) and a `token` variable, and send the token as a Bearer token on protected requests.

## Notes

- Uploaded images are saved in the `uploads` folder and served at `/uploads/<file-name>`.
- Payments are simulated and no real money is moved.
- Access control based on user roles is planned for a later version.