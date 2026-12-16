import express, { type Express } from 'express';
import cors from 'cors';
import { pino } from 'pino';
import { pinoHttp } from 'pino-http';

const logger = pino();

export async function buildApp(): Promise<Express> {
  const app = express();

  app.use(pinoHttp({ logger }));
  app.use(cors());
  app.use(express.json());

  return app;
}
