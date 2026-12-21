import type { MoviesQuery } from './movies-api';

export const movieKeys = {
  all: ['movies'] as const,
  list: (query: MoviesQuery) => [...movieKeys.all, 'list', query] as const,
  yearsWithMultipleWinners: () => [...movieKeys.all, 'yearsWithMultipleWinners'] as const,
  studiosWithWinCount: () => [...movieKeys.all, 'studiosWithWinCount'] as const,
  producerIntervals: () => [...movieKeys.all, 'maxMinWinIntervalForProducers'] as const,
  winnersByYear: (year: number | null) => [...movieKeys.all, 'winnersByYear', year] as const,
};
