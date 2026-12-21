import { describe, expect, it } from 'vitest';
import { ApiError } from './api-error';
import { MAX_RETRIES, makeQueryClient, retryDelay, shouldRetry } from './query-client';
import { movieKeys } from './query-keys';

describe('shouldRetry', () => {
  it('never retries client errors', () => {
    expect(shouldRetry(0, new ApiError(400, 'Bad Request'))).toBe(false);
    expect(shouldRetry(0, new ApiError(404, 'Not Found'))).toBe(false);
  });

  it(`retries server and network errors up to ${MAX_RETRIES} times`, () => {
    expect(shouldRetry(0, new ApiError(500, 'Server Error'))).toBe(true);
    expect(shouldRetry(1, new TypeError('Failed to fetch'))).toBe(true);
    expect(shouldRetry(MAX_RETRIES, new ApiError(503, 'Unavailable'))).toBe(false);
  });
});

it('retryDelay backs off exponentially up to 4 seconds', () => {
  expect([0, 1, 2, 3, 10].map(retryDelay)).toEqual([500, 1000, 2000, 4000, 4000]);
});

it('the query client caches for five minutes and uses the retry policy', () => {
  const defaults = makeQueryClient().getDefaultOptions().queries;
  expect(defaults?.staleTime).toBe(5 * 60 * 1000);
  expect(defaults?.retry).toBe(shouldRetry);
});

describe('movieKeys', () => {
  it('nests every key under movies', () => {
    const keys = [
      movieKeys.list({ page: 0, size: 15, year: null, winner: 'all' }),
      movieKeys.yearsWithMultipleWinners(),
      movieKeys.studiosWithWinCount(),
      movieKeys.producerIntervals(),
      movieKeys.winnersByYear(1986),
    ];
    for (const key of keys) expect(key[0]).toBe('movies');
  });

  it('puts the filters in the list key', () => {
    expect(movieKeys.list({ page: 2, size: 15, year: 1990, winner: 'yes' })).toEqual([
      'movies',
      'list',
      { page: 2, size: 15, year: 1990, winner: 'yes' },
    ]);
    expect(movieKeys.winnersByYear(1986)).toEqual(['movies', 'winnersByYear', 1986]);
  });
});
