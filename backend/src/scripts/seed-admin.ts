import 'dotenv/config';
import { PrismaClient } from '../generated/prisma/client.js';
import * as bcrypt from 'bcryptjs';

async function main() {
  const email = (process.env.SEED_ADMIN_EMAIL || 'admin@sitesentry.local')
    .trim()
    .toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD || 'ChangeMe123!';
  const passwordHash = await bcrypt.hash(password, 10);

  const prisma = new PrismaClient();
  await prisma.$connect();

  try {
    const user = await prisma.user.upsert({
      where: { email },
      update: {
        passwordHash,
      },
      create: {
        email,
        passwordHash,
        role: 'ADMIN',
      },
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

main().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
