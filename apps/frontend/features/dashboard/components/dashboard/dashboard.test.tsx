import { screen } from '@testing-library/react';
import { http } from 'msw';
import { describe, expect, it } from 'vitest';
import { endpoints, serverError } from '@/tests/support/msw/handlers';
import { server } from '@/tests/support/msw/server';
import { renderWithClient } from '@/tests/support/render';
import { Dashboard } from './dashboard';

const PANEL_TITLES = [
  'List years with multiple winners',
  'Top 3 studios with winners',
  'Producers with longest and shortest interval between wins',
  'List movie winners by year',
];

describe('Dashboard', () => {
  it('renders the four panels', () => {
    renderWithClient(<Dashboard />);

    expect(screen.getAllByRole('region')).toHaveLength(4);
    for (const title of PANEL_TITLES) {
      expect(screen.getByRole('region', { name: title })).toBeVisible();
    }
  });

  it('keeps the other panels working when one fails', async () => {
    server.use(http.get(endpoints.studiosWithWinCount, serverError));
    renderWithClient(<Dashboard />);

    expect(await screen.findByRole('alert')).toHaveTextContent('The server failed to answer.');
    expect(await screen.findByRole('table', { name: 'Years with multiple winners' })).toBeVisible();
    expect(
      await screen.findByRole('table', { name: 'Maximum interval between wins' }),
    ).toBeVisible();
  });
});
