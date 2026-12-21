'use client';

import { type FormEvent, useId } from 'react';
import { YEAR_ERROR_MESSAGES, type YearError } from '@/shared/year';
import { visuallyHidden } from '@/styles/utilities.css';
import { SearchIcon } from './search-icon/search-icon';
import * as styles from './year-search-form.css';

export type YearSearchFormProps = {
  value: string;
  error: YearError | null;
  onChange: (value: string) => void;
  onSubmit: () => void;
};

export function YearSearchForm({ value, error, onChange, onSubmit }: YearSearchFormProps) {
  const inputId = useId();
  const errorId = useId();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <search>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <label htmlFor={inputId} className={visuallyHidden}>
          Search by year
        </label>
        <div className={styles.controls}>
          <input
            id={inputId}
            className={styles.input}
            type="text"
            inputMode="numeric"
            maxLength={4}
            placeholder="Search by year"
            value={value}
            aria-invalid={error !== null}
            aria-describedby={error === null ? undefined : errorId}
            onChange={(event) => onChange(event.target.value)}
          />
          <button type="submit" className={styles.button} aria-label="Search">
            <SearchIcon />
          </button>
        </div>
        {error !== null && (
          <p id={errorId} className={styles.error} role="alert">
            {YEAR_ERROR_MESSAGES[error]}
          </p>
        )}
      </form>
    </search>
  );
}
