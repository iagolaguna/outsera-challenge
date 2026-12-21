import { HttpResponse, http } from 'msw';
import type { ProblemDetails } from '@/shared/api/api-types';
import { API_BASE_URL } from '@/shared/api/http-client';
import {
  PRODUCER_INTERVALS,
  STUDIOS,
  searchMovies,
  winnersOf,
  YEARS_WITH_MULTIPLE_WINNERS,
} from '../fixtures/movies';

export const apiUrl = (path: string): string => `${API_BASE_URL}/${path}`;

export const endpoints = {
  movies: apiUrl('movies'),
  yearsWithMultipleWinners: apiUrl('movies/yearsWithMultipleWinners'),
  studiosWithWinCount: apiUrl('movies/studiosWithWinCount'),
  producerIntervals: apiUrl('movies/maxMinWinIntervalForProducers'),
  winnersByYear: apiUrl('movies/winnersByYear'),
} as const;

function optionalNumber(value: string | null): number | null {
  return value === null ? null : Number(value);
}

function optionalBoolean(value: string | null): boolean | null {
  return value === null ? null : value === 'true';
}

export const handlers = [
  http.get(endpoints.movies, ({ request }) => {
    const params = new URL(request.url).searchParams;
    return HttpResponse.json(
      searchMovies({
        page: Number(params.get('page') ?? 0),
        size: Number(params.get('size') ?? 15),
        year: optionalNumber(params.get('year')),
        winner: optionalBoolean(params.get('winner')),
      }),
    );
  }),
  http.get(endpoints.yearsWithMultipleWinners, () =>
    HttpResponse.json(YEARS_WITH_MULTIPLE_WINNERS),
  ),
  http.get(endpoints.studiosWithWinCount, () => HttpResponse.json(STUDIOS)),
  http.get(endpoints.producerIntervals, () => HttpResponse.json(PRODUCER_INTERVALS)),
  http.get(endpoints.winnersByYear, ({ request }) => {
    const year = Number(new URL(request.url).searchParams.get('year'));
    return HttpResponse.json(winnersOf(year));
  }),
];

export function problemResponse(
  status: number,
  title: string,
  detail?: string,
): HttpResponse<ProblemDetails> {
  const problem: ProblemDetails = {
    type: 'about:blank',
    title,
    status,
    ...(detail === undefined ? {} : { detail }),
  };
  return HttpResponse.json(problem, {
    status,
    headers: { 'content-type': 'application/problem+json' },
  });
}

export const serverError = (): HttpResponse<ProblemDetails> =>
  problemResponse(500, 'Internal Server Error', 'Unexpected error');
