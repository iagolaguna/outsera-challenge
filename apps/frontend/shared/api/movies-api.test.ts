import { describe, expect, it } from 'vitest';
import {
  PRODUCER_INTERVALS,
  STUDIOS,
  YEARS_WITH_MULTIPLE_WINNERS,
} from '@/tests/support/fixtures/movies';
import { recordRequests } from '@/tests/support/msw/server';
import {
  fetchMovies,
  fetchProducerIntervals,
  fetchStudiosWithWinCount,
  fetchWinnersByYear,
  fetchYearsWithMultipleWinners,
  toMoviesParams,
} from './movies-api';

describe('toMoviesParams', () => {
  it('maps the winner filter to the API boolean', () => {
    const base = { page: 0, size: 15, year: null };
    expect(toMoviesParams({ ...base, winner: 'yes' }).winner).toBe(true);
    expect(toMoviesParams({ ...base, winner: 'no' }).winner).toBe(false);
    expect(toMoviesParams({ ...base, winner: 'all' }).winner).toBeNull();
  });

  it('passes page, size and year through', () => {
    expect(toMoviesParams({ page: 2, size: 15, year: 1990, winner: 'all' })).toEqual({
      page: 2,
      size: 15,
      year: 1990,
      winner: null,
    });
  });
});

describe('endpoints', () => {
  function lastRequest(requests: URL[]): URL {
    const url = requests.at(-1);
    if (url === undefined) throw new Error('No request reached the API');
    return url;
  }

  it('lists movies with page, size and filters', async () => {
    const requests = recordRequests();
    await fetchMovies({ page: 1, size: 15, year: 1990, winner: 'yes' });

    expect(lastRequest(requests).pathname).toBe('/api/movies');
    expect(lastRequest(requests).search).toBe('?page=1&size=15&year=1990&winner=true');
  });

  it('leaves out the filters that are not set', async () => {
    const requests = recordRequests();
    const page = await fetchMovies({ page: 0, size: 15, year: null, winner: 'all' });

    expect(lastRequest(requests).search).toBe('?page=0&size=15');
    expect(page.content).toHaveLength(15);
  });

  it.each([
    ['yearsWithMultipleWinners', fetchYearsWithMultipleWinners, YEARS_WITH_MULTIPLE_WINNERS],
    ['studiosWithWinCount', fetchStudiosWithWinCount, STUDIOS],
    ['maxMinWinIntervalForProducers', fetchProducerIntervals, PRODUCER_INTERVALS],
  ] as const)('reads /movies/%s', async (path, request, expected) => {
    const requests = recordRequests();

    await expect(request()).resolves.toEqual(expected);
    expect(lastRequest(requests).pathname).toBe(`/api/movies/${path}`);
  });

  it('asks for the winners of a year', async () => {
    const requests = recordRequests();

    await expect(fetchWinnersByYear(1986)).resolves.toHaveLength(2);
    expect(lastRequest(requests).pathname).toBe('/api/movies/winnersByYear');
    expect(lastRequest(requests).searchParams.get('year')).toBe('1986');
  });
});
