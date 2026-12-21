import { createReadStream } from 'node:fs';
import path from 'node:path';
import { createInterface } from 'node:readline';

export const DEFAULT_CSV_PATH = path.resolve(import.meta.dirname, '../../../data/movielist.csv');

const CSV_SEPARATOR = ';';

export type ToRecordFn<R> = (headers: string[], values: string[]) => R;

export interface CsvParser {
  parse: <R>(toRecord: ToRecordFn<R>) => AsyncGenerator<R>;
}

export const csvParser = (filePath: string = DEFAULT_CSV_PATH): CsvParser => ({
  parse: async function* <R>(toRecord: ToRecordFn<R>) {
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

      while (true) {
        const { value: line, done } = await iterator.next();
        if (done) return;
        if (!line.trim()) continue;
        yield toRecord(headers, line.split(CSV_SEPARATOR));
      }
    } finally {
      lines.close();
    }
  },
});
