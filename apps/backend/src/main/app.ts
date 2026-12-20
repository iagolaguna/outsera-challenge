import express, { type Express } from 'express';
import cors from 'cors';
import { pino } from 'pino';
import { pinoHttp } from 'pino-http';
import {
  createDatabase,
  createMovieRepository,
  type MovieRepository,
} from '../domain/connection.ts';
import { csvParser, type CsvParser } from '../domain/parseCsvMovies.ts';

const logger = pino();

type UseCase = {
  execute: () => Promise<void>;
};

const loadMoviesFromCsvUseCase = (movieRepository: MovieRepository, csvParser: CsvParser) => {
  return {
    execute: async function () {
      const movies = await csvParser.parse();
      for await (const movie of movies) {
        movieRepository.saveOne(movie);
      }
      const findAll = movieRepository.findAll();
      const findAllProducers = movieRepository.findAllProducers();
      const findlAllStudios = movieRepository.findAllStudios();
      console.log('Movies size:', findAll.length);
      console.log('Producers size:', findAllProducers.length);
      console.log('Studios size:', findlAllStudios.length);
    },
  };
};

const initialize = async () => {
  const db = createDatabase();
  const movieRepository = createMovieRepository(db);

  const loadMoviesUseCase = loadMoviesFromCsvUseCase(movieRepository, csvParser);
  await loadMoviesUseCase.execute();
};

function compose() {
  const db = createDatabase();
  const movieRepository = createMovieRepository(db);
}

export async function buildApp(): Promise<Express> {
  const app = express();

  app.use(pinoHttp({ logger }));
  app.use(cors());
  app.use(express.json());
  await initialize();

  return app;
}
