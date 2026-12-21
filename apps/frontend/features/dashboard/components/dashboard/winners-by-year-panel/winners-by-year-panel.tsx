'use client';

import { useWinnersByYear } from '@/features/dashboard/hooks/use-winners-by-year';
import { useYearSearch } from '@/features/dashboard/hooks/use-year-search';
import type { Movie } from '@/shared/api/api-types';
import { DataTable, type DataTableColumn } from '@/shared/components/data-table/data-table';
import { Panel } from '@/shared/components/panel/panel';
import { QueryContainer } from '@/shared/components/query-container/query-container';
import { StatusMessage } from '@/shared/components/status-message/status-message';
import { YearSearchForm } from './year-search-form/year-search-form';

const COLUMNS: readonly DataTableColumn<Movie>[] = [
  { id: 'id', header: 'Id', cell: (row) => row.id },
  { id: 'year', header: 'Year', cell: (row) => row.year },
  { id: 'title', header: 'Title', cell: (row) => row.title },
];

export function WinnersByYearPanel() {
  const search = useYearSearch();
  const query = useWinnersByYear(search.submittedYear);

  return (
    <Panel title="List movie winners by year">
      <YearSearchForm
        value={search.input}
        error={search.error}
        onChange={search.changeInput}
        onSubmit={search.submit}
      />
      <QueryContainer
        query={query}
        idle={<StatusMessage tone="info">Search a year to see its winners.</StatusMessage>}
      >
        {(movies) => (
          <DataTable
            title={`Winners of ${search.submittedYear}`}
            columns={COLUMNS}
            rows={movies}
            getRowKey={(row) => row.id}
            emptyMessage={`No winners found for ${search.submittedYear}.`}
          />
        )}
      </QueryContainer>
    </Panel>
  );
}
