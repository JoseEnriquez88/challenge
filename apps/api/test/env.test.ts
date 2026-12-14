import { describe, expect, it } from 'vitest';
import { loadEnv } from '../src/config/env.js';

const DATABASE_URL = 'postgresql://user:password@localhost:5432/db';

describe('loadEnv', () => {
  it('fails naming the missing variable', () => {
    expect(() => loadEnv({})).toThrow(/DATABASE_URL: es obligatoria/);
  });

  it('applies defaults to optional variables', () => {
    const env = loadEnv({ DATABASE_URL });

    expect(env.PORT).toBe(3000);
    expect(env.RATE_LIMIT_PER_MINUTE).toBe(100);
  });
});
