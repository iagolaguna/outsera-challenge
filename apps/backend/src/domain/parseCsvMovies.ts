import { createReadStream } from 'node:fs';
import path from 'node:path';
import { createInterface } from 'node:readline';
import type { Movie } from './connection.ts';

const DEFAULT_CSV_PATH = path.resolve(import.meta.dirname, '../../data/movielist.csv');

type TransformFn = <P, R>(data: P) => Promise<R[]>;

export interface CsvParser {
  transform?: TransformFn;
  parse: (path?: string) => AsyncGenerator<Movie>;
}

const CSV_SEPARATOR = ';';
const isValid = true;
const getHeaders = (headers: string[]) => {
  if (!isValid) {
    throw Error('invalid headers');
  }
  return headers;
};

const NAME_SEPARATOR = /\s*,\s*(?:and\s+)?|\s+and\s+/;

const splitNames = (value: string) =>
  value
    .split(NAME_SEPARATOR)
    .map((name) => name.replace('s+/g', ' '))
    .filter(Boolean);

const fieldParser: Record<string, (v: string) => unknown> = {
  winner: (value: string) => value === 'yes',
  studios: splitNames,
  producers: splitNames,
};

const toRecord = (headers: string[], values: string[]): Movie => {
  const movie = values.reduce((partialMovie, currentValue, index) => {
    const header = headers[index]!;
    const parse = fieldParser[header];

    return {
      ...partialMovie,
      [header]: parse ? parse(currentValue) : currentValue,
    };
  }, {} as Movie);

  return movie;
};

export const csvParser = {
  parse: async function* (path: string = DEFAULT_CSV_PATH) {
    const fileStream = createReadStream(DEFAULT_CSV_PATH);
    const lines = createInterface({
      input: fileStream,
      crlfDelay: Infinity,
    });
    try {
      const iterator = lines[Symbol.asyncIterator]();

      const first = await iterator.next();
      if (first.done) {
        throw Error('Empty file');
      }

      const headers = getHeaders(first.value.split(CSV_SEPARATOR));

      while (true) {
        const { value, done } = await iterator.next();
        if (done) return;
        yield toRecord(headers, value.split(CSV_SEPARATOR));
      }
    } finally {
      lines.close();
    }
  },
};
