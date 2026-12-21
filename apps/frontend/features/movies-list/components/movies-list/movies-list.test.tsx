import { screen, waitFor, within } from '@testing-library/react';
import { delay, http } from 'msw';
import { describe, expect, it, vi } from 'vitest';
import { endpoints, serverError } from '@/tests/support/msw/handlers';
import { recordRequests, requestsTo, server } from '@/tests/support/msw/server';
import { navigation } from '@/tests/support/next-navigation';
import { renderWithClient } from '@/tests/support/render';
import { MoviesList } from './movies-list';

vi.mock('next/navigation', () => import('@/tests/support/next-navigation'));

type MoviesRequest = {
  page: string | null;
  size: string | null;
  year: string | null;
  winner: string | null;
};

function toMoviesRequest(url: URL): MoviesRequest {
  const params = url.searchParams;
  return {
    page: params.get('page'),
    size: params.get('size'),
    year: params.get('year'),
    winner: params.get('winner'),
  };
}

function tableWrapper(): HTMLElement | null {
  return screen.getByRole('table', { name: 'Movies' }).parentElement;
}

function bodyRows(): HTMLElement[] {
  const table = screen.getByRole('table', { name: 'Movies' });
  return within(table).getAllByRole('row').slice(1);
}

function columnValues(index: number): string[] {
  return bodyRows().map((row) => within(row).getAllByRole('cell')[index]?.textContent ?? '');
}

async function renderAt(url: string) {
  navigation.setUrl(url);
  const requests = recordRequests();
  const result = renderWithClient(<MoviesList />);
  await waitFor(() => expect(tableWrapper()).toHaveAttribute('aria-busy', 'false'));
  const moviesRequests = () => requestsTo(requests, endpoints.movies).map(toMoviesRequest);
  return { ...result, moviesRequests, lastRequest: () => moviesRequests().at(-1) };
}

describe('MoviesList', () => {
  it('lists the first page with 15 movies', async () => {
    const { lastRequest } = await renderAt('/movies');

    expect(bodyRows()).toHaveLength(15);
    expect(
      within(bodyRows()[0] as HTMLElement)
        .getAllByRole('cell')
        .map((cell) => cell.textContent),
    ).toEqual(['1', '1980', 'Movie 1', 'Yes']);
    expect(columnValues(3)[1]).toBe('No');
    expect(lastRequest()).toEqual({ page: '0', size: '15', year: null, winner: null });
    expect(screen.getByRole('button', { name: 'Page 1' })).toHaveAttribute('aria-current', 'page');
  });

  it('shows a loading message and marks the table busy on the first load', async () => {
    navigation.setUrl('/movies');
    renderWithClient(<MoviesList />);

    expect(screen.getByRole('cell', { name: 'Loading…' })).toBeVisible();
    expect(tableWrapper()).toHaveAttribute('aria-busy', 'true');
    await waitFor(() => expect(bodyRows()).toHaveLength(15));
    expect(tableWrapper()).toHaveAttribute('aria-busy', 'false');
  });

  it('shows the filters in the table header', async () => {
    await renderAt('/movies');

    expect(screen.getByRole('columnheader', { name: /Year/ })).toContainElement(
      screen.getByRole('textbox', { name: 'Filter by year' }),
    );
    expect(screen.getByRole('combobox', { name: 'Filter by winner' })).toHaveDisplayValue('Yes/No');
  });

  it('changes page through the URL', async () => {
    const { user, lastRequest } = await renderAt('/movies');

    await user.click(screen.getByRole('button', { name: 'Next page' }));

    expect(navigation.currentUrl()).toBe('/movies?page=2');
    await waitFor(() => expect(columnValues(0)[0]).toBe('16'));
    expect(lastRequest()?.page).toBe('1');

    await user.click(screen.getByRole('button', { name: 'Last page' }));
    await waitFor(() => expect(bodyRows()).toHaveLength(10));
    expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Page 1' }));
    expect(navigation.currentUrl()).toBe('/movies');
  });

  it('keeps the current rows on screen while the next page loads', async () => {
    const { user } = await renderAt('/movies');
    server.use(http.get(endpoints.movies, () => delay('infinite')));

    await user.click(screen.getByRole('button', { name: 'Next page' }));

    await waitFor(() => expect(tableWrapper()).toHaveAttribute('aria-busy', 'true'));
    expect(columnValues(0)[0]).toBe('1');
  });

  it('filters by year after the user stops typing and goes back to page 1', async () => {
    const { user, lastRequest } = await renderAt('/movies?page=2');

    await user.type(screen.getByRole('textbox', { name: 'Filter by year' }), '1990');

    await waitFor(() => expect(navigation.currentUrl()).toBe('/movies?year=1990'));
    await waitFor(() => expect(columnValues(1)).toEqual(['1990', '1990']));
    expect(lastRequest()).toMatchObject({ page: '0', year: '1990' });
    expect(navigation.router.replace).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('navigation', { name: 'Pagination' })).not.toBeInTheDocument();
  });

  it('ignores an incomplete year and clears the filter when emptied', async () => {
    const { user, moviesRequests } = await renderAt('/movies?year=1990');
    const input = screen.getByRole('textbox', { name: 'Filter by year' });
    expect(input).toHaveValue('1990');

    await user.clear(input);
    await user.type(input, '19');
    await new Promise((resolve) => setTimeout(resolve, 500));
    expect(navigation.router.replace).not.toHaveBeenCalled();
    expect(moviesRequests()).toHaveLength(1);

    await user.clear(input);
    await waitFor(() => expect(navigation.currentUrl()).toBe('/movies'));
  });

  it('filters by winner', async () => {
    const { user, lastRequest } = await renderAt('/movies?page=3');
    const select = screen.getByRole('combobox', { name: 'Filter by winner' });

    await user.selectOptions(select, 'Yes');
    expect(navigation.currentUrl()).toBe('/movies?winner=yes');
    await waitFor(() => expect(columnValues(3)).toEqual(Array(15).fill('Yes')));
    expect(lastRequest()).toMatchObject({ page: '0', winner: 'true' });

    await user.selectOptions(select, 'No');
    await waitFor(() => expect(columnValues(3)).toEqual(Array(15).fill('No')));
    expect(lastRequest()).toMatchObject({ winner: 'false' });
  });

  it('reuses cached pages', async () => {
    const { user, moviesRequests } = await renderAt('/movies');
    const select = screen.getByRole('combobox', { name: 'Filter by winner' });

    await user.selectOptions(select, 'Yes');
    await waitFor(() => expect(columnValues(3)).toEqual(Array(15).fill('Yes')));
    await user.selectOptions(select, 'Yes/No');

    expect(columnValues(3).slice(0, 2)).toEqual(['Yes', 'No']);
    expect(moviesRequests()).toHaveLength(2);
  });

  it('restores filters and page from the URL', async () => {
    const { lastRequest } = await renderAt('/movies?page=2&year=1986&winner=no');

    expect(screen.getByRole('textbox', { name: 'Filter by year' })).toHaveValue('1986');
    expect(screen.getByRole('combobox', { name: 'Filter by winner' })).toHaveValue('no');
    expect(lastRequest()).toEqual({ page: '1', size: '15', year: '1986', winner: 'false' });
  });

  it('says when nothing matches', async () => {
    await renderAt('/movies?year=1986&winner=no');

    expect(screen.getByRole('cell', { name: 'No movies match these filters.' })).toBeVisible();
  });

  it('keeps the filters usable when the request fails', async () => {
    server.use(http.get(endpoints.movies, serverError));
    navigation.setUrl('/movies');
    renderWithClient(<MoviesList />);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'The server failed to answer. Try again in a moment.',
    );
    expect(screen.getByRole('cell', { name: 'Movies could not be loaded.' })).toBeVisible();
    expect(screen.getByRole('textbox', { name: 'Filter by year' })).toBeEnabled();
    expect(screen.getByRole('combobox', { name: 'Filter by winner' })).toBeEnabled();
  });
});
