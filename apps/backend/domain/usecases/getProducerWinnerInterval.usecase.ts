import type { MovieRepository, ProducerInterval, ProducerIntervalKind } from '../movie.ts';

export type ProducerWinnerIntervals = {
  min: ProducerInterval[];
  max: ProducerInterval[];
};

export type GetProducerWinnerIntervalUseCase = {
  execute: () => ProducerWinnerIntervals;
};

export const getProducerWinnerIntervalUseCase = (
  movieRepository: MovieRepository,
): GetProducerWinnerIntervalUseCase => ({
  execute: () => {
    const rows = movieRepository.findProducersIntervalWins();
    const intervalsOf = (kind: ProducerIntervalKind): ProducerInterval[] =>
      rows.filter((row) => row.kind === kind).map(({ kind: _kind, ...interval }) => interval);

    return { min: intervalsOf('min'), max: intervalsOf('max') };
  },
});
