import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useYearSearch } from './use-year-search';

describe('useYearSearch', () => {
  it('only submits a valid year', () => {
    const { result } = renderHook(() => useYearSearch());

    act(() => result.current.changeInput('199'));
    act(() => result.current.submit());
    expect(result.current).toMatchObject({ error: 'invalid', submittedYear: null });

    act(() => result.current.changeInput('1990'));
    expect(result.current.error).toBeNull();
    act(() => result.current.submit());
    expect(result.current).toMatchObject({ error: null, submittedYear: 1990, input: '1990' });
  });

  it('keeps the last valid search when a later one is invalid', () => {
    const { result } = renderHook(() => useYearSearch());

    act(() => result.current.changeInput('1990'));
    act(() => result.current.submit());
    act(() => result.current.changeInput(''));
    act(() => result.current.submit());

    expect(result.current).toMatchObject({ error: 'empty', submittedYear: 1990 });
  });
});
