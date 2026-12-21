import cors from 'cors';
import express, { type Express } from 'express';
import { createLogger } from '../infrastructure/logging/logger.ts';
import { errorHandler } from '../interfaces/http/middlewares/error-handler.ts';
import { notFound } from '../interfaces/http/middlewares/not-found.ts';
import { requestLogger } from '../interfaces/http/middlewares/request-logger.ts';
import { initialize } from './initialize.ts';
import { routes } from './routes.ts';

const logger = createLogger();

export async function buildApp(): Promise<Express> {
  const dependencies = await initialize(logger);

  const app = express();

  app.use(requestLogger(logger));
  app.use(cors());
  app.use(express.json());
  app.use(routes(dependencies));
  app.use(notFound);
  app.use(errorHandler);

  return app;
}
