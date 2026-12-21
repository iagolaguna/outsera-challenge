import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useDebounce } from './use-debounce';

describe('useDebounce', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('calls only once, with the last value, after the delay', () => {
    const callback = vi.fn();
    const { result } = renderHook(() => useDebounce(callback, 400));

    act(() => {
      result.current('1');
      result.current('19');
      result.current('199');
    });
    act(() => vi.advanceTimersByTime(399));
    expect(callback).not.toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(1));
    expect(callback).toHaveBeenCalledOnce();
    expect(callback).toHaveBeenCalledWith('199');
  });

  it('uses the latest callback passed on re-render', () => {
    const first = vi.fn();
    const second = vi.fn();
    const { result, rerender } = renderHook(({ callback }) => useDebounce(callback, 100), {
      initialProps: { callback: first },
    });

    act(() => result.current('1999'));
    rerender({ callback: second });
    act(() => vi.advanceTimersByTime(100));

    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledOnce();
  });

  it('drops the pending call on unmount', () => {
    const callback = vi.fn();
    const { result, unmount } = renderHook(() => useDebounce(callback, 100));

    act(() => result.current('1999'));
    unmount();
    act(() => vi.advanceTimersByTime(100));

    expect(callback).not.toHaveBeenCalled();
  });
});
