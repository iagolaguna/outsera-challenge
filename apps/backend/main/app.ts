import cors from 'cors';
import express, { type Express } from 'express';
import { ingestMoviesDataUseCase } from '../domain/usecases/ingestMoviesData.usecase.ts';
import { csvMovieSource } from '../infrastructure/csv/csvMovie.source.ts';
import { createDatabase } from '../infrastructure/database/connection.ts';
import { createLogger } from '../infrastructure/logging/logger.ts';
import { errorHandler } from '../interfaces/http/middlewares/error-handler.ts';
import { notFound } from '../interfaces/http/middlewares/not-found.ts';
import { requestLogger } from '../interfaces/http/middlewares/request-logger.ts';
import { movieRoutes } from '../interfaces/http/routes/movie.routes.ts';
import { loadEnv } from './env.ts';
import { createMovieRepository } from '../infrastructure/database/movie.repository.ts';
import { getProducerWinnerIntervalUseCase } from '../domain/usecases/getProducerWinnerInterval.usecase.ts';

const logger = createLogger();

export async function buildApp(): Promise<Express> {
  const env = loadEnv();
  const db = createDatabase();
  const movieRepository = createMovieRepository(db);

  const counts = await ingestMoviesDataUseCase(
    movieRepository,
    csvMovieSource({
      filePath: env.MOVIES_CSV_PATH,
      logger: logger.child({ module: 'csv' }),
    }),
  ).execute();
  logger.info(counts, 'movies.imported');

  const app = express();

  app.use(requestLogger(logger));
  app.use(cors());
  app.use(express.json());
  app.use(
    '/api/movies',
    movieRoutes({ getProducerWinnerInterval: getProducerWinnerIntervalUseCase(movieRepository) }),
  );
  app.use(notFound);
  app.use(errorHandler);

  return app;
}
