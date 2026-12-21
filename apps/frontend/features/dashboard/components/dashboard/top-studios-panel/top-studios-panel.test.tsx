import { screen, within } from '@testing-library/react';
import { HttpResponse, http } from 'msw';
import { describe, expect, it } from 'vitest';
import { endpoints } from '@/tests/support/msw/handlers';
import { server } from '@/tests/support/msw/server';
import { renderWithClient } from '@/tests/support/render';
import { TopStudiosPanel } from './top-studios-panel';

describe('TopStudiosPanel', () => {
  it('shows only the three studios with most wins, in order', async () => {
    renderWithClient(<TopStudiosPanel />);

    const table = await screen.findByRole('table', { name: 'Top 3 studios with winners' });
    const rows = within(table).getAllByRole('row').slice(1);
    expect(
      rows.map((row) =>
        within(row)
          .getAllByRole('cell')
          .map((cell) => cell.textContent),
      ),
    ).toEqual([
      ['Columbia Pictures', '7'],
      ['Paramount Pictures', '6'],
      ['Warner Bros.', '5'],
    ]);
  });

  it('shows every studio when there are fewer than three', async () => {
    server.use(
      http.get(endpoints.studiosWithWinCount, () =>
        HttpResponse.json({
          studios: [
            { name: 'Studio A', winCount: 1 },
            { name: 'Studio B', winCount: 2 },
          ],
        }),
      ),
    );
    renderWithClient(<TopStudiosPanel />);

    const table = await screen.findByRole('table', { name: 'Top 3 studios with winners' });
    const names = within(table)
      .getAllByRole('row')
      .slice(1)
      .map((row) => within(row).getAllByRole('cell')[0]?.textContent);
    expect(names).toEqual(['Studio B', 'Studio A']);
  });

  it('says when no studio has won', async () => {
    server.use(http.get(endpoints.studiosWithWinCount, () => HttpResponse.json({ studios: [] })));
    renderWithClient(<TopStudiosPanel />);

    expect(await screen.findByText('No studio has won yet.')).toBeVisible();
  });

  it('explains a network failure', async () => {
    server.use(http.get(endpoints.studiosWithWinCount, () => HttpResponse.error()));
    renderWithClient(<TopStudiosPanel />);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Could not reach the server. Check your connection.',
    );
  });
});
