# API Endpoints - Diskon & Voucher

Dokumentasi API endpoints untuk manajemen diskon dan voucher.

## Base URL
```
/api/discounts
```

## Endpoints

### 1. GET /api/discounts
Mengambil daftar semua diskon & voucher dengan pagination.

**Query Parameters:**
- `page` (optional): Nomor halaman (default: 1)
- `limit` (optional): Jumlah data per halaman (default: 10)
- `status` (optional): Filter berdasarkan status ('active' atau 'inactive')
- `search` (optional): Pencarian berdasarkan nama diskon

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "Promo Halloween",
      "type": "percentage",
      "value": 10,
      "minTransaction": 50000,
      "startDate": "2025-12-01T00:00:00.000Z",
      "endDate": "2025-12-30T00:00:00.000Z",
      "isLimited": true,
      "usageLimit": 100,
      "status": "active",
      "discountMode": "voucher",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "discountPackages": [
        {
          "id": "uuid",
          "package": {
            "id": "uuid",
            "name": "Paket Premium",
            "price": 100000
          }
        }
      ],
      "voucherCodes": [
        {
          "id": "uuid",
          "code": "HALLOWEEN-25",
          "isUsed": false
        }
      ],
      "_count": {
        "voucherCodes": 1
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "totalPages": 1
  },
  "message": "Berhasil mengambil data diskon & voucher"
}
```

### 2. GET /api/discounts/:id
Mengambil detail diskon & voucher berdasarkan ID.

**Path Parameters:**
- `id`: UUID dari diskon

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "Promo Halloween",
    "type": "percentage",
    "value": 10,
    "minTransaction": 50000,
    "startDate": "2025-12-01T00:00:00.000Z",
    "endDate": "2025-12-30T00:00:00.000Z",
    "isLimited": true,
    "usageLimit": 100,
    "status": "active",
    "discountMode": "voucher",
    "createdAt": "2025-01-01T00:00:00.000Z",
    "discountPackages": [...],
    "voucherCodes": [...]
  },
  "message": "Berhasil mengambil data diskon & voucher"
}
```

### 3. POST /api/discounts
Membuat diskon & voucher baru.

**Request Body:**
```json
{
  "name": "Promo Halloween",
  "type": "percentage",  // "percentage" atau "fixed"
  "value": 10,  // Nilai diskon (persentase atau nominal)
  "minTransaction": 50000,  // Minimal transaksi (optional)
  "startDate": "2025-12-01T00:00:00.000Z",
  "endDate": "2025-12-30T00:00:00.000Z",
  "isLimited": true,  // true jika dibatasi, false jika tidak terbatas
  "usageLimit": 100,  // Wajib jika isLimited = true
  "status": "active",  // "active" atau "inactive"
  "discountMode": "voucher",  // "all", "selected", atau "voucher"
  "packageIds": ["uuid-package-1", "uuid-package-2"],  // Wajib jika discountMode = "selected"
  "voucherCode": "HALLOWEEN-25"  // Wajib jika discountMode = "voucher"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "Promo Halloween",
    ...
  },
  "message": "Diskon & voucher berhasil dibuat"
}
```

**Validasi:**
- `name`: Wajib diisi, minimal 1 karakter
- `type`: Harus "percentage" atau "fixed"
- `value`: Harus positif
- `startDate`: Harus sebelum `endDate`
- `isLimited`: Jika true, `usageLimit` wajib diisi dan harus positif
- `discountMode`: 
  - Jika "selected", `packageIds` wajib diisi (minimal 1 paket)
  - Jika "voucher", `voucherCode` wajib diisi

### 4. PUT /api/discounts/:id
Memperbarui diskon & voucher.

**Path Parameters:**
- `id`: UUID dari diskon

**Request Body:**
Semua field optional, hanya field yang ingin diupdate yang perlu dikirim:
```json
{
  "name": "Promo Halloween Updated",
  "status": "inactive",
  "usageLimit": 200
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "Promo Halloween Updated",
    ...
  },
  "message": "Diskon & voucher berhasil diperbarui"
}
```

### 5. DELETE /api/discounts/:id
Menghapus diskon & voucher.

**Path Parameters:**
- `id`: UUID dari diskon

**Response:**
```json
{
  "success": true,
  "data": null,
  "message": "Diskon & voucher berhasil dihapus"
}
```

### 6. GET /api/discounts/:id/voucher-codes
Mengambil daftar kode voucher untuk diskon tertentu.

**Path Parameters:**
- `id`: UUID dari diskon

**Query Parameters:**
- `page` (optional): Nomor halaman (default: 1)
- `limit` (optional): Jumlah data per halaman (default: 10)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "code": "HALLOWEEN-25",
      "isUsed": false,
      "usedAt": null,
      "createdAt": "2025-01-01T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "totalPages": 1
  },
  "message": "Berhasil mengambil data kode voucher"
}
```

## Error Responses

Semua endpoint mengembalikan error dalam format berikut:

```json
{
  "success": false,
  "error": {
    "message": "Pesan error"
  }
}
```

**Status Codes:**
- `400`: Bad Request (validasi gagal atau data tidak valid)
- `404`: Not Found (diskon tidak ditemukan)
- `500`: Internal Server Error

## Catatan

1. **Discount Mode:**
   - `all`: Diskon berlaku untuk semua paket
   - `selected`: Diskon hanya berlaku untuk paket yang dipilih (wajib kirim `packageIds`)
   - `voucher`: Diskon menggunakan kode voucher (wajib kirim `voucherCode`)

2. **Type:**
   - `percentage`: Nilai diskon dalam persentase (contoh: 10 = 10%)
   - `fixed`: Nilai diskon dalam nominal (contoh: 10000 = Rp 10.000)

3. **Status:**
   - `active`: Diskon aktif dan dapat digunakan
   - `inactive`: Diskon tidak aktif

4. Semua tanggal harus dalam format ISO 8601 (YYYY-MM-DDTHH:mm:ss.sssZ)

