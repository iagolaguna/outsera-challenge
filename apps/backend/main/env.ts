import { existsSync } from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { DEFAULT_CSV_PATH } from '../infrastructure/csv/csvParser.ts';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().positive().default(3333),
  MOVIES_CSV_PATH: z
    .string()
    .transform((value) => path.resolve(value))
    .refine(existsSync, { message: 'CSV file not found' })
    .prefault(DEFAULT_CSV_PATH),
});

export type Env = z.infer<typeof envSchema>;

export function loadEnv(source: NodeJS.ProcessEnv = process.env): Env {
  const parsed = envSchema.safeParse(source);
  if (!parsed.success) {
    throw new Error(`Invalid environment variables:\n${z.prettifyError(parsed.error)}`);
  }
  return Object.freeze(parsed.data);
}
