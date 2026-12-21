import type { Logger } from 'pino';
import {
  type GetProducerWinnerIntervalUseCase,
  getProducerWinnerIntervalUseCase,
} from '../domain/usecases/getProducerWinnerInterval.usecase.ts';
import { ingestMoviesDataUseCase } from '../domain/usecases/ingestMoviesData.usecase.ts';
import { csvMovieSource } from '../infrastructure/csv/csvMovie.source.ts';
import { createDatabase } from '../infrastructure/database/connection.ts';
import { createMovieRepository } from '../infrastructure/database/movie.repository.ts';
import { loadEnv } from './env.ts';

export type Dependencies = {
  getProducerWinnerInterval: GetProducerWinnerIntervalUseCase;
};

export async function initialize(logger: Logger): Promise<Dependencies> {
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

  return {
    getProducerWinnerInterval: getProducerWinnerIntervalUseCase(movieRepository),
  };
}
