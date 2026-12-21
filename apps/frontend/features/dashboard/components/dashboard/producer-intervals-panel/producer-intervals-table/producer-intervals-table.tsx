import type { ProducerInterval } from '@/shared/api/api-types';
import { DataTable, type DataTableColumn } from '@/shared/components/data-table/data-table';
import * as styles from './producer-intervals-table.css';

const COLUMNS: readonly DataTableColumn<ProducerInterval>[] = [
  { id: 'producer', header: 'Producer', cell: (row) => row.producer },
  { id: 'interval', header: 'Interval', cell: (row) => row.interval },
  { id: 'previousWin', header: 'Previous Year', cell: (row) => row.previousWin },
  { id: 'followingWin', header: 'Following Year', cell: (row) => row.followingWin },
];

export type ProducerIntervalsTableProps = {
  title: string;
  intervals: readonly ProducerInterval[];
};

export function ProducerIntervalsTable({ title, intervals }: ProducerIntervalsTableProps) {
  return (
    <div className={styles.group}>
      <h3 className={styles.subtitle}>{title}</h3>
      <DataTable
        title={`${title} interval between wins`}
        columns={COLUMNS}
        rows={intervals}
        getRowKey={(row) => `${row.producer}-${row.previousWin}-${row.followingWin}`}
        emptyMessage="No producer won more than once."
      />
    </div>
  );
}
