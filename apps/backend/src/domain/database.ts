import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

const getSchema = (): string => {
  const url = new URL('../../schema.sql', import.meta.url);
  console.log('url', url);
  const schema = readFileSync(url, 'utf-8');
  return schema;
};

export function createDatabase(): DatabaseSync {
  const db = new DatabaseSync(':memory:');
  const schema = getSchema();
  db.exec(schema);
  return db;
}
