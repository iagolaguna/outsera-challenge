import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { buildApp } from '../../src/main/app.ts';

describe('app', () => {
  it('responds 404 for an unknown route', async () => {
    const app = await buildApp();

    const response = await request(app).get('/unkown-route');

    expect(response.status).toBe(404);
  });
});
