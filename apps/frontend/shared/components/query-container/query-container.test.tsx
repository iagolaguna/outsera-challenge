import { skipToken, useQuery } from '@tanstack/react-query';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ApiError } from '@/shared/api/api-error';
import { renderWithClient } from '@/tests/support/render';
import { QueryContainer } from './query-container';

type TestQueryComponentProps = {
  queryFn: (() => Promise<string>) | typeof skipToken;
};

function TestQueryComponent({ queryFn }: TestQueryComponentProps) {
  const query = useQuery({ queryKey: ['query-container-test'], queryFn });
  return (
    <QueryContainer query={query} idle={<p>Nothing yet</p>}>
      {(data) => <p>Data: {data}</p>}
    </QueryContainer>
  );
}

describe('QueryContainer', () => {
  it('shows the idle content while the query is disabled', () => {
    renderWithClient(<TestQueryComponent queryFn={skipToken} />);

    expect(screen.getByText('Nothing yet')).toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('shows a loading status, then the data', async () => {
    renderWithClient(<TestQueryComponent queryFn={async () => 'fresh'} />);

    expect(screen.getByRole('status')).toHaveTextContent('Loading…');
    expect(await screen.findByText('Data: fresh')).toBeInTheDocument();
  });

  it('shows a friendly error message', async () => {
    renderWithClient(
      <TestQueryComponent
        queryFn={async () => {
          throw new ApiError(503, 'Unavailable');
        }}
      />,
    );

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'The server failed to answer. Try again in a moment.',
    );
  });
});
