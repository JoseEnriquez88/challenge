import { randomBytes } from 'node:crypto';

const MAX_WORDS_LENGTH = 60;

/** The title, readable in the address, and a random suffix that makes it hard to guess. */
export function exhibitionSlug(title: string, suffix = randomBytes(8).toString('hex')): string {
  const words = title
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, MAX_WORDS_LENGTH)
    .replace(/^-+|-+$/g, '');

  return `${words || 'exhibicion'}-${suffix}`;
}
