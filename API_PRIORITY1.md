# Photobooth Backend API - Priority 1 Endpoints

Base URL: `http://localhost:3001/api`

## Authentication & User Management

### 1. Authentication Routes (`/auth`)

#### POST /auth/register
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "081234567890",
  "role": "operator" // optional: "operator" | "admin"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "081234567890",
      "role": "operator",
      "avatarUrl": null,
      "createdAt": "2024-01-01T00:00:00.000Z"
    },
    "token": "jwt.token.here"
  }
}
```

#### POST /auth/login
Login user and get JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "081234567890",
      "role": "operator",
      "avatarUrl": null,
      "createdAt": "2024-01-01T00:00:00.000Z"
    },
    "token": "jwt.token.here"
  }
}
```

#### GET /auth/profile
Get current user profile (requires authentication).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "081234567890",
    "role": "operator",
    "avatarUrl": null,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### POST /auth/verify
Verify JWT token validity.

**Request Body:**
```json
{
  "token": "jwt.token.here"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Token is valid",
  "data": {
    "userId": "uuid",
    "email": "john@example.com",
    "role": "operator"
  }
}
```

---

### 2. User Management Routes (`/users`)

All user routes require authentication.

#### GET /users
Get all users (admin only).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "081234567890",
      "role": "operator",
      "avatarUrl": null,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### GET /users/:id
Get user by ID.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "081234567890",
    "role": "operator",
    "avatarUrl": null,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z",
    "_count": {
      "transactions": 5,
      "activityLogs": 20
    }
  }
}
```

#### GET /users/:id/stats
Get user statistics.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "operator"
    },
    "stats": {
      "totalTransactions": 5,
      "totalRevenue": 500000,
      "totalActivityLogs": 20
    }
  }
}
```

#### PUT /users/:id
Update user information.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "name": "John Doe Updated",
  "email": "john.new@example.com",
  "phone": "081234567890",
  "avatarUrl": "https://example.com/avatar.jpg",
  "role": "admin",
  "password": "newpassword123" // optional
}
```

**Response:**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "id": "uuid",
    "name": "John Doe Updated",
    "email": "john.new@example.com",
    "phone": "081234567890",
    "role": "admin",
    "avatarUrl": "https://example.com/avatar.jpg",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-02T00:00:00.000Z"
  }
}
```

#### DELETE /users/:id
Delete user (admin only).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

---

## Token Management

### 3. Token Routes (`/tokens`)

All token routes require authentication.

#### GET /tokens/stats
Get token statistics.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "total": 100,
    "pending": 45,
    "used": 50,
    "expired": 5
  }
}
```

#### GET /tokens
Get all tokens with optional filters.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Query Parameters:**
- `status` (optional): "pending" | "used" | "expired"
- `boothId` (optional): Filter by booth ID
- `packageId` (optional): Filter by package ID

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "tokenCode": "PB-ABC123-XYZ789",
      "customerName": "Jane Smith",
      "customerWhatsapp": "081234567890",
      "packageId": "uuid",
      "boothId": "uuid",
      "status": "pending",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "usedAt": null,
      "package": {
        "name": "Premium Package",
        "price": 100000
      },
      "booth": {
        "name": "Booth A",
        "location": "Mall ABC"
      }
    }
  ]
}
```

#### POST /tokens
Create new token.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "customerName": "Jane Smith",
  "customerWhatsapp": "081234567890",
  "packageId": "uuid",
  "boothId": "uuid"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Token created successfully",
  "data": {
    "id": "uuid",
    "tokenCode": "PB-ABC123-XYZ789",
    "customerName": "Jane Smith",
    "customerWhatsapp": "081234567890",
    "packageId": "uuid",
    "boothId": "uuid",
    "status": "pending",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "usedAt": null,
    "package": {
      "name": "Premium Package",
      "price": 100000,
      "durationMinutes": 30
    },
    "booth": {
      "name": "Booth A",
      "location": "Mall ABC"
    }
  }
}
```

#### GET /tokens/code/:code
Get token by code.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "tokenCode": "PB-ABC123-XYZ789",
    "customerName": "Jane Smith",
    "customerWhatsapp": "081234567890",
    "status": "pending",
    "package": { ... },
    "booth": { ... },
    "transactions": [],
    "photoSessions": []
  }
}
```

#### POST /tokens/validate/:code
Validate token before use.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "message": "Token is valid",
  "data": {
    "valid": true,
    "token": {
      "id": "uuid",
      "tokenCode": "PB-ABC123-XYZ789",
      "status": "pending",
      "package": { ... },
      "booth": { ... }
    }
  }
}
```

#### POST /tokens/use/:code
Mark token as used.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "message": "Token used successfully",
  "data": {
    "id": "uuid",
    "tokenCode": "PB-ABC123-XYZ789",
    "status": "used",
    "usedAt": "2024-01-01T10:00:00.000Z",
    "package": { ... },
    "booth": { ... }
  }
}
```

#### GET /tokens/:id
Get token by ID.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "tokenCode": "PB-ABC123-XYZ789",
    "customerName": "Jane Smith",
    "customerWhatsapp": "081234567890",
    "status": "pending",
    "package": { ... },
    "booth": { ... },
    "transactions": [],
    "photoSessions": []
  }
}
```

#### PATCH /tokens/:id/status
Update token status.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "status": "expired"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Token status updated successfully",
  "data": {
    "id": "uuid",
    "tokenCode": "PB-ABC123-XYZ789",
    "status": "expired",
    "package": { ... },
    "booth": { ... }
  }
}
```

#### DELETE /tokens/:id
Delete token (admin only).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "message": "Token deleted successfully"
}
```

---

## Transaction Management

### 4. Transaction Routes (`/transactions`)

#### POST /transactions
Create new transaction and generate token.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "packageId": "uuid",
  "boothId": "uuid",
  "customerName": "Jane Smith",
  "customerWhatsapp": "081234567890",
  "paymentMethod": "cash",
  "createdById": "uuid",
  "discountId": "uuid" // optional
}
```

**Response:**
```json
{
  "transaction": {
    "id": "uuid",
    "invoiceCode": "INV-1234567890",
    "packageId": "uuid",
    "subtotal": 100000,
    "discountAmount": 10000,
    "total": 90000,
    "paymentMethod": "cash",
    "status": "paid",
    "createdById": "uuid",
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "token": {
    "id": "uuid",
    "tokenCode": "PB-ABC123-XYZ789",
    "customerName": "Jane Smith",
    "customerWhatsapp": "081234567890",
    "status": "pending"
  }
}
```

#### GET /transactions
Get all transactions.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
[
  {
    "id": "uuid",
    "invoiceCode": "INV-1234567890",
    "packageId": "uuid",
    "subtotal": 100000,
    "discountAmount": 10000,
    "total": 90000,
    "paymentMethod": "cash",
    "status": "paid",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "package": {
      "name": "Premium Package",
      "price": 100000
    },
    "token": {
      "tokenCode": "PB-ABC123-XYZ789",
      "customerName": "Jane Smith"
    }
  }
]
```

#### GET /transactions/:id
Get transaction by ID.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "id": "uuid",
  "invoiceCode": "INV-1234567890",
  "packageId": "uuid",
  "subtotal": 100000,
  "discountAmount": 10000,
  "total": 90000,
  "paymentMethod": "cash",
  "status": "paid",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "package": {
    "name": "Premium Package",
    "price": 100000
  },
  "token": {
    "tokenCode": "PB-ABC123-XYZ789",
    "customerName": "Jane Smith"
  }
}
```

---

## Error Responses

All endpoints may return error responses in the following format:

```json
{
  "success": false,
  "message": "Error message here"
}
```

Common HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

---

## Authentication

Most endpoints require authentication using JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

Get the token from `/auth/login` or `/auth/register` endpoint.

---

## Environment Variables

Required environment variables (see `.env.example`):

```env
PORT=3001
NODE_ENV=development
DATABASE_URL="postgresql://username:password@localhost:5432/photobooth_db?schema=public"
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:3000
```
