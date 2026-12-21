import type {
  Movie,
  Page,
  ProducerIntervalsResponse,
  StudiosWithWinCountResponse,
  YearsWithMultipleWinnersResponse,
} from '@/shared/api/api-types';

const FIRST_YEAR = 1980;
const MOVIES_PER_YEAR = 2;
const YEARS = 20;
const YEARS_WITH_TWO_WINNERS = new Set([1986, 1990]);

function buildMovie(index: number): Movie {
  const year = FIRST_YEAR + Math.floor(index / MOVIES_PER_YEAR);
  const isFirstOfYear = index % MOVIES_PER_YEAR === 0;
  return {
    id: index + 1,
    year,
    title: `Movie ${index + 1}`,
    studios: ['Studio A'],
    producers: ['Producer A'],
    winner: isFirstOfYear || YEARS_WITH_TWO_WINNERS.has(year),
  };
}

export const MOVIES: readonly Movie[] = Array.from(
  { length: YEARS * MOVIES_PER_YEAR },
  (_, index) => buildMovie(index),
);

export const YEARS_WITH_MULTIPLE_WINNERS: YearsWithMultipleWinnersResponse = {
  years: [
    { year: 1986, winnerCount: 2 },
    { year: 1990, winnerCount: 2 },
    { year: 2015, winnerCount: 2 },
  ],
};

export const STUDIOS: StudiosWithWinCountResponse = {
  studios: [
    { name: 'Warner Bros.', winCount: 5 },
    { name: 'Columbia Pictures', winCount: 7 },
    { name: 'MGM', winCount: 3 },
    { name: 'Paramount Pictures', winCount: 6 },
    { name: '20th Century Fox', winCount: 4 },
  ],
};

export const PRODUCER_INTERVALS: ProducerIntervalsResponse = {
  min: [{ producer: 'Joel Silver', interval: 1, previousWin: 1990, followingWin: 1991 }],
  max: [{ producer: 'Matthew Vaughn', interval: 13, previousWin: 2002, followingWin: 2015 }],
};

export type MovieSearch = {
  page: number;
  size: number;
  year: number | null;
  winner: boolean | null;
};

export function paginate(movies: readonly Movie[], page: number, size: number): Page<Movie> {
  const totalPages = Math.ceil(movies.length / size);
  const content = movies.slice(page * size, page * size + size);
  return {
    content,
    totalElements: movies.length,
    totalPages,
    number: page,
    size,
    numberOfElements: content.length,
    first: page === 0,
    last: page >= totalPages - 1,
  };
}

export function searchMovies(search: MovieSearch): Page<Movie> {
  const filtered = MOVIES.filter(
    (movie) =>
      (search.year === null || movie.year === search.year) &&
      (search.winner === null || movie.winner === search.winner),
  );
  return paginate(filtered, search.page, search.size);
}

export function winnersOf(year: number): Movie[] {
  return MOVIES.filter((movie) => movie.winner && movie.year === year);
}
