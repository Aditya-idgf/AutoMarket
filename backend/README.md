# Car Retail Website Backend

This is the backend for the Car Retail Website, built using Node.js, Express, and MongoDB.

## Tech Stack
- Node.js
- Express.js
- MongoDB & Mongoose
- JWT (JSON Web Tokens)
- bcryptjs

## Installation

1. **Clone the repository** (if applicable).
2. **Navigate to the backend directory**:
   ```bash
   cd backend
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Environment Variables**:
   Copy `.env.example` to `.env` and update the values:
   ```bash
   cp .env.example .env
   ```
5. **MongoDB Setup**:
   Ensure MongoDB is installed and running on your local machine, or provide a MongoDB Atlas URI in the `.env` file (`MONGODB_URI`).

6. **Seed Database (Optional)**:
   You can populate the database with realistic sample users and cars using the seed script. This will wipe existing data and create clean records.
   ```bash
   npm run seed
   ```

   **Default Seeded Accounts:**
   ```text
   Admin:
   Email: admin@example.com
   Password: Admin@123

   Seller:
   Email: seller1@example.com
   Password: Seller@123
   (seller2@example.com, seller3@example.com also available)

   Buyer:
   Email: buyer1@example.com
   Password: Buyer@123
   (buyer2@example.com, buyer3@example.com also available)
   ```

7. **Start the server**:
   - For development: `npm run dev`
   - For production: `npm start`

## Authentication and Role-Based Authorization
- **Authentication**: JWT is used to authenticate users. When a user registers or logs in, a token is returned. This token must be sent in the `Authorization` header as a Bearer token for protected routes.
- **Authorization**: We have three roles: `buyer`, `seller`, and `admin`. The `roleMiddleware` checks the logged-in user's role against the required role for specific endpoints.

## Car Filtering and Age Calculation
- Filtering by price, brand, and engine type is done via standard MongoDB queries.
- Filtering by `age` (e.g., `<5 years`) is dynamically calculated using a utility function (`ageCalculator.js`). It takes the current date, compares it with the `manufacturingYear`, and generates a MongoDB `$gt` or `$gte` query to fetch matching cars.

## API Endpoints List

### Auth APIs
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| POST | `/api/auth/register` | Public | Register a new user (`buyer`, `seller`, `admin`) |
| POST | `/api/auth/login` | Public | Login user and get token |
| GET | `/api/auth/profile` | Private | Get current logged-in user profile |

### Car APIs (Public / Buyer)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| GET | `/api/cars` | Public | Get all available cars (supports filtering, sorting, pagination) |
| GET | `/api/cars/:id` | Public | Get single car details |
| GET | `/api/cars/brand/:brand` | Public | Get cars by specific brand |

#### Filtering, Sorting, Pagination Examples
- **Pagination**: `GET /api/cars?page=2&limit=5`
- **Filtering by Price & Age**: `GET /api/cars?minPrice=5000&maxPrice=20000&age=<5 years`
- **Sorting**: `GET /api/cars?sort=price_desc` (Options: `price_asc`, `price_desc`, `newest`, `oldest`)
- **Search**: `GET /api/cars?search=corolla`

### Seller APIs
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| POST | `/api/seller/cars` | Private/Seller | Create a new car listing |
| GET | `/api/seller/cars` | Private/Seller | Get all listings for the logged-in seller |
| GET | `/api/seller/cars/:id` | Private/Seller | Get a specific seller listing |
| PUT | `/api/seller/cars/:id` | Private/Seller | Update a specific listing |
| DELETE | `/api/seller/cars/:id` | Private/Seller | Delete a specific listing |
| PATCH | `/api/seller/cars/:id/sold` | Private/Seller | Mark a car as sold |

### Favourites APIs
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| POST | `/api/favourites/:carId` | Private/Buyer | Add a car to favourites |
| DELETE | `/api/favourites/:carId` | Private/Buyer | Remove a car from favourites |
| GET | `/api/favourites` | Private/Buyer | Get all favourite cars for the buyer |

### Admin APIs
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| GET | `/api/admin/stats` | Private/Admin | Get dashboard statistics |
| GET | `/api/admin/users` | Private/Admin | Get all users |
| GET | `/api/admin/users/buyers` | Private/Admin | Get all buyers |
| GET | `/api/admin/users/sellers` | Private/Admin | Get all sellers |
| GET | `/api/admin/users/:id` | Private/Admin | Get specific user |
| PATCH | `/api/admin/users/:id/status`| Private/Admin | Update user status (isActive: true/false) |
| DELETE | `/api/admin/users/:id` | Private/Admin | Delete a user |
| GET | `/api/admin/cars` | Private/Admin | Get all cars (including inactive/sold) |
| GET | `/api/admin/sellers/:id/cars`| Private/Admin | Get all cars by a specific seller |
| DELETE | `/api/admin/cars/:id` | Private/Admin | Delete a car listing |
| PATCH | `/api/admin/cars/:id/status` | Private/Admin | Update car status |

## Example Requests & Responses

### 1. Register User Request
```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "buyer"
}
```

**Response**:
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "_id": "60d0fe4f5311236168a109ca",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "buyer",
    "token": "eyJhbGciOiJIUzI1NiIsInR..."
  }
}
```

### 2. Create Car Listing Request (Requires Seller Token)
```json
POST /api/seller/cars
{
  "brand": "Toyota",
  "model": "Camry",
  "manufacturingYear": 2021,
  "engineType": "V6",
  "fuelType": "Petrol",
  "transmission": "Automatic",
  "mileage": 15000,
  "price": 25000,
  "description": "Mint condition Camry.",
  "location": "New York"
}
```
