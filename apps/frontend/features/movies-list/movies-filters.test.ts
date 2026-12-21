import { describe, expect, it } from 'vitest';
import {
  DEFAULT_FILTERS,
  parseMoviesFilters,
  parseWinnerFilter,
  toSearchParams,
} from './movies-filters';

describe('parseMoviesFilters', () => {
  it('uses the defaults for an empty query string', () => {
    expect(parseMoviesFilters(new URLSearchParams())).toEqual(DEFAULT_FILTERS);
  });

  it('reads a 1-based page, the year and the winner filter', () => {
    const params = new URLSearchParams('page=3&year=1990&winner=yes');
    expect(parseMoviesFilters(params)).toEqual({ page: 2, year: 1990, winner: 'yes' });
  });

  it('falls back to defaults for invalid values', () => {
    const params = new URLSearchParams('page=-1&year=abc&winner=maybe');
    expect(parseMoviesFilters(params)).toEqual(DEFAULT_FILTERS);
    expect(parseMoviesFilters(new URLSearchParams('page=1.5')).page).toBe(0);
  });
});

describe('toSearchParams', () => {
  it('omits default values', () => {
    expect(toSearchParams(DEFAULT_FILTERS).toString()).toBe('');
  });

  it('writes the page as 1-based', () => {
    const params = toSearchParams({ page: 1, year: 1986, winner: 'no' });
    expect(params.toString()).toBe('page=2&year=1986&winner=no');
  });

  it('round-trips with parseMoviesFilters', () => {
    const filters = { page: 4, year: 2001, winner: 'yes' } as const;
    expect(parseMoviesFilters(toSearchParams(filters))).toEqual(filters);
  });
});

it('parseWinnerFilter accepts only known values', () => {
  expect(parseWinnerFilter('yes')).toBe('yes');
  expect(parseWinnerFilter('no')).toBe('no');
  expect(parseWinnerFilter('all')).toBe('all');
  expect(parseWinnerFilter(null)).toBe('all');
  expect(parseWinnerFilter('true')).toBe('all');
});
