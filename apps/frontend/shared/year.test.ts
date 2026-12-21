import { describe, expect, it } from 'vitest';
import { parseYear } from './year';

describe('parseYear', () => {
  it('accepts a 4 digit year, ignoring surrounding spaces', () => {
    expect(parseYear('1986')).toEqual({ ok: true, value: 1986 });
    expect(parseYear(' 2015 ')).toEqual({ ok: true, value: 2015 });
  });

  it('reports an empty input', () => {
    expect(parseYear('')).toEqual({ ok: false, error: 'empty' });
    expect(parseYear('   ')).toEqual({ ok: false, error: 'empty' });
  });

  it.each(['19', '19865', '19a6', '-198', '1e3', '198.5'])('rejects %j', (input) => {
    expect(parseYear(input)).toEqual({ ok: false, error: 'invalid' });
  });
});
