import { createReadStream } from 'node:fs';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import { createInterface } from 'node:readline';
import type { Logger } from 'pino';

export const DEFAULT_CSV_PATH = path.resolve(import.meta.dirname, '../../data/movielist.csv');

const CSV_SEPARATOR = ';';

export type ToRecordFn<R> = (headers: string[], values: string[]) => R;

export type ValidateHeadersFn = (headers: string[]) => void;

export type ParseOptions<R> = {
  validateHeaders: ValidateHeadersFn;
  toRecord: ToRecordFn<R>;
};

export interface CsvParser {
  parse: <R>(options: ParseOptions<R>) => AsyncGenerator<R>;
}

export type CsvParserOptions = {
  filePath: string;
  logger: Logger;
};

export const csvParser = ({ filePath, logger }: CsvParserOptions): CsvParser => ({
  parse: async function* <R>({ validateHeaders, toRecord }: ParseOptions<R>) {
    const startedAt = performance.now();
    const lines = createInterface({
      input: createReadStream(filePath),
      crlfDelay: Infinity,
    });
    try {
      const iterator = lines[Symbol.asyncIterator]();

      const first = await iterator.next();
      if (first.done) {
        throw new Error(`Empty CSV file: ${filePath}`);
      }

      const headers = first.value.split(CSV_SEPARATOR).map((header) => header.trim());
      logger.debug({ filePath, headers }, 'csv.headers');

      try {
        validateHeaders(headers);
      } catch (error) {
        throw new Error(`Invalid CSV header in ${filePath}`, { cause: error });
      }

      let lineNumber = 1;
      let records = 0;
      let skippedLines = 0;

      while (true) {
        const { value: line, done } = await iterator.next();
        if (done) break;
        lineNumber++;

        if (!line.trim()) {
          skippedLines++;
          continue;
        }

        const values = line.split(CSV_SEPARATOR);
        if (values.length !== headers.length) {
          logger.warn(
            { filePath, line: lineNumber, expected: headers.length, received: values.length },
            'csv.column_mismatch',
          );
        }

        let record: R;
        try {
          record = toRecord(headers, values);
        } catch (error) {
          throw new Error(`Invalid CSV line ${lineNumber} in ${filePath}`, { cause: error });
        }

        records++;
        yield record;
      }

      logger.info(
        {
          filePath,
          records,
          skippedLines,
          durationMs: Math.round(performance.now() - startedAt),
        },
        'csv.parsed',
      );
    } finally {
      lines.close();
    }
  },
});
