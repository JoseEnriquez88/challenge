import { PrismaPg } from '@prisma/adapter-pg';
import { argon2id, hash } from 'argon2';
import { loadEnv } from '../config/env.js';
import { PrismaClient } from './generated/client.js';

// The seed must be idempotent: use upsert, never a blind insert.
const env = loadEnv(process.env);
const { DEMO_USER_EMAIL: email, DEMO_USER_PASSWORD: password } = env;

if (!email || !password) {
  // In production the demo account only exists if its credentials are configured.
  console.log('Seed: sin DEMO_USER_EMAIL y DEMO_USER_PASSWORD, no hay usuario demo para crear.');
} else {
  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: env.DATABASE_URL }),
  });

  try {
    const passwordHash = await hash(password, { type: argon2id });

    await prisma.user.upsert({
      where: { email },
      create: { email, passwordHash, displayName: 'Cuenta demo' },
      update: { passwordHash },
    });

    console.log(`Seed: usuario demo listo (${email}).`);
  } finally {
    await prisma.$disconnect();
  }
}
