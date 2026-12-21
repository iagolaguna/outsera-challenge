import type { WinnerFilter } from '@/shared/api/movies-api';
import { parseYear } from '@/shared/year';

export type MoviesFilters = {
  page: number;
  year: number | null;
  winner: WinnerFilter;
};

export type ReadableSearchParams = {
  get: (name: string) => string | null;
};

export const DEFAULT_FILTERS: MoviesFilters = { page: 0, year: null, winner: 'all' };

const WINNER_FILTERS: readonly WinnerFilter[] = ['all', 'yes', 'no'];

export function parseWinnerFilter(value: string | null): WinnerFilter {
  return WINNER_FILTERS.find((filter) => filter === value) ?? 'all';
}

function parsePage(value: string | null): number {
  const page = Number(value);
  if (!Number.isInteger(page) || page < 1) return DEFAULT_FILTERS.page;
  return page - 1;
}

function parseOptionalYear(value: string | null): number | null {
  if (value === null) return null;
  const parsed = parseYear(value);
  return parsed.ok ? parsed.value : null;
}

export function parseMoviesFilters(params: ReadableSearchParams): MoviesFilters {
  return {
    page: parsePage(params.get('page')),
    year: parseOptionalYear(params.get('year')),
    winner: parseWinnerFilter(params.get('winner')),
  };
}

export function toSearchParams(filters: MoviesFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.page !== DEFAULT_FILTERS.page) params.set('page', String(filters.page + 1));
  if (filters.year !== null) params.set('year', String(filters.year));
  if (filters.winner !== DEFAULT_FILTERS.winner) params.set('winner', filters.winner);
  return params;
}
