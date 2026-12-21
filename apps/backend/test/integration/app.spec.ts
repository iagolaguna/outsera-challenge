import path from 'node:path';
import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';
import { buildApp } from '../../src/main/app.ts';

const OFFICIAL_CSV = path.resolve(import.meta.dirname, '../../data/movielist.csv');
const fixture = (name: string): string => path.resolve(import.meta.dirname, '../fixtures', name);

describe('app', () => {
  it('responds 404 for an unknown route', async () => {
    vi.stubEnv('MOVIES_CSV_PATH', OFFICIAL_CSV);
    const app = await buildApp();

    const response = await request(app).get('/unkown-route');

    expect(response.status).toBe(404);
  });

  it('returns the producers with the min and max interval between wins', async () => {
    vi.stubEnv('MOVIES_CSV_PATH', OFFICIAL_CSV);
    const app = await buildApp();

    const response = await request(app).get('/api/movies/maxMinWinIntervalForProducers');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      min: [{ producer: 'Joel Silver', interval: 1, previousWin: 1990, followingWin: 1991 }],
      max: [{ producer: 'Matthew Vaughn', interval: 13, previousWin: 2002, followingWin: 2015 }],
    });
  });

  it('reads the movies from the CSV set in MOVIES_CSV_PATH', async () => {
    vi.stubEnv('MOVIES_CSV_PATH', fixture('custom-path.csv'));
    const app = await buildApp();

    const response = await request(app).get('/api/movies/maxMinWinIntervalForProducers');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      min: [{ producer: 'Alice', interval: 3, previousWin: 2000, followingWin: 2003 }],
      max: [{ producer: 'Bob', interval: 10, previousWin: 2000, followingWin: 2010 }],
    });
  });

  it('fails to start when MOVIES_CSV_PATH points to a missing file', async () => {
    vi.stubEnv('MOVIES_CSV_PATH', fixture('does-not-exist.csv'));

    await expect(buildApp()).rejects.toThrow('CSV file not found');
  });
});
