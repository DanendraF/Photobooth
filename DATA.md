# Photobooth API - Sample Data for Testing

Data ini siap untuk di-copy paste ke Postman untuk testing API.

---

## 1. Authentication & Users

### Register Admin User
```json
{
  "name": "Admin Photobooth",
  "email": "admin@photobooth.com",
  "password": "admin123",
  "phone": "081234567890",
  "role": "admin"
}
```

### Register Operator User
```json
{
  "name": "Operator Booth A",
  "email": "operator@photobooth.com",
  "password": "operator123",
  "phone": "081234567891",
  "role": "operator"
}
```

### Login Admin
```json
{
  "email": "admin@photobooth.com",
  "password": "admin123"
}
```

### Login Operator
```json
{
  "email": "operator@photobooth.com",
  "password": "operator123"
}
```

---

## 2. Booths (Lokasi)

### Create Booth A
```json
{
  "name": "Booth A",
  "location": "Mall Central Park Jakarta",
  "status": "active"
}
```

### Create Booth B
```json
{
  "name": "Booth B",
  "location": "Grand Indonesia Shopping Town",
  "status": "active"
}
```

### Create Booth C
```json
{
  "name": "Booth C",
  "location": "Plaza Indonesia",
  "status": "active"
}
```

---

## 3. Packages

### Create Package - Basic (Prince)
```json
{
  "name": "Paket Basic",
  "price": 50000,
  "durationMinutes": 15,
  "stickerCount": 5,
  "filterCount": 3,
  "photoStripCount": 1,
  "thumbnailUrl": "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=400",
  "status": "active",
  "benefits": [
    "4 Pose Foto",
    "1 Lembar Cetak",
    "Pilihan 3 Filter",
    "5 Sticker Lucu",
    "File Digital"
  ]
}
```

### Create Package - Premium (Prince)
```json
{
  "name": "Paket Premium",
  "price": 85000,
  "durationMinutes": 30,
  "stickerCount": 10,
  "filterCount": 8,
  "photoStripCount": 2,
  "thumbnailUrl": "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400",
  "status": "active",
  "benefits": [
    "6 Pose Foto",
    "2 Lembar Cetak",
    "Pilihan 8 Filter Premium",
    "10 Sticker Eksklusif",
    "Custom Frame",
    "File HD Digital",
    "Soft Copy dikirim via WhatsApp"
  ]
}
```

### Create Package - Fun
```json
{
  "name": "Paket Fun",
  "price": 65000,
  "durationMinutes": 20,
  "stickerCount": 8,
  "filterCount": 5,
  "photoStripCount": 2,
  "thumbnailUrl": "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400",
  "status": "active",
  "benefits": [
    "5 Pose Foto",
    "2 Lembar Cetak",
    "Pilihan 5 Filter Fun",
    "8 Sticker Keren",
    "Background Custom",
    "File Digital"
  ]
}
```

### Create Package - Deluxe
```json
{
  "name": "Paket Deluxe",
  "price": 120000,
  "durationMinutes": 45,
  "stickerCount": 15,
  "filterCount": 12,
  "photoStripCount": 3,
  "thumbnailUrl": "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=400",
  "status": "active",
  "benefits": [
    "8 Pose Foto",
    "3 Lembar Cetak",
    "Semua Filter Premium",
    "15 Sticker Premium",
    "Custom Frame & Border",
    "File 4K Digital",
    "Video Boomerang",
    "Soft Copy via Email & WhatsApp"
  ]
}
```

---

## 4. Grids (Layout Template)

### Create Grid - 2x2 Classic
```json
{
  "name": "2x2 Classic",
  "layoutType": "2x2",
  "templateUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400"
}
```

### Create Grid - 3x2 Strip
```json
{
  "name": "3x2 Photo Strip",
  "layoutType": "3x2",
  "templateUrl": "https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?w=400"
}
```

### Create Grid - 4x1 Vertical
```json
{
  "name": "4x1 Vertical Strip",
  "layoutType": "4x1",
  "templateUrl": "https://images.unsplash.com/photo-1618556450991-2f1af64e8191?w=400"
}
```

### Create Grid - 2x3 Portrait
```json
{
  "name": "2x3 Portrait",
  "layoutType": "2x3",
  "templateUrl": "https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?w=400"
}
```

---

## 5. Discounts

### Create Discount - Promo Halloween
```json
{
  "name": "Promo Halloween",
  "type": "percentage",
  "value": 10,
  "minTransaction": 50000,
  "startDate": "2024-12-01T00:00:00Z",
  "endDate": "2024-12-30T23:59:59Z",
  "isLimited": true,
  "usageLimit": 100,
  "status": "active",
  "discountMode": "all"
}
```

### Create Discount - Diskon Tahun Baru (25%)
```json
{
  "name": "Diskon Tahun Baru 2025",
  "type": "percentage",
  "value": 25,
  "minTransaction": 75000,
  "startDate": "2024-12-25T00:00:00Z",
  "endDate": "2025-01-05T23:59:59Z",
  "isLimited": true,
  "usageLimit": 200,
  "status": "active",
  "discountMode": "selected"
}
```

### Create Discount - Potongan 20rb
```json
{
  "name": "Potongan 20rb",
  "type": "fixed",
  "value": 20000,
  "minTransaction": 100000,
  "startDate": "2024-11-01T00:00:00Z",
  "endDate": "2025-12-31T23:59:59Z",
  "isLimited": false,
  "usageLimit": null,
  "status": "active",
  "discountMode": "all"
}
```

### Create Discount - Flash Sale Weekend
```json
{
  "name": "Flash Sale Weekend",
  "type": "percentage",
  "value": 15,
  "minTransaction": 50000,
  "startDate": "2024-12-01T00:00:00Z",
  "endDate": "2024-12-31T23:59:59Z",
  "isLimited": true,
  "usageLimit": 50,
  "status": "active",
  "discountMode": "all"
}
```

---

## 6. Transactions (akan auto-generate Token)

### Create Transaction 1 - Customer with Premium Package
```json
{
  "packageId": "{{package_premium_id}}",
  "boothId": "{{booth_a_id}}",
  "customerName": "Budi Santoso",
  "customerWhatsapp": "081234567890",
  "paymentMethod": "cash",
  "createdById": "{{admin_user_id}}",
  "discountId": "{{discount_halloween_id}}"
}
```

**Note:** Ganti `{{package_premium_id}}`, `{{booth_a_id}}`, dll dengan ID yang didapat dari create endpoints sebelumnya.

### Create Transaction 2 - Customer with Basic Package
```json
{
  "packageId": "{{package_basic_id}}",
  "boothId": "{{booth_b_id}}",
  "customerName": "Siti Nurhaliza",
  "customerWhatsapp": "081234567891",
  "paymentMethod": "qris",
  "createdById": "{{admin_user_id}}"
}
```

### Create Transaction 3 - Customer with Fun Package
```json
{
  "packageId": "{{package_fun_id}}",
  "boothId": "{{booth_a_id}}",
  "customerName": "Andi Wijaya",
  "customerWhatsapp": "081234567892",
  "paymentMethod": "transfer",
  "createdById": "{{operator_user_id}}",
  "discountId": "{{discount_newyear_id}}"
}
```

---

## 7. Tokens (Manual Create - jika tidak pakai Transaction)

### Create Token 1
```json
{
  "customerName": "Dewi Lestari",
  "customerWhatsapp": "081234567893",
  "packageId": "{{package_premium_id}}",
  "boothId": "{{booth_c_id}}"
}
```

### Create Token 2
```json
{
  "customerName": "Rudi Hartono",
  "customerWhatsapp": "081234567894",
  "packageId": "{{package_deluxe_id}}",
  "boothId": "{{booth_a_id}}"
}
```

---

## 8. Photo Sessions

### Create Photo Session 1
```json
{
  "tokenId": "{{token_id_1}}",
  "packageId": "{{package_premium_id}}",
  "boothId": "{{booth_a_id}}",
  "gridId": "{{grid_2x2_id}}"
}
```

### Create Photo Session 2 (without token - untuk testing)
```json
{
  "packageId": "{{package_basic_id}}",
  "boothId": "{{booth_b_id}}",
  "gridId": "{{grid_4x1_id}}"
}
```

---

## 9. Photos (Bulk Upload)

### Upload 4 Photos for Session
```json
{
  "sessionId": "{{session_id_1}}",
  "photos": [
    {
      "photoUrl": "https://images.unsplash.com/photo-1554080353-a576cf803bda?w=800",
      "orderIndex": 0
    },
    {
      "photoUrl": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
      "orderIndex": 1
    },
    {
      "photoUrl": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800",
      "orderIndex": 2
    },
    {
      "photoUrl": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800",
      "orderIndex": 3
    }
  ]
}
```

### Upload Single Photo
```json
{
  "sessionId": "{{session_id_1}}",
  "photoUrl": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800",
  "orderIndex": 4
}
```

---

## 10. Final Photos (Composite Result)

### Create Final Photo 1
```json
{
  "sessionId": "{{session_id_1}}",
  "finalUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200",
  "width": 1920,
  "height": 1080,
  "size": 2048576
}
```

### Create Final Photo 2 (HD)
```json
{
  "sessionId": "{{session_id_2}}",
  "finalUrl": "https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?w=1920",
  "width": 3840,
  "height": 2160,
  "size": 4194304
}
```

---

## 11. Complete Workflow Data

### Full Customer Journey Example

#### Step 1: Admin Login
```json
POST /api/auth/login
{
  "email": "admin@photobooth.com",
  "password": "admin123"
}
```
**Save:** `token` to Postman environment

---

#### Step 2: Create Transaction (auto-generates token)
```json
POST /api/transactions
Headers: Authorization: Bearer {{token}}

{
  "packageId": "{{package_premium_id}}",
  "boothId": "{{booth_a_id}}",
  "customerName": "Jane Doe",
  "customerWhatsapp": "081298765432",
  "paymentMethod": "cash",
  "createdById": "{{admin_user_id}}",
  "discountId": "{{discount_halloween_id}}"
}
```
**Returns:** Transaction + Token
**Save:** `token.tokenCode` dan `token.id`

---

#### Step 3: Validate Token
```json
POST /api/tokens/validate/{{token_code}}
Headers: Authorization: Bearer {{token}}
```

---

#### Step 4: Create Photo Session
```json
POST /api/photo-sessions
Headers: Authorization: Bearer {{token}}

{
  "tokenId": "{{token_id}}",
  "packageId": "{{package_premium_id}}",
  "boothId": "{{booth_a_id}}",
  "gridId": "{{grid_2x2_id}}"
}
```
**Save:** `session.id`

---

#### Step 5: Start Photo Session
```json
POST /api/photo-sessions/{{session_id}}/start
Headers: Authorization: Bearer {{token}}
```

---

#### Step 6: Upload Photos (Bulk)
```json
POST /api/photos/bulk
Headers: Authorization: Bearer {{token}}

{
  "sessionId": "{{session_id}}",
  "photos": [
    {
      "photoUrl": "https://images.unsplash.com/photo-1554080353-a576cf803bda?w=800",
      "orderIndex": 0
    },
    {
      "photoUrl": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
      "orderIndex": 1
    },
    {
      "photoUrl": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800",
      "orderIndex": 2
    },
    {
      "photoUrl": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800",
      "orderIndex": 3
    }
  ]
}
```

---

#### Step 7: Create Final Photo (Composite)
```json
POST /api/final-photos
Headers: Authorization: Bearer {{token}}

{
  "sessionId": "{{session_id}}",
  "finalUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1920",
  "width": 1920,
  "height": 1080,
  "size": 2048576
}
```

---

#### Step 8: Complete Session
```json
POST /api/photo-sessions/{{session_id}}/complete
Headers: Authorization: Bearer {{token}}
```

---

#### Step 9: Mark Token as Used
```json
POST /api/tokens/use/{{token_code}}
Headers: Authorization: Bearer {{token}}
```

---

## 12. Quick Test Data Sets

### Minimal Setup (5 requests)
1. Register Admin
2. Create 1 Package
3. Create 1 Booth
4. Create 1 Grid
5. Login

### Full Setup (15 requests)
1. Register Admin & Operator
2. Login Admin
3. Create 4 Packages (Basic, Premium, Fun, Deluxe)
4. Create 3 Booths (A, B, C)
5. Create 4 Grids (2x2, 3x2, 4x1, 2x3)
6. Create 4 Discounts
7. Create 3 Transactions (auto-generates tokens)

### Complete Customer Flow (10 requests)
1. Login
2. Validate Token
3. Create Session
4. Start Session
5. Upload 4 Photos (bulk)
6. Create Final Photo
7. Complete Session
8. Use Token
9. Get Session Details
10. Get Final Photo

---

## 13. Sample Phone Numbers (Indonesia)

```
081234567890  - Budi Santoso
081234567891  - Siti Nurhaliza
081234567892  - Andi Wijaya
081234567893  - Dewi Lestari
081234567894  - Rudi Hartono
081298765432  - Jane Doe
081298765433  - John Smith
081298765434  - Ahmad Rizky
081298765435  - Putri Ayu
081298765436  - Dimas Prasetyo
```

---

## 14. Sample Voucher Codes

```
HALLOWEEN-25
NEWYEAR2025
WEEKEND15
FLASHSALE
PROMO20K
XMAS24
VALENTINE25
LEBARAN25
```

---

## Notes:

1. **Ganti {{variable}}** dengan actual ID yang didapat dari response
2. **Save ke Postman Environment** untuk reusable
3. **Photo URLs** menggunakan Unsplash placeholder - bisa diganti dengan URL lain
4. **Phone numbers** format Indonesia (+62)
5. **Dates** dalam format ISO 8601 (UTC)
6. **File sizes** dalam bytes (2MB = 2048576 bytes)

---

## Postman Environment Variables

Set these in Postman Environment:

| Variable | Description | Example |
|----------|-------------|---------|
| base_url | API Base URL | http://localhost:3001/api |
| token | JWT Token | eyJhbGc... |
| admin_user_id | Admin User ID | uuid |
| operator_user_id | Operator User ID | uuid |
| booth_a_id | Booth A ID | uuid |
| booth_b_id | Booth B ID | uuid |
| booth_c_id | Booth C ID | uuid |
| package_basic_id | Basic Package ID | uuid |
| package_premium_id | Premium Package ID | uuid |
| package_fun_id | Fun Package ID | uuid |
| package_deluxe_id | Deluxe Package ID | uuid |
| grid_2x2_id | 2x2 Grid ID | uuid |
| grid_3x2_id | 3x2 Grid ID | uuid |
| grid_4x1_id | 4x1 Grid ID | uuid |
| discount_halloween_id | Halloween Discount ID | uuid |
| discount_newyear_id | New Year Discount ID | uuid |
| token_code | Token Code | PB-XXX-YYY |
| token_id | Token ID | uuid |
| session_id | Session ID | uuid |
