import { screen, within } from '@testing-library/react';
import { HttpResponse, http } from 'msw';
import { describe, expect, it } from 'vitest';
import { endpoints, serverError } from '@/tests/support/msw/handlers';
import { server } from '@/tests/support/msw/server';
import { renderWithClient } from '@/tests/support/render';
import { YearsWithMultipleWinnersPanel } from './years-with-multiple-winners-panel';

describe('YearsWithMultipleWinnersPanel', () => {
  it('shows loading, then every year with its win count', async () => {
    renderWithClient(<YearsWithMultipleWinnersPanel />);

    expect(screen.getByRole('heading', { name: 'List years with multiple winners' })).toBeVisible();
    expect(screen.getByRole('status')).toHaveTextContent('Loading…');

    const table = await screen.findByRole('table', { name: 'Years with multiple winners' });
    const rows = within(table).getAllByRole('row').slice(1);
    expect(rows.map((row) => row.textContent)).toEqual(['19862', '19902', '20152']);
  });

  it('says when no year had more than one winner', async () => {
    server.use(
      http.get(endpoints.yearsWithMultipleWinners, () => HttpResponse.json({ years: [] })),
    );
    renderWithClient(<YearsWithMultipleWinnersPanel />);

    expect(await screen.findByText('No year had more than one winner.')).toBeVisible();
  });

  it('shows an error when the request fails', async () => {
    server.use(http.get(endpoints.yearsWithMultipleWinners, serverError));
    renderWithClient(<YearsWithMultipleWinnersPanel />);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'The server failed to answer. Try again in a moment.',
    );
  });
});
