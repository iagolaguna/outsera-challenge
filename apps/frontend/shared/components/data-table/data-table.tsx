import type { ReactNode } from 'react';
import { visuallyHidden } from '@/styles/utilities.css';
import * as styles from './data-table.css';

export type DataTableColumn<T> = {
  id: string;
  header: ReactNode;
  cell: (row: T) => ReactNode;
};

export type DataTableProps<T> = {
  title: string;
  columns: readonly DataTableColumn<T>[];
  rows: readonly T[];
  getRowKey: (row: T) => string | number;
  emptyMessage: string;
  busy?: boolean;
};

export function DataTable<T>({
  title,
  columns,
  rows,
  getRowKey,
  emptyMessage,
  busy = false,
}: DataTableProps<T>) {
  return (
    <div className={styles.wrapper} aria-busy={busy}>
      <table className={styles.table}>
        <caption className={visuallyHidden}>{title}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.id} scope="col" className={styles.headerCell}>
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td className={styles.emptyCell} colSpan={columns.length}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={getRowKey(row)} className={styles.row}>
                {columns.map((column) => (
                  <td key={column.id} className={styles.cell}>
                    {column.cell(row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
