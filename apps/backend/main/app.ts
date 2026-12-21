import cors from 'cors';
import express, { type Express } from 'express';
import { pino } from 'pino';
import { pinoHttp } from 'pino-http';
import { ingestMoviesDataUseCase } from '../domain/usecases/ingestMoviesData.usecase.ts';
import { csvMovieSource } from '../infrastructure/csv/csvMovie.source.ts';
import { createDatabase } from '../infrastructure/database/connection.ts';
import { movieRoutes } from '../interfaces/http/routes/movie.routes.ts';
import { loadEnv } from './env.ts';
import { createMovieRepository } from '../infrastructure/database/movie.repository.ts';
import { getProducerWinnerIntervalUseCase } from '../domain/usecases/getProducerWinnerInterval.usecase.ts';

const logger = pino();

export async function buildApp(): Promise<Express> {
  const env = loadEnv();
  const db = createDatabase();
  const movieRepository = createMovieRepository(db);

  const counts = await ingestMoviesDataUseCase(
    movieRepository,
    csvMovieSource(env.MOVIES_CSV_PATH),
  ).execute();
  logger.info(counts, 'movies.imported');

  const app = express();

  app.use(pinoHttp({ logger }));
  app.use(cors());
  app.use(express.json());
  app.use(
    '/api/movies',
    movieRoutes({ getProducerWinnerInterval: getProducerWinnerIntervalUseCase(movieRepository) }),
  );

  return app;
}
