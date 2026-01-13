# Photobooth API - Postman Collection Guide

Base URL: `http://localhost:3001/api`

## Table of Contents
1. [Authentication & Users](#1-authentication--users)
2. [Packages, Booths & Discounts](#2-packages-booths--discounts)
3. [Tokens & Transactions](#3-tokens--transactions)
4. [Photo Sessions](#4-photo-sessions)
5. [Photos & Grids](#5-photos--grids)
6. [Final Photos](#6-final-photos)

---

## Setup

### Environment Variables
Create an environment in Postman with these variables:
- `base_url`: `http://localhost:3001/api`
- `token`: (will be set after login)

---

## 1. Authentication & Users

### 1.1 Register User
```
POST {{base_url}}/auth/register
```
**Body (JSON):**
```json
{
  "name": "Admin User",
  "email": "admin@photobooth.com",
  "password": "admin123",
  "phone": "081234567890",
  "role": "admin"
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
      "name": "Admin User",
      "email": "admin@photobooth.com",
      "role": "admin",
      "token": "jwt_token_here"
    },
    "token": "jwt_token_here"
  }
}
```

**Test Script:**
```javascript
if (pm.response.code === 201) {
    var jsonData = pm.response.json();
    pm.environment.set("token", jsonData.data.token);
}
```

---

### 1.2 Login
```
POST {{base_url}}/auth/login
```
**Body (JSON):**
```json
{
  "email": "admin@photobooth.com",
  "password": "admin123"
}
```

**Test Script:**
```javascript
if (pm.response.code === 200) {
    var jsonData = pm.response.json();
    pm.environment.set("token", jsonData.data.token);
}
```

---

### 1.3 Get Profile
```
GET {{base_url}}/auth/profile
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 1.4 Get All Users (Admin Only)
```
GET {{base_url}}/users
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 1.5 Get User by ID
```
GET {{base_url}}/users/:id
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 1.6 Get User Statistics
```
GET {{base_url}}/users/:id/stats
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 1.7 Update User
```
PUT {{base_url}}/users/:id
```
**Headers:**
```
Authorization: Bearer {{token}}
```
**Body (JSON):**
```json
{
  "name": "Updated Name",
  "phone": "081234567890"
}
```

---

### 1.8 Delete User (Admin Only)
```
DELETE {{base_url}}/users/:id
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

## 2. Packages, Booths & Discounts

### 2.1 Get All Packages
```
GET {{base_url}}/packages
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 2.2 Create Package
```
POST {{base_url}}/packages
```
**Headers:**
```
Authorization: Bearer {{token}}
```
**Body (JSON):**
```json
{
  "name": "Premium Package",
  "price": 100000,
  "durationMinutes": 30,
  "stickerCount": 10,
  "filterCount": 5,
  "photoStripCount": 2,
  "thumbnailUrl": "https://example.com/thumbnail.jpg",
  "benefits": ["High Quality Print", "Digital Copy", "Custom Frame"]
}
```

---

### 2.3 Get All Booths
```
GET {{base_url}}/booths
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 2.4 Create Booth
```
POST {{base_url}}/booths
```
**Headers:**
```
Authorization: Bearer {{token}}
```
**Body (JSON):**
```json
{
  "name": "Booth A",
  "location": "Mall Central Jakarta",
  "status": "active"
}
```

---

### 2.5 Get All Discounts
```
GET {{base_url}}/discounts
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 2.6 Create Discount
```
POST {{base_url}}/discounts
```
**Headers:**
```
Authorization: Bearer {{token}}
```
**Body (JSON):**
```json
{
  "name": "New Year Promo",
  "type": "percentage",
  "value": 20,
  "minTransaction": 50000,
  "startDate": "2024-01-01T00:00:00Z",
  "endDate": "2024-12-31T23:59:59Z",
  "isLimited": true,
  "usageLimit": 100,
  "discountMode": "all",
  "packageIds": []
}
```

---

## 3. Tokens & Transactions

### 3.1 Get Token Statistics
```
GET {{base_url}}/tokens/stats
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 3.2 Get All Tokens
```
GET {{base_url}}/tokens
```
**Headers:**
```
Authorization: Bearer {{token}}
```
**Query Parameters:**
- `status`: pending | used | expired
- `boothId`: filter by booth
- `packageId`: filter by package

---

### 3.3 Create Token
```
POST {{base_url}}/tokens
```
**Headers:**
```
Authorization: Bearer {{token}}
```
**Body (JSON):**
```json
{
  "customerName": "Jane Doe",
  "customerWhatsapp": "081234567890",
  "packageId": "package_uuid_here",
  "boothId": "booth_uuid_here"
}
```

**Test Script:**
```javascript
if (pm.response.code === 201) {
    var jsonData = pm.response.json();
    pm.environment.set("token_id", jsonData.data.id);
    pm.environment.set("token_code", jsonData.data.tokenCode);
}
```

---

### 3.4 Get Token by Code
```
GET {{base_url}}/tokens/code/:code
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 3.5 Validate Token
```
POST {{base_url}}/tokens/validate/:code
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 3.6 Use Token
```
POST {{base_url}}/tokens/use/:code
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 3.7 Create Transaction
```
POST {{base_url}}/transactions
```
**Headers:**
```
Authorization: Bearer {{token}}
```
**Body (JSON):**
```json
{
  "packageId": "package_uuid_here",
  "boothId": "booth_uuid_here",
  "customerName": "Jane Doe",
  "customerWhatsapp": "081234567890",
  "paymentMethod": "cash",
  "createdById": "user_uuid_here",
  "discountId": "discount_uuid_here"
}
```

---

### 3.8 Get All Transactions
```
GET {{base_url}}/transactions
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 3.9 Get Transaction by ID
```
GET {{base_url}}/transactions/:id
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

## 4. Photo Sessions

### 4.1 Get Session Statistics
```
GET {{base_url}}/photo-sessions/stats
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 4.2 Get All Photo Sessions
```
GET {{base_url}}/photo-sessions
```
**Headers:**
```
Authorization: Bearer {{token}}
```
**Query Parameters:**
- `status`: pending | in_progress | completed
- `boothId`: filter by booth
- `tokenId`: filter by token

---

### 4.3 Create Photo Session
```
POST {{base_url}}/photo-sessions
```
**Headers:**
```
Authorization: Bearer {{token}}
```
**Body (JSON):**
```json
{
  "tokenId": "token_uuid_here",
  "packageId": "package_uuid_here",
  "boothId": "booth_uuid_here",
  "gridId": "grid_uuid_here"
}
```

**Test Script:**
```javascript
if (pm.response.code === 201) {
    var jsonData = pm.response.json();
    pm.environment.set("session_id", jsonData.data.id);
}
```

---

### 4.4 Get Photo Session by ID
```
GET {{base_url}}/photo-sessions/:id
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 4.5 Start Photo Session
```
POST {{base_url}}/photo-sessions/:id/start
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 4.6 Complete Photo Session
```
POST {{base_url}}/photo-sessions/:id/complete
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 4.7 Update Photo Session
```
PUT {{base_url}}/photo-sessions/:id
```
**Headers:**
```
Authorization: Bearer {{token}}
```
**Body (JSON):**
```json
{
  "gridId": "grid_uuid_here",
  "status": "in_progress"
}
```

---

### 4.8 Delete Photo Session (Admin Only)
```
DELETE {{base_url}}/photo-sessions/:id
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

## 5. Photos & Grids

### 5.1 Get All Photos
```
GET {{base_url}}/photos
```
**Headers:**
```
Authorization: Bearer {{token}}
```
**Query Parameters:**
- `sessionId`: filter by session

---

### 5.2 Create Single Photo
```
POST {{base_url}}/photos
```
**Headers:**
```
Authorization: Bearer {{token}}
```
**Body (JSON):**
```json
{
  "sessionId": "session_uuid_here",
  "photoUrl": "https://example.com/photo1.jpg",
  "orderIndex": 0
}
```

---

### 5.3 Create Bulk Photos
```
POST {{base_url}}/photos/bulk
```
**Headers:**
```
Authorization: Bearer {{token}}
```
**Body (JSON):**
```json
{
  "sessionId": "session_uuid_here",
  "photos": [
    {
      "photoUrl": "https://example.com/photo1.jpg",
      "orderIndex": 0
    },
    {
      "photoUrl": "https://example.com/photo2.jpg",
      "orderIndex": 1
    },
    {
      "photoUrl": "https://example.com/photo3.jpg",
      "orderIndex": 2
    },
    {
      "photoUrl": "https://example.com/photo4.jpg",
      "orderIndex": 3
    }
  ]
}
```

---

### 5.4 Get Photos by Session
```
GET {{base_url}}/photos/session/:sessionId
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 5.5 Get Photo Count by Session
```
GET {{base_url}}/photos/session/:sessionId/count
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 5.6 Get Photo by ID
```
GET {{base_url}}/photos/:id
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 5.7 Update Photo
```
PUT {{base_url}}/photos/:id
```
**Headers:**
```
Authorization: Bearer {{token}}
```
**Body (JSON):**
```json
{
  "photoUrl": "https://example.com/photo_updated.jpg",
  "orderIndex": 1
}
```

---

### 5.8 Delete Photo (Admin Only)
```
DELETE {{base_url}}/photos/:id
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 5.9 Delete Photos by Session (Admin Only)
```
DELETE {{base_url}}/photos/session/:sessionId
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 5.10 Get Grid Statistics
```
GET {{base_url}}/grids/stats
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 5.11 Get All Grids
```
GET {{base_url}}/grids
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 5.12 Create Grid (Admin Only)
```
POST {{base_url}}/grids
```
**Headers:**
```
Authorization: Bearer {{token}}
```
**Body (JSON):**
```json
{
  "name": "2x2 Grid",
  "layoutType": "2x2",
  "templateUrl": "https://example.com/templates/2x2.png"
}
```

**Test Script:**
```javascript
if (pm.response.code === 201) {
    var jsonData = pm.response.json();
    pm.environment.set("grid_id", jsonData.data.id);
}
```

---

### 5.13 Get Grids by Layout Type
```
GET {{base_url}}/grids/layout/:layoutType
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 5.14 Get Grid by ID
```
GET {{base_url}}/grids/:id
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 5.15 Update Grid (Admin Only)
```
PUT {{base_url}}/grids/:id
```
**Headers:**
```
Authorization: Bearer {{token}}
```
**Body (JSON):**
```json
{
  "name": "2x2 Grid Updated",
  "templateUrl": "https://example.com/templates/2x2_v2.png"
}
```

---

### 5.16 Delete Grid (Admin Only)
```
DELETE {{base_url}}/grids/:id
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

## 6. Final Photos

### 6.1 Get Final Photo Statistics
```
GET {{base_url}}/final-photos/stats
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 6.2 Get All Final Photos
```
GET {{base_url}}/final-photos
```
**Headers:**
```
Authorization: Bearer {{token}}
```
**Query Parameters:**
- `sessionId`: filter by session

---

### 6.3 Create Final Photo
```
POST {{base_url}}/final-photos
```
**Headers:**
```
Authorization: Bearer {{token}}
```
**Body (JSON):**
```json
{
  "sessionId": "session_uuid_here",
  "finalUrl": "https://example.com/final/photo.jpg",
  "width": 1920,
  "height": 1080,
  "size": 2048576
}
```

---

### 6.4 Get Final Photo by Session
```
GET {{base_url}}/final-photos/session/:sessionId
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 6.5 Get Final Photo by ID
```
GET {{base_url}}/final-photos/:id
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 6.6 Update Final Photo
```
PUT {{base_url}}/final-photos/:id
```
**Headers:**
```
Authorization: Bearer {{token}}
```
**Body (JSON):**
```json
{
  "finalUrl": "https://example.com/final/photo_v2.jpg",
  "size": 2560000
}
```

---

### 6.7 Delete Final Photo (Admin Only)
```
DELETE {{base_url}}/final-photos/:id
```
**Headers:**
```
Authorization: Bearer {{token}}
```

---

## Complete Workflow Example

### Typical Customer Flow

1. **Register/Login Admin**
   ```
   POST /auth/register
   POST /auth/login
   ```

2. **Setup Master Data**
   ```
   POST /packages (create package)
   POST /booths (create booth)
   POST /grids (create grid layouts)
   POST /discounts (create discount if any)
   ```

3. **Create Transaction & Token**
   ```
   POST /transactions (creates transaction + auto generates token)
   # OR
   POST /tokens (create token directly)
   ```

4. **Customer Uses Token - Start Photo Session**
   ```
   POST /tokens/validate/:code (validate token)
   POST /photo-sessions (create session)
   POST /photo-sessions/:id/start (start session)
   ```

5. **Capture Photos**
   ```
   POST /photos/bulk (upload all captured photos)
   # OR
   POST /photos (upload photos one by one)
   ```

6. **Generate Final Photo**
   ```
   POST /final-photos (create composite/final photo)
   ```

7. **Complete Session**
   ```
   POST /photo-sessions/:id/complete
   POST /tokens/use/:code (mark token as used)
   ```

---

## Error Handling

All endpoints return errors in this format:

```json
{
  "success": false,
  "message": "Error message here"
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

---

## Postman Environment Setup

Create these environment variables:

| Variable | Initial Value | Current Value |
|----------|--------------|---------------|
| base_url | http://localhost:3001/api | |
| token | | (auto-set after login) |
| user_id | | (auto-set) |
| package_id | | (auto-set) |
| booth_id | | (auto-set) |
| grid_id | | (auto-set) |
| token_id | | (auto-set) |
| token_code | | (auto-set) |
| session_id | | (auto-set) |
| discount_id | | (auto-set) |

---

## Testing Tips

1. **Always login first** to get the JWT token
2. **Create master data** (packages, booths, grids) before creating transactions
3. **Use test scripts** to automatically save IDs to environment variables
4. **Check statistics endpoints** to verify data integrity
5. **Test role-based access** by creating both admin and operator users

---

## Import to Postman

You can use this guide to manually create requests in Postman, or create a collection based on this documentation.

**Recommended Collection Structure:**
```
Photobooth API
├── 1. Auth
│   ├── Register
│   ├── Login
│   ├── Get Profile
│   └── Verify Token
├── 2. Users
│   ├── Get All Users
│   ├── Get User by ID
│   ├── Update User
│   └── Delete User
├── 3. Master Data
│   ├── Packages
│   ├── Booths
│   └── Discounts
├── 4. Tokens & Transactions
│   ├── Tokens
│   └── Transactions
├── 5. Photo Sessions
│   └── Sessions CRUD + Actions
├── 6. Photos
│   ├── Photos CRUD
│   └── Grids CRUD
└── 7. Final Photos
    └── Final Photos CRUD
```
