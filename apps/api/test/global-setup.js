import { execFileSync } from 'node:child_process';
import { rm } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { startLocalDb } from '../../../scripts/local-db.mjs';

const root = path.resolve(import.meta.dirname, '../../..');

/**
 * Тесты работают с настоящей PostgreSQL в отдельной папке.
 * В CI база уже запущена, её адрес приходит в TEST_DATABASE_URL.
 */
export default async function globalSetup() {
  if (!process.env.TEST_DATABASE_URL) {
    const directory = path.join(root, '.data', 'test-db');
    await rm(directory, { recursive: true, force: true });
    globalThis.testDatabase = await startLocalDb({ directory, port: 5434, database: 'rcoi_test' });
    process.env.TEST_DATABASE_URL = globalThis.testDatabase.url;
  }

  const prisma = path.join(
    path.dirname(createRequire(import.meta.url).resolve('prisma/package.json')),
    'build/index.js',
  );
  try {
    execFileSync(process.execPath, [prisma, 'migrate', 'deploy'], {
      cwd: path.resolve(import.meta.dirname, '..'),
      env: { ...process.env, DATABASE_URL: process.env.TEST_DATABASE_URL },
      stdio: 'pipe',
    });
  } catch (error) {
    await globalThis.testDatabase?.stop();
    throw error;
  }
}
