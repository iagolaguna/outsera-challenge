import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { csvMovieSource } from '../../infrastructure/csv/csvMovie.source.ts';
import { captureLogger } from '../helpers/capture-logger.ts';

const fixture = (name: string): string => path.resolve(import.meta.dirname, '../fixtures', name);

describe('csv movie source', () => {
  it('logs the headers and a summary of the parsed file', async () => {
    const { logger, entries } = captureLogger();
    const filePath = fixture('custom-path.csv');

    await csvMovieSource({ filePath, logger }).readAll();

    expect(entries.find((entry) => entry.message === 'csv.headers')).toMatchObject({
      level: 'DEBUG',
      filePath,
      headers: ['year', 'title', 'studios', 'producers', 'winner'],
    });
    expect(entries.find((entry) => entry.message === 'csv.parsed')).toMatchObject({
      level: 'INFO',
      filePath,
      records: 4,
      skippedLines: 0,
    });

    const parsed = entries.find((entry) => entry.message === 'csv.parsed');
    expect(parsed).not.toHaveProperty('pid');
    expect(parsed).not.toHaveProperty('hostname');
    expect(parsed?.time).toBe(new Date(parsed?.time ?? '').toISOString());
  });

  it('warns about lines with a different number of columns and counts blank lines', async () => {
    const { logger, entries } = captureLogger();
    const filePath = fixture('missing-column.csv');

    const movies = await csvMovieSource({ filePath, logger }).readAll();

    expect(movies).toHaveLength(2);
    expect(entries.filter((entry) => entry.message === 'csv.column_mismatch')).toEqual([
      expect.objectContaining({ level: 'WARN', line: 4, expected: 5, received: 4 }),
    ]);
    expect(entries.find((entry) => entry.message === 'csv.parsed')).toMatchObject({
      records: 2,
      skippedLines: 1,
    });
  });

  it('fails with the line number of an invalid record', async () => {
    const { logger } = captureLogger();
    const filePath = fixture('invalid-year.csv');

    await expect(csvMovieSource({ filePath, logger }).readAll()).rejects.toThrow(
      `Invalid CSV line 3 in ${filePath}`,
    );
  });

  it('fails before reading any line when required columns are missing from the header', async () => {
    const { logger, entries } = captureLogger();
    const filePath = fixture('missing-header.csv');

    const result = csvMovieSource({ filePath, logger }).readAll();

    await expect(result).rejects.toThrow(`Invalid CSV header in ${filePath}`);
    await expect(result).rejects.toMatchObject({
      cause: {
        issues: [expect.objectContaining({ message: 'Missing CSV columns: studios, winner' })],
      },
    });
    expect(entries.map((entry) => entry.message)).toEqual(['csv.headers']);
  });
});
