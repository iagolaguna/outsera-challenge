'use client';

import { useState } from 'react';
import { useDebounce } from '@/shared/hooks/use-debounce';
import { parseYear } from '@/shared/year';
import { visuallyHidden } from '@/styles/utilities.css';
import { filterControl } from '../filter-control.css';

const DEBOUNCE_MS = 300;

export type YearFilterInputProps = {
  year: number | null;
  onYearChange: (year: number | null) => void;
};

export function YearFilterInput({ year, onYearChange }: YearFilterInputProps) {
  const [input, setInput] = useState(year === null ? '' : String(year));

  const commit = useDebounce((value: string) => {
    const parsed = parseYear(value);
    if (parsed.ok) onYearChange(parsed.value);
    else if (parsed.error === 'empty') onYearChange(null);
  }, DEBOUNCE_MS);

  return (
    <label>
      <span className={visuallyHidden}>Filter by year</span>
      <input
        className={filterControl}
        type="text"
        inputMode="numeric"
        maxLength={4}
        placeholder="Filter by year"
        value={input}
        onChange={(event) => {
          setInput(event.target.value);
          commit(event.target.value);
        }}
      />
    </label>
  );
}
