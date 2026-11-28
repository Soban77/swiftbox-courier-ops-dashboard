# SwiftBox Courier Ops Dashboard — Backend API (Task 1)

Backend foundation for **SwiftBox Couriers** to replace manual spreadsheet tracking with a real-time, authenticated shipment operations system. This service provides JWT-based dispatcher authentication, MongoDB data modeling with strict schema validation, protected shipment endpoints, and a database seeding script.

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB & Mongoose ODM
- **Authentication:** JSON Web Tokens (`jsonwebtoken`) & `bcryptjs`
- **Utilities:** `dotenv`, `cors`, `nodemon`

---

## Project Structure

```text
swiftbox-backend/
├── src/
│   ├── config/
│   │   └── db.js                 # MongoDB connection setup
│   ├── controllers/
│   │   ├── authController.js     # Register & login logic
│   │   └── shipmentController.js # Protected shipment retrieval & filtering
│   ├── middleware/
│   │   └── authMiddleware.js     # Bearer JWT verification middleware
│   ├── models/
│   │   ├── User.js               # Dispatcher schema & password hashing
│   │   └── Shipment.js           # Shipment schema & status validation
│   ├── routes/
│   │   ├── authRoutes.js         # /api/auth routes
│   │   └── shipmentRoutes.js     # /api/shipments routes
│   └── seed/
│       └── seedData.js           # Generates 50 sample users & 50 shipments
├── .env                          # Environment variables (ignored in Git)
├── .gitignore
├── package.json
├── server.js                     # Express app entry point
└── README.md
```

---

## Setup Instructions

### 1. Prerequisites
- **Node.js** (v18+ recommended)
- **MongoDB** running locally on default port `27017` (or a MongoDB Atlas connection URI)

### 2. Clone & Install Dependencies
```bash
git clone <your-repository-url>
cd swiftbox-backend
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the project root and add the following variables:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/swiftbox_db
JWT_SECRET=swiftbox_super_secret_key_change_in_production
JWT_EXPIRES_IN=1d
```

### 4. Seed the Database (50 Users & 50 Shipments)
Populate MongoDB with 50 realistic dispatcher accounts and 50 courier shipments:

```bash
npm run seed
```

> **Default Test Credentials:**
> - **Email:** `dispatcher1@swiftbox.pk`
> - **Password:** `Password123!`

### 5. Run the Server
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:5000`.

---

## API Endpoints

### Authentication

#### `POST /api/auth/register`
Registers a new dispatcher and returns a signed JWT.

- **Access:** Public
- **Request Body:**
```json
{
  "name": "Ali Khan",
  "email": "ali@swiftbox.pk",
  "password": "Password123!"
}
```
- **Success Response (`201 Created`):**
```json
{
  "success": true,
  "token": "<jwt_token>",
  "user": {
    "id": "6748a1b2c3d4e5f6a7b8c9d0",
    "name": "Ali Khan",
    "email": "ali@swiftbox.pk",
    "role": "dispatcher"
  }
}
```

#### `POST /api/auth/login`
Authenticates an existing user and returns a signed JWT.

- **Access:** Public
- **Request Body:**
```json
{
  "email": "dispatcher1@swiftbox.pk",
  "password": "Password123!"
}
```
- **Success Response (`200 OK`):**
```json
{
  "success": true,
  "token": "<jwt_token>",
  "user": {
    "id": "6748a1b2c3d4e5f6a7b8c9d0",
    "name": "Sara Ahmed",
    "email": "dispatcher1@swiftbox.pk",
    "role": "admin"
  }
}
```

---

### Shipments

#### `GET /api/shipments`
Retrieves all shipments sorted by most recent timestamp. Supports optional status filtering via query parameter (e.g., `?status=pending`).

- **Access:** Private (Requires `Authorization: Bearer <token>` header)
- **Success Response (`200 OK`):**
```json
{
  "success": true,
  "count": 50,
  "data": [
    {
      "_id": "6748a1b2c3d4e5f6a7b8c9d1",
      "shipmentId": "SBX-1001",
      "customer": "Usman Raza",
      "address": "Plot 11, Clifton Block 4, Karachi",
      "status": "in-transit",
      "timestamp": "2026-11-28T14:30:00.000Z"
    }
  ]
}
```
- **Unauthorized Response (`401 Unauthorized`):** Returned when the token is missing, malformed, or expired.

---

## Architecture Decision Log

### 1. Stateless JWT Authentication vs. Server-Side Sessions
- **Decision:** Chose stateless JSON Web Tokens (JWT) transmitted via the `Authorization: Bearer <token>` header over cookie-based server sessions.
- **Rationale:**
  - **Horizontal & Stateless Scalability:** Dispatchers monitor shipments across office desktops and mobile browsers. Stateless JWTs remove the need for shared server-side session storage (such as Redis or sticky sessions) on every API request.
  - **Decoupled SPA Integration:** Prepares the backend cleanly for the standalone React frontend in Task 2 without cross-origin cookie (`SameSite`) or CSRF token overhead.
  - **Security Controls:** Passwords are salted and hashed using `bcryptjs` (10 salt rounds) via a Mongoose `pre('save')` hook, excluded from default queries (`select: false`), and paired with time-bounded JWT expiration (`1d`).

### 2. Strict Schema & Enum Validation
- **Decision:** Enforced regex email validation on `User` and strict `enum` validation (`['pending', 'in-transit', 'delivered', 'cancelled']`) on `Shipment.status`.
- **Rationale:** Directly eliminates the inconsistent status labels and manual data-entry errors SwiftBox experienced with spreadsheets, ensuring accurate KPI aggregations in downstream dashboard views.

### 3. Unique Indexing on Identifiers
- **Decision:** Applied unique database indexes on `User.email` and `Shipment.shipmentId`.
- **Rationale:** Prevents duplicate dispatcher accounts and guarantees every tracking ID (`SBX-XXXX`) maps to a single authoritative shipment record.