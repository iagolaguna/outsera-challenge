'use client';

import { useYearsWithMultipleWinners } from '@/features/dashboard/hooks/use-years-with-multiple-winners';
import type { YearWinnerCount } from '@/shared/api/api-types';
import { DataTable, type DataTableColumn } from '@/shared/components/data-table/data-table';
import { Panel } from '@/shared/components/panel/panel';
import { QueryContainer } from '@/shared/components/query-container/query-container';

const COLUMNS: readonly DataTableColumn<YearWinnerCount>[] = [
  { id: 'year', header: 'Year', cell: (row) => row.year },
  { id: 'winnerCount', header: 'Win Count', cell: (row) => row.winnerCount },
];

export function YearsWithMultipleWinnersPanel() {
  const query = useYearsWithMultipleWinners();

  return (
    <Panel title="List years with multiple winners">
      <QueryContainer query={query}>
        {(data) => (
          <DataTable
            title="Years with multiple winners"
            columns={COLUMNS}
            rows={data.years}
            getRowKey={(row) => row.year}
            emptyMessage="No year had more than one winner."
          />
        )}
      </QueryContainer>
    </Panel>
  );
}
