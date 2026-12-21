import type {
  Movie,
  Page,
  ProducerIntervalsResponse,
  StudiosWithWinCountResponse,
  WinnersByYearResponse,
  YearsWithMultipleWinnersResponse,
} from './api-types';
import { client, type QueryParams } from './http-client';

export type WinnerFilter = 'all' | 'yes' | 'no';

export type MoviesQuery = {
  page: number;
  size: number;
  year: number | null;
  winner: WinnerFilter;
};

const WINNER_PARAM: Record<WinnerFilter, boolean | null> = {
  all: null,
  yes: true,
  no: false,
};

export function toMoviesParams(query: MoviesQuery): QueryParams {
  return {
    page: query.page,
    size: query.size,
    year: query.year,
    winner: WINNER_PARAM[query.winner],
  };
}

export function fetchMovies(query: MoviesQuery, signal?: AbortSignal): Promise<Page<Movie>> {
  return client.get('movies', toMoviesParams(query), signal);
}

export function fetchYearsWithMultipleWinners(
  signal?: AbortSignal,
): Promise<YearsWithMultipleWinnersResponse> {
  return client.get('movies/yearsWithMultipleWinners', {}, signal);
}

export function fetchStudiosWithWinCount(
  signal?: AbortSignal,
): Promise<StudiosWithWinCountResponse> {
  return client.get('movies/studiosWithWinCount', {}, signal);
}

export function fetchProducerIntervals(signal?: AbortSignal): Promise<ProducerIntervalsResponse> {
  return client.get('movies/maxMinWinIntervalForProducers', {}, signal);
}

export function fetchWinnersByYear(
  year: number,
  signal?: AbortSignal,
): Promise<WinnersByYearResponse> {
  return client.get('movies/winnersByYear', { year }, signal);
}
