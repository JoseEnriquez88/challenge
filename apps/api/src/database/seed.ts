import { tagSlug } from '@orbita/contracts';
import { argon2id, hash } from 'argon2';
import { type Env, loadEnv } from '../config/env.js';
import { ImagesRepository } from '../modules/images/images.repository.js';
import { CATALOG_PATH, readCatalog } from '../modules/semantic-search/catalog/catalog-file.js';
import { loadCatalog } from '../modules/semantic-search/catalog/load-catalog.js';
import { SemanticSearchRepository } from '../modules/semantic-search/semantic-search.repository.js';
import type { PrismaClient } from './generated/client.js';
import { PrismaService } from './prisma.service.js';
import { DEMO_COLLECTIONS } from './seed-collections.js';

// The seed must be idempotent: use upsert, never a blind insert.
const env = loadEnv(process.env);
const prisma = new PrismaService(env);

try {
  await seedDemoUser(prisma, env);
  await seedCatalog(prisma);
} finally {
  await prisma.$disconnect();
}

async function seedDemoUser(prisma: PrismaClient, env: Env): Promise<void> {
  const { DEMO_USER_EMAIL: email, DEMO_USER_PASSWORD: password } = env;

  if (!email || !password) {
    // In production the demo account only exists if its credentials are configured.
    console.log('Seed: sin DEMO_USER_EMAIL y DEMO_USER_PASSWORD, no hay usuario demo para crear.');
    return;
  }

  const passwordHash = await hash(password, { type: argon2id });

  const user = await prisma.user.upsert({
    where: { email },
    create: { email, passwordHash, displayName: 'Cuenta demo' },
    update: { passwordHash },
  });

  await seedCollections(prisma, user.id);
  await seedTags(prisma, user.id);

  console.log(`Seed: usuario demo listo (${email}).`);
}

/** Only for a demo account without tags: whoever uses it may have changed them. */
async function seedTags(prisma: PrismaClient, userId: string): Promise<void> {
  if ((await prisma.tag.count({ where: { userId } })) > 0) return;

  for (const { images, tags } of DEMO_COLLECTIONS) {
    for (const [index, image] of images.entries()) {
      const { source, sourceId } = image;
      const row = await prisma.image.findUnique({
        where: { source_sourceId: { source, sourceId } },
        select: { id: true },
      });
      if (!row) continue;

      for (const name of tags[index] ?? []) {
        const slug = tagSlug(name);
        const tag = await prisma.tag.upsert({
          where: { userId_slug: { userId, slug } },
          create: { userId, name, slug },
          update: {},
        });
        await prisma.imageTag.upsert({
          where: { tagId_imageId: { tagId: tag.id, imageId: row.id } },
          create: { tagId: tag.id, imageId: row.id, origin: 'MANUAL' },
          update: {},
        });
      }
    }
  }
}

/** The images the semantic search can find, with their vectors already calculated. */
async function seedCatalog(prisma: PrismaService): Promise<void> {
  const entries = await readCatalog(CATALOG_PATH);
  if (entries.length === 0) {
    console.log('Seed: no hay catálogo para la búsqueda semántica.');
    return;
  }

  const written = await loadCatalog(
    entries,
    new ImagesRepository(prisma),
    new SemanticSearchRepository(prisma),
  );
  console.log(`Seed: catálogo de ${entries.length} imágenes (${written} escritas).`);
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
