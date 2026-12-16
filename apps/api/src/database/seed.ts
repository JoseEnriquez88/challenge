import { PrismaPg } from '@prisma/adapter-pg';
import { argon2id, hash } from 'argon2';
import { loadEnv } from '../config/env.js';
import { PrismaClient } from './generated/client.js';
import { DEMO_COLLECTIONS } from './seed-collections.js';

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

    const user = await prisma.user.upsert({
      where: { email },
      create: { email, passwordHash, displayName: 'Cuenta demo' },
      update: { passwordHash },
    });

    await seedCollections(prisma, user.id);

    console.log(`Seed: usuario demo listo (${email}).`);
  } finally {
    await prisma.$disconnect();
  }
}

/** A collection that already exists is left alone: whoever uses the demo may have edited it. */
async function seedCollections(prisma: PrismaClient, userId: string): Promise<void> {
  for (const { name, description, note, images } of DEMO_COLLECTIONS) {
    const existing = await prisma.collection.findUnique({
      where: { userId_name: { userId, name } },
    });
    if (existing) continue;

    const imageIds: string[] = [];
    for (const image of images) {
      const row = await prisma.image.upsert({
        where: { source_sourceId: { source: image.source, sourceId: image.sourceId } },
        create: image,
        update: {},
        select: { id: true },
      });
      imageIds.push(row.id);
    }

    await prisma.collection.create({
      data: {
        userId,
        name,
        description,
        items: {
          create: imageIds.map((imageId, position) => ({
            imageId,
            position,
            note: position === 0 ? note : '',
          })),
        },
      },
    });
  }
}
