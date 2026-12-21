import { useState } from 'react';
import { parseYear, type YearError } from '@/shared/year';

export type YearSearch = {
  input: string;
  error: YearError | null;
  submittedYear: number | null;
  changeInput: (value: string) => void;
  submit: () => void;
};

export function useYearSearch(): YearSearch {
  const [input, setInput] = useState('');
  const [error, setError] = useState<YearError | null>(null);
  const [submittedYear, setSubmittedYear] = useState<number | null>(null);

  const changeInput = (value: string) => {
    setInput(value);
    setError(null);
  };

  const submit = () => {
    const parsed = parseYear(input);
    if (!parsed.ok) {
      setError(parsed.error);
      return;
    }
    setError(null);
    setSubmittedYear(parsed.value);
  };

  return { input, error, submittedYear, changeInput, submit };
}
