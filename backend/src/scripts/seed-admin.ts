import 'dotenv/config';
import { PrismaService } from '../prisma/prisma.service.js';
import { seedAdmin } from '../prisma/seed-admin.js';
import { ConfigService } from '@nestjs/config';

async function run() {
  const configService = new ConfigService();
  const prisma = new PrismaService(configService);
  await prisma.$connect();

  try {
    const result = await seedAdmin(prisma);
    console.log('Seed admin result:', result);
  } finally {
    await prisma.$disconnect();
  }
}

run().catch((err) => {
  console.error('Seed admin failed:', err);
  process.exit(1);
});
