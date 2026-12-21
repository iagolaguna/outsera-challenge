import { screen, within } from '@testing-library/react';
import { HttpResponse, http } from 'msw';
import { describe, expect, it } from 'vitest';
import { PRODUCER_INTERVALS } from '@/tests/support/fixtures/movies';
import { endpoints, problemResponse } from '@/tests/support/msw/handlers';
import { server } from '@/tests/support/msw/server';
import { renderWithClient } from '@/tests/support/render';
import { ProducerIntervalsPanel } from './producer-intervals-panel';

function cellsOf(tableName: string): string[] {
  const table = screen.getByRole('table', { name: tableName });
  return within(table)
    .getAllByRole('cell')
    .map((cell) => cell.textContent ?? '');
}

describe('ProducerIntervalsPanel', () => {
  it('shows the maximum and minimum tables', async () => {
    renderWithClient(<ProducerIntervalsPanel />);

    expect(await screen.findByRole('heading', { name: 'Maximum' })).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Minimum' })).toBeVisible();
    expect(cellsOf('Maximum interval between wins')).toEqual([
      'Matthew Vaughn',
      '13',
      '2002',
      '2015',
    ]);
    expect(cellsOf('Minimum interval between wins')).toEqual(['Joel Silver', '1', '1990', '1991']);
  });

  it('lists every tie', async () => {
    server.use(
      http.get(endpoints.producerIntervals, () =>
        HttpResponse.json({
          ...PRODUCER_INTERVALS,
          min: [
            { producer: 'Joel Silver', interval: 1, previousWin: 1990, followingWin: 1991 },
            { producer: 'Bo Derek', interval: 1, previousWin: 1984, followingWin: 1985 },
          ],
        }),
      ),
    );
    renderWithClient(<ProducerIntervalsPanel />);

    const table = await screen.findByRole('table', { name: 'Minimum interval between wins' });
    expect(within(table).getAllByRole('row')).toHaveLength(3);
  });

  it('says when no producer has an interval', async () => {
    server.use(
      http.get(endpoints.producerIntervals, () => HttpResponse.json({ min: [], max: [] })),
    );
    renderWithClient(<ProducerIntervalsPanel />);

    expect(await screen.findAllByText('No producer won more than once.')).toHaveLength(2);
  });

  it('shows the problem detail for client errors', async () => {
    server.use(
      http.get(endpoints.producerIntervals, () =>
        problemResponse(404, 'Not Found', 'Route not found'),
      ),
    );
    renderWithClient(<ProducerIntervalsPanel />);

    expect(await screen.findByRole('alert')).toHaveTextContent('Route not found');
  });
});
