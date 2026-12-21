import express from 'express';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { errorHandler } from '../../interfaces/http/middlewares/error-handler.ts';
import { notFound } from '../../interfaces/http/middlewares/not-found.ts';
import { requestLogger } from '../../interfaces/http/middlewares/request-logger.ts';
import { captureLogger } from '../helpers/capture-logger.ts';

const buildErrorApp = () => {
  const { logger, entries } = captureLogger();

  const app = express();
  app.use(requestLogger(logger));
  app.get('/boom', () => {
    throw new Error('database exploded');
  });
  app.use(notFound);
  app.use(errorHandler);

  return { app, entries };
};

describe('http errors', () => {
  it('responds 404 as json and logs a warning', async () => {
    const { app, entries } = buildErrorApp();

    const response = await request(app).get('/unknown-route');

    expect(response.status).toBe(404);
    expect(response.headers['content-type']).toContain('application/json');
    expect(response.body).toEqual({ status: 404, message: 'Route GET /unknown-route not found' });
    expect(entries).toHaveLength(1);
    expect(entries[0]?.level).toBe('WARN');
  });

  it('responds 500 without leaking the error and logs it with the stack', async () => {
    const { app, entries } = buildErrorApp();

    const response = await request(app).get('/boom');

    expect(response.status).toBe(500);
    expect(response.headers['content-type']).toContain('application/json');
    expect(response.body).toEqual({ status: 500, message: 'Unexpected error' });
    expect(entries).toHaveLength(1);
    expect(entries[0]?.level).toBe('ERROR');
    expect(entries[0]?.err?.message).toBe('database exploded');
  });
});
