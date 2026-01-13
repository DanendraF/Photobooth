import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@photobooth.com' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@photobooth.com',
      passwordHash: hashedPassword,
      phone: '081234567890',
      role: 'admin',
    },
  });

  console.log('✅ Created admin user:', admin.email);

  // Create sample booth
  const booth = await prisma.booth.upsert({
    where: { id: '00000000-0000-0000-0000-000000000001' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000001',
      name: 'Booth 1',
      location: 'Lantai 1',
      status: 'active',
    },
  });

  console.log('✅ Created booth:', booth.name);

  // Create sample package
  const package1 = await prisma.package.create({
    data: {
      name: 'Paket Basic',
      price: 50000,
      durationMinutes: 5,
      stickerCount: 5,
      filterCount: 3,
      photoStripCount: 1,
      status: 'active',
      benefits: {
        create: [
          { label: '5 Foto' },
          { label: '3 Filter' },
          { label: '1 Photo Strip' },
        ],
      },
    },
  });

  console.log('✅ Created package:', package1.name);

  console.log('🎉 Seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

