import { screen, within } from '@testing-library/react';
import { http } from 'msw';
import { describe, expect, it } from 'vitest';
import { endpoints, serverError } from '@/tests/support/msw/handlers';
import { recordRequests, requestsTo, server } from '@/tests/support/msw/server';
import { renderWithClient } from '@/tests/support/render';
import { WinnersByYearPanel } from './winners-by-year-panel';

function renderPanel() {
  const requests = recordRequests();
  const result = renderWithClient(<WinnersByYearPanel />);
  return {
    ...result,
    winnersRequests: () => requestsTo(requests, endpoints.winnersByYear),
    input: screen.getByRole('textbox', { name: 'Search by year' }),
    searchButton: screen.getByRole('button', { name: 'Search' }),
  };
}

describe('WinnersByYearPanel', () => {
  it('waits for a search before calling the API', () => {
    const { winnersRequests } = renderPanel();

    expect(screen.getByRole('status')).toHaveTextContent('Search a year to see its winners.');
    expect(winnersRequests()).toHaveLength(0);
  });

  it('lists the winners of the searched year', async () => {
    const { user, input, searchButton, winnersRequests } = renderPanel();

    await user.type(input, '1986');
    await user.click(searchButton);

    const table = await screen.findByRole('table', { name: 'Winners of 1986' });
    const rows = within(table).getAllByRole('row').slice(1);
    expect(
      rows.map((row) =>
        within(row)
          .getAllByRole('cell')
          .map((cell) => cell.textContent),
      ),
    ).toEqual([
      ['13', '1986', 'Movie 13'],
      ['14', '1986', 'Movie 14'],
    ]);
    expect(winnersRequests().map((url) => url.searchParams.get('year'))).toEqual(['1986']);
  });

  it('searches when pressing Enter', async () => {
    const { user, input } = renderPanel();

    await user.type(input, '1981{Enter}');

    expect(await screen.findByRole('table', { name: 'Winners of 1981' })).toBeVisible();
  });

  it('says when the year has no winners', async () => {
    const { user, input, searchButton } = renderPanel();

    await user.type(input, '2050');
    await user.click(searchButton);

    expect(await screen.findByText('No winners found for 2050.')).toBeVisible();
  });

  it('asks for a year when the field is empty', async () => {
    const { user, input, searchButton, winnersRequests } = renderPanel();

    await user.click(searchButton);

    expect(screen.getByRole('alert')).toHaveTextContent('Type a year to search.');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Type a year to search.');
    expect(winnersRequests()).toHaveLength(0);
  });

  it('rejects an invalid year and clears the error when typing again', async () => {
    const { user, input, searchButton, winnersRequests } = renderPanel();

    await user.type(input, '19a');
    await user.click(searchButton);
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Enter a valid year with 4 digits, like 1986.',
    );

    await user.clear(input);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(input).toHaveAttribute('aria-invalid', 'false');
    expect(winnersRequests()).toHaveLength(0);
  });

  it('shows an error when the search fails', async () => {
    server.use(http.get(endpoints.winnersByYear, serverError));
    const { user, input } = renderPanel();

    await user.type(input, '1990{Enter}');

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'The server failed to answer. Try again in a moment.',
    );
  });
});
