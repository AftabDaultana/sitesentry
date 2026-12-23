import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';
import * as bcrypt from 'bcryptjs';

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set');
  const u = new URL(url);
  console.log(
    `Seeding host=${u.hostname}:${u.port || 5432} db=${u.pathname.slice(1)}`,
  );

  const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase() ?? '';
  const password = process.env.SEED_ADMIN_PASSWORD;
  if (!email || !password)
    throw new Error('Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD');

  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: url }),
  });
  try {
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.upsert({
      where: { email },
      update: { passwordHash, role: 'ADMIN' },
      create: { email, passwordHash, role: 'ADMIN' },
    });
    console.log('Seeded admin user:', {
      id: user.id,
      email: user.email,
      role: user.role,
    });
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error('Seed failed:', e);
  process.exit(1);
});
