import { describe, expect, it } from 'vitest';
import { getPageWindow } from './page-window';

describe('getPageWindow', () => {
  it('returns nothing when there are no pages', () => {
    expect(getPageWindow(0, 0)).toEqual([]);
  });

  it('returns every page when there are fewer than the window size', () => {
    expect(getPageWindow(1, 3)).toEqual([0, 1, 2]);
  });

  it('keeps the current page centered', () => {
    expect(getPageWindow(5, 14)).toEqual([3, 4, 5, 6, 7]);
  });

  it('sticks to the edges', () => {
    expect(getPageWindow(0, 14)).toEqual([0, 1, 2, 3, 4]);
    expect(getPageWindow(1, 14)).toEqual([0, 1, 2, 3, 4]);
    expect(getPageWindow(13, 14)).toEqual([9, 10, 11, 12, 13]);
  });

  it('accepts a custom window size', () => {
    expect(getPageWindow(4, 10, 3)).toEqual([3, 4, 5]);
  });
});
