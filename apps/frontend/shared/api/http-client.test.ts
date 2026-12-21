import { delay, HttpResponse, http } from 'msw';
import { describe, expect, it } from 'vitest';
import { apiUrl, errorResponse } from '@/tests/support/msw/handlers';
import { server } from '@/tests/support/msw/server';
import { ApiError, describeError } from './api-error';
import { buildUrl, client } from './http-client';

describe('buildUrl', () => {
  it('points to the public API', () => {
    expect(buildUrl('movies/studiosWithWinCount')).toBe(
      'https://challenge.outsera.tech/api/movies/studiosWithWinCount',
    );
  });

  it('adds query params and skips empty ones', () => {
    const url = buildUrl('movies', {
      page: 0,
      size: 15,
      winner: false,
      year: null,
      title: undefined,
      studio: '',
    });
    expect(url).toBe('https://challenge.outsera.tech/api/movies?page=0&size=15&winner=false');
  });
});

describe('client.get', () => {
  const ENDPOINT = apiUrl('movies/yearsWithMultipleWinners');

  it('returns the parsed body', async () => {
    server.use(http.get(ENDPOINT, () => HttpResponse.json({ years: [] })));
    await expect(client.get('movies/yearsWithMultipleWinners')).resolves.toEqual({ years: [] });
  });

  it('can be aborted through the signal', async () => {
    server.use(http.get(ENDPOINT, () => delay('infinite')));
    const controller = new AbortController();

    const request = client.get('movies/yearsWithMultipleWinners', {}, controller.signal);
    controller.abort();

    await expect(request).rejects.toMatchObject({ name: 'AbortError' });
  });

  it('throws an ApiError with the response status', async () => {
    server.use(http.get(ENDPOINT, () => errorResponse(400)));

    const error = await client
      .get('movies/yearsWithMultipleWinners')
      .catch((reason: unknown) => reason);
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status: 400 });
  });

  it('lets network failures through as TypeError', async () => {
    server.use(http.get(ENDPOINT, () => HttpResponse.error()));

    await expect(client.get('movies/yearsWithMultipleWinners')).rejects.toBeInstanceOf(TypeError);
  });
});

describe('describeError', () => {
  it('explains network failures', () => {
    expect(describeError(new TypeError('Failed to fetch'))).toBe(
      'Could not reach the server. Check your connection.',
    );
  });

  it('hides server error details', () => {
    expect(describeError(new ApiError(500))).toBe(
      'The server failed to answer. Try again in a moment.',
    );
  });

  it('shows a generic message for client errors', () => {
    expect(describeError(new ApiError(400))).toBe('The request could not be completed.');
  });
});
