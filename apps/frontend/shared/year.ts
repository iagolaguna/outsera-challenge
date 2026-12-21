import type { Result } from './result';

export type YearError = 'empty' | 'invalid';

const YEAR_PATTERN = /^\d{4}$/;

export function parseYear(input: string): Result<number, YearError> {
  const value = input.trim();
  if (value === '') return { ok: false, error: 'empty' };
  if (!YEAR_PATTERN.test(value)) return { ok: false, error: 'invalid' };
  return { ok: true, value: Number(value) };
}

export const YEAR_ERROR_MESSAGES: Record<YearError, string> = {
  empty: 'Type a year to search.',
  invalid: 'Enter a valid year with 4 digits, like 1986.',
};
