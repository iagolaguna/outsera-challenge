import { parseWinnerFilter } from '@/features/movies-list/movies-filters';
import type { WinnerFilter } from '@/shared/api/movies-api';
import { visuallyHidden } from '@/styles/utilities.css';
import { filterControl } from '../filter-control.css';

const OPTIONS: readonly { value: WinnerFilter; label: string }[] = [
  { value: 'all', label: 'Yes/No' },
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
];

export type WinnerFilterSelectProps = {
  winner: WinnerFilter;
  onWinnerChange: (winner: WinnerFilter) => void;
};

export function WinnerFilterSelect({ winner, onWinnerChange }: WinnerFilterSelectProps) {
  return (
    <label>
      <span className={visuallyHidden}>Filter by winner</span>
      <select
        className={filterControl}
        value={winner}
        onChange={(event) => onWinnerChange(parseWinnerFilter(event.target.value))}
      >
        {OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
