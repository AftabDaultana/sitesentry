import bcrypt from 'bcryptjs';
import { PrismaService } from './prisma.service.js';

export async function seedAdmin(
  prisma: PrismaService,
  config?: {
    email?: string;
    password?: string;
    name?: string;
  },
) {
  const email = (
    config?.email ||
    process.env.SEED_ADMIN_EMAIL ||
    'madaultana@gmail.com'
  )
    ?.trim()
    .toLowerCase();
  const plainPassword =
    config?.password || process.env.SEED_ADMIN_PASSWORD || 'StrongPassword123!';
  const name = config?.name || process.env.SEED_ADMIN_NAME || 'System Admin';

  const existingAdmin = await prisma.user.findUnique({
    where: { email },
  });

  if (existingAdmin) {
    if (
      existingAdmin.role !== 'ADMIN' ||
      existingAdmin.status !== 'ACTIVE' ||
      !existingAdmin.isEmailVerified
    ) {
      const updated = await prisma.user.update({
        where: { id: existingAdmin.id },
        data: {
          role: 'ADMIN',
          status: 'ACTIVE',
          isEmailVerified: true,
        },
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          status: true,
          isEmailVerified: true,
        },
      });

      return { created: false, updated: true, user: updated };
    }

    const { passwordHash, ...safeExisting } = existingAdmin;
    return { created: false, updated: false, user: safeExisting };
  }

  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(plainPassword, salt);

  const createdAdmin = await prisma.user.create({
    data: {
      email,
      passwordHash,
      name,
      role: 'ADMIN',
      isEmailVerified: true,
    },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      status: true,
      isEmailVerified: true,
      createdAt: true,
    },
  });

  return { created: true, updated: false, user: createdAdmin };
}
