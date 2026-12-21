import { delay, HttpResponse, http } from 'msw';
import { describe, expect, it } from 'vitest';
import { apiUrl, problemResponse } from '@/tests/support/msw/handlers';
import { server } from '@/tests/support/msw/server';
import { ApiError, describeError, isProblemDetails } from './api-error';
import { buildUrl, getJson } from './http-client';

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

describe('getJson', () => {
  const ENDPOINT = apiUrl('movies/yearsWithMultipleWinners');

  it('returns the parsed body', async () => {
    server.use(http.get(ENDPOINT, () => HttpResponse.json({ years: [] })));
    await expect(getJson('movies/yearsWithMultipleWinners')).resolves.toEqual({ years: [] });
  });

  it('can be aborted through the signal', async () => {
    server.use(http.get(ENDPOINT, () => delay('infinite')));
    const controller = new AbortController();

    const request = getJson('movies/yearsWithMultipleWinners', {}, controller.signal);
    controller.abort();

    await expect(request).rejects.toMatchObject({ name: 'AbortError' });
  });

  it('throws an ApiError carrying the problem details', async () => {
    server.use(http.get(ENDPOINT, () => problemResponse(404, 'Not Found', 'Nope')));

    const error = await getJson('movies/yearsWithMultipleWinners').catch(
      (reason: unknown) => reason,
    );
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({
      status: 404,
      message: 'Not Found',
      problem: { title: 'Not Found', status: 404, detail: 'Nope' },
    });
  });

  it('throws an ApiError when the error body is not JSON', async () => {
    server.use(
      http.get(
        ENDPOINT,
        () => new HttpResponse('oops', { status: 502, statusText: 'Bad Gateway' }),
      ),
    );

    const error = await getJson('movies/yearsWithMultipleWinners').catch(
      (reason: unknown) => reason,
    );
    expect(error).toMatchObject({ status: 502, message: 'Bad Gateway', problem: null });
  });

  it('lets network failures through as TypeError', async () => {
    server.use(http.get(ENDPOINT, () => HttpResponse.error()));

    await expect(getJson('movies/yearsWithMultipleWinners')).rejects.toBeInstanceOf(TypeError);
  });
});

describe('describeError', () => {
  it('explains network failures', () => {
    expect(describeError(new TypeError('Failed to fetch'))).toBe(
      'Could not reach the server. Check your connection.',
    );
  });

  it('hides server error details', () => {
    expect(describeError(new ApiError(500, 'Internal Server Error'))).toBe(
      'The server failed to answer. Try again in a moment.',
    );
  });

  it('shows the problem detail for client errors', () => {
    const problem = { type: 'about:blank', title: 'Bad Request', status: 400, detail: 'Bad year' };
    expect(describeError(new ApiError(400, 'Bad Request', problem))).toBe('Bad year');
    expect(describeError(new ApiError(404, 'Not Found'))).toBe('Not Found');
  });
});

it('isProblemDetails recognizes RFC 9457 bodies', () => {
  expect(isProblemDetails({ title: 'Not Found', status: 404 })).toBe(true);
  expect(isProblemDetails({ message: 'x' })).toBe(false);
  expect(isProblemDetails(null)).toBe(false);
  expect(isProblemDetails('error')).toBe(false);
});
