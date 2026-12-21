import type { MovieCounts, MovieRepository, MovieSource } from '../movie.ts';

export type IngestMoviesDataUseCase = {
  execute: () => Promise<MovieCounts>;
};

export const ingestMoviesDataUseCase = (
  movieRepository: MovieRepository,
  movieSource: MovieSource,
): IngestMoviesDataUseCase => ({
  execute: async () => {
    movieRepository.saveMany(await movieSource.readAll());
    return movieRepository.count();
  },
});
