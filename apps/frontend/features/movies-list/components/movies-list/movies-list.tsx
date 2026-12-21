'use client';

import type { QueryStatus } from '@tanstack/react-query';
import { useMovies } from '@/features/movies-list/hooks/use-movies';
import {
  type MoviesFiltersControls,
  useMoviesFilters,
} from '@/features/movies-list/hooks/use-movies-filters';
import { describeError } from '@/shared/api/api-error';
import type { Movie } from '@/shared/api/api-types';
import { DataTable, type DataTableColumn } from '@/shared/components/data-table/data-table';
import { Pagination } from '@/shared/components/pagination/pagination';
import { Panel } from '@/shared/components/panel/panel';
import { StatusMessage } from '@/shared/components/status-message/status-message';
import * as styles from './movies-list.css';
import { WinnerFilterSelect } from './winner-filter-select/winner-filter-select';
import { YearFilterInput } from './year-filter-input/year-filter-input';

function buildColumns(controls: MoviesFiltersControls): DataTableColumn<Movie>[] {
  return [
    { id: 'id', header: 'ID', cell: (movie) => movie.id },
    {
      id: 'year',
      header: (
        <div className={styles.headerStack}>
          <span>Year</span>
          <YearFilterInput year={controls.filters.year} onYearChange={controls.changeYear} />
        </div>
      ),
      cell: (movie) => movie.year,
    },
    { id: 'title', header: 'Title', cell: (movie) => movie.title },
    {
      id: 'winner',
      header: (
        <div className={styles.headerStack}>
          <span>Winner?</span>
          <WinnerFilterSelect
            winner={controls.filters.winner}
            onWinnerChange={controls.changeWinner}
          />
        </div>
      ),
      cell: (movie) => (movie.winner ? 'Yes' : 'No'),
    },
  ];
}

const EMPTY_MESSAGES: Record<QueryStatus, string> = {
  pending: 'Loading…',
  error: 'Movies could not be loaded.',
  success: 'No movies match these filters.',
};

export function MoviesList() {
  const controls = useMoviesFilters();
  const query = useMovies(controls.filters);

  return (
    <Panel title="List movies">
      {query.isError && <StatusMessage tone="error">{describeError(query.error)}</StatusMessage>}
      <DataTable
        title="Movies"
        columns={buildColumns(controls)}
        rows={query.data?.content ?? []}
        getRowKey={(movie) => movie.id}
        emptyMessage={EMPTY_MESSAGES[query.status]}
        busy={query.isFetching}
      />
      <Pagination
        page={controls.filters.page}
        totalPages={query.data?.totalPages ?? 0}
        onPageChange={controls.changePage}
      />
    </Panel>
  );
}
