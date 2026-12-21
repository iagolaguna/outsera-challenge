import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

const SCHEMA_URL = new URL('./schema.sql', import.meta.url);

export function createDatabase(): DatabaseSync {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(SCHEMA_URL, 'utf-8'));
  return db;
}
