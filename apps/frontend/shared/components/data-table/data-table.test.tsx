import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DataTable, type DataTableColumn } from './data-table';

type Row = { id: number; name: string };

const COLUMNS: DataTableColumn<Row>[] = [
  { id: 'id', header: 'Id', cell: (row) => row.id },
  { id: 'name', header: 'Name', cell: (row) => row.name.toUpperCase() },
];

describe('DataTable', () => {
  it('renders headers and one row per item using the cell renderers', () => {
    render(
      <DataTable
        title="People"
        columns={COLUMNS}
        rows={[
          { id: 1, name: 'ana' },
          { id: 2, name: 'bia' },
        ]}
        getRowKey={(row) => row.id}
        emptyMessage="Nobody here."
      />,
    );

    const table = screen.getByRole('table', { name: 'People' });
    expect(
      within(table)
        .getAllByRole('columnheader')
        .map((cell) => cell.textContent),
    ).toEqual(['Id', 'Name']);
    const rows = within(table).getAllByRole('row').slice(1);
    expect(rows.map((row) => row.textContent)).toEqual(['1ANA', '2BIA']);
  });

  it('shows the empty message across all columns', () => {
    render(
      <DataTable
        title="People"
        columns={COLUMNS}
        rows={[]}
        getRowKey={(row) => row.id}
        emptyMessage="Nobody here."
      />,
    );

    const cell = screen.getByRole('cell', { name: 'Nobody here.' });
    expect(cell).toHaveAttribute('colspan', '2');
  });

  it('marks the table as busy', () => {
    const { container } = render(
      <DataTable
        title="People"
        columns={COLUMNS}
        rows={[]}
        getRowKey={(row) => row.id}
        emptyMessage="Nobody here."
        busy
      />,
    );

    expect(container.firstElementChild).toHaveAttribute('aria-busy', 'true');
  });
});
