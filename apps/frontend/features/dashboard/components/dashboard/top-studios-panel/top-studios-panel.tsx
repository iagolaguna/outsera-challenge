'use client';

import { useTopStudios } from '@/features/dashboard/hooks/use-top-studios';
import type { StudioWinCount } from '@/shared/api/api-types';
import { DataTable, type DataTableColumn } from '@/shared/components/data-table/data-table';
import { Panel } from '@/shared/components/panel/panel';
import { QueryContainer } from '@/shared/components/query-container/query-container';

const TOP_STUDIOS_LIMIT = 3;

const COLUMNS: readonly DataTableColumn<StudioWinCount>[] = [
  { id: 'name', header: 'Name', cell: (row) => row.name },
  { id: 'winCount', header: 'Win Count', cell: (row) => row.winCount },
];

export function TopStudiosPanel() {
  const query = useTopStudios(TOP_STUDIOS_LIMIT);

  return (
    <Panel title="Top 3 studios with winners">
      <QueryContainer query={query}>
        {(studios) => (
          <DataTable
            title="Top 3 studios with winners"
            columns={COLUMNS}
            rows={studios}
            getRowKey={(row) => row.name}
            emptyMessage="No studio has won yet."
          />
        )}
      </QueryContainer>
    </Panel>
  );
}
