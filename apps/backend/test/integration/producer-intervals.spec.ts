import path from 'node:path';
import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';
import type { ProducerWinnerIntervals } from '../../domain/usecases/getProducerWinnerInterval.usecase.ts';
import { buildApp } from '../../main/app.ts';

const scenario = (name: string): string =>
  path.resolve(import.meta.dirname, '../fixtures/producer-intervals', name);

type Scenario = {
  name: string;
  file: string;
  expected: ProducerWinnerIntervals;
};

const scenarios: Scenario[] = [
  {
    name: 'splits co-producers and ignores non-winning movies',
    file: 'real-winners.csv',
    expected: {
      min: [{ producer: 'Joel Silver', interval: 1, previousWin: 1990, followingWin: 1991 }],
      max: [{ producer: 'Matthew Vaughn', interval: 13, previousWin: 2002, followingWin: 2015 }],
    },
  },
  {
    name: 'returns every producer tied on the min and on the max interval',
    file: 'tied-intervals.csv',
    expected: {
      min: [
        { producer: 'Bo Derek', interval: 1, previousWin: 1984, followingWin: 1985 },
        { producer: 'Joel Silver', interval: 1, previousWin: 1990, followingWin: 1991 },
      ],
      max: [
        { producer: 'Buzz Feitshans', interval: 13, previousWin: 1985, followingWin: 1998 },
        { producer: 'Matthew Vaughn', interval: 13, previousWin: 2002, followingWin: 2015 },
      ],
    },
  },
  {
    name: 'measures only consecutive wins of a producer with three wins',
    file: 'consecutive-wins.csv',
    expected: {
      min: [{ producer: 'Joel Silver', interval: 1, previousWin: 1990, followingWin: 1991 }],
      max: [{ producer: 'Joel Silver', interval: 14, previousWin: 1991, followingWin: 2005 }],
    },
  },
  {
    name: 'returns empty lists when no producer won more than once',
    file: 'no-repeated-winners.csv',
    expected: { min: [], max: [] },
  },
];

describe('GET /api/movies/maxMinWinIntervalForProducers', () => {
  it.each(scenarios)('$name', async ({ file, expected }) => {
    vi.stubEnv('MOVIES_CSV_PATH', scenario(file));
    const app = await buildApp();

    const response = await request(app).get('/api/movies/maxMinWinIntervalForProducers');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(expected);
  });
});
