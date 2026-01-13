# Photobooth Backend API

Backend API untuk Photobooth Admin Panel menggunakan Express.js dan Prisma ORM.

## 🚀 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **ORM**: Prisma
- **Database**: PostgreSQL
- **Language**: TypeScript
- **Authentication**: JWT

## 📁 Struktur Folder

```
backend/
├── src/
│   ├── controllers/      # Request handlers
│   ├── middleware/       # Express middleware
│   ├── routes/           # API routes
│   ├── services/         # Business logic
│   ├── utils/            # Utility functions
│   ├── prisma/           # Prisma client & seed
│   └── server.ts         # Entry point
├── prisma/
│   └── schema.prisma     # Database schema
├── .env.example          # Environment variables template
├── package.json
└── tsconfig.json
```

## 🛠️ Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Setup Environment Variables

Copy `.env.example` ke `.env` dan isi dengan konfigurasi yang sesuai:

```bash
cp .env.example .env
```

Edit `.env`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/photobooth?schema=public"
JWT_SECRET="your-super-secret-jwt-key"
PORT=3001
NODE_ENV=development
CORS_ORIGIN="http://localhost:3000"
```

### 3. Setup Database

```bash
# Generate Prisma Client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# (Optional) Seed database
npm run prisma:seed
```

### 4. Run Development Server

```bash
npm run dev
```

Server akan berjalan di `http://localhost:3001`

## 📝 Available Scripts

- `npm run dev` - Start development server dengan hot reload
- `npm run build` - Build untuk production
- `npm run start` - Start production server
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio (database GUI)
- `npm run prisma:seed` - Seed database dengan data awal

## 🗄️ Database Schema

Database menggunakan PostgreSQL dengan schema yang mencakup:

- **Users** - Admin dan operator
- **Booths** - Booth photobooth
- **Packages** - Paket layanan
- **Discounts & Vouchers** - Diskon dan voucher
- **Tokens** - Token aktivasi booth
- **Transactions** - Transaksi pembayaran
- **Photo Sessions** - Sesi foto
- **Photos** - Foto mentah
- **Final Photos** - Foto hasil akhir
- **Grids** - Template layout
- **Stickers** - Sticker yang tersedia
- **Print Requests** - Request cetak foto
- **Activity Logs** - Log aktivitas sistem
- **Whatsapp Logs** - Log pesan WhatsApp

## 🔐 Authentication

API menggunakan JWT untuk autentikasi. Setiap request yang memerlukan autentikasi harus menyertakan header:

```
Authorization: Bearer <token>
```

## 📡 API Endpoints

### Health Check
- `GET /health` - Check server status

### TODO: Routes akan ditambahkan sesuai kebutuhan

## 🧪 Development

### Prisma Studio

Untuk melihat dan mengedit data database secara visual:

```bash
npm run prisma:studio
```

### Database Migrations

Setelah mengubah schema Prisma:

```bash
# Buat migration baru
npm run prisma:migrate

# Atau untuk development (auto-apply)
npx prisma migrate dev --name your_migration_name
```

## 📦 Production

1. Build aplikasi:
```bash
npm run build
```

2. Set environment variables di production

3. Run migrations:
```bash
npm run prisma:migrate
```

4. Start server:
```bash
npm start
```

## 🔒 Security Notes

- Jangan commit file `.env` ke repository
- Gunakan strong JWT secret di production
- Enable HTTPS di production
- Setup rate limiting untuk API endpoints
- Validasi semua input dari client

## 📄 License

ISC

