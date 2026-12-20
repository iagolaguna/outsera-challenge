import type { MovieRepository } from '../connection.ts';
import type { CsvParser } from '../parseCsvMovies.ts';

type MovieData = [number, string, string, string];
type MovieDto = {
  title: string;
  producers: string[];
  studios: string[];
  winner: boolean;
};

const headers = ['year', 'title', 'studios', 'producers', 'winners'];

type UseCase = {
  execute: () => Promise<void>;
};

export const loadMoviesFromCsvUseCase = (
  movieRepository: MovieRepository,
  csvParser: CsvParser,
) => {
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
