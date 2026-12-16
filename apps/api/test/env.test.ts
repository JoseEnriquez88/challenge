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

describe('loadEnv: AI', () => {
  it('uses the simulated provider by default', () => {
    expect(loadEnv({ DATABASE_URL }).AI_PROVIDER).toBe('mock');
  });

  it('requires the key and models of a real provider', () => {
    expect(() => loadEnv({ DATABASE_URL, AI_PROVIDER: 'openai-compatible' })).toThrow(
      /AI_API_KEY: es obligatoria/,
    );
  });
});

describe('loadEnv: authentication', () => {
  it('requires a JWT secret in production', () => {
    expect(() => loadEnv({ DATABASE_URL, NODE_ENV: 'production' })).toThrow(
      /JWT_SECRET: es obligatoria en producción/,
    );
  });

  it('rejects a short JWT secret', () => {
    expect(() => loadEnv({ DATABASE_URL, JWT_SECRET: 'corto' })).toThrow(/JWT_SECRET/);
  });

  it('gives development defaults for the secret and the demo account', () => {
    const env = loadEnv({ DATABASE_URL });

    expect(env.JWT_SECRET.length).toBeGreaterThanOrEqual(32);
    expect(env.DEMO_LOGIN_ENABLED).toBe(true);
    expect(env.DEMO_USER_EMAIL).toBeTruthy();
    expect(env.DEMO_USER_PASSWORD).toBeTruthy();
  });

  it('has no demo account in production unless it is configured', () => {
    const production = { DATABASE_URL, NODE_ENV: 'production', JWT_SECRET: 'x'.repeat(32) };

    const bare = loadEnv(production);
    expect(bare.DEMO_LOGIN_ENABLED).toBe(false);
    expect(bare.DEMO_USER_EMAIL).toBeUndefined();
    expect(bare.DEMO_USER_PASSWORD).toBeUndefined();

    const configured = loadEnv({
      ...production,
      DEMO_LOGIN_ENABLED: 'true',
      DEMO_USER_EMAIL: 'Demo@Example.com',
      DEMO_USER_PASSWORD: 'una-clave-larga',
    });
    expect(configured.DEMO_USER_EMAIL).toBe('demo@example.com');
  });
});
