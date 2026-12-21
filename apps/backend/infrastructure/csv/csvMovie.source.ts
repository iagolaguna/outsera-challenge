import type { Logger } from 'pino';
import { z } from 'zod';
import type { Movie, MovieSource } from '../../domain/movie.ts';
import { csvParser } from './csvParser.ts';

const NAME_SEPARATOR = /\s*,\s*(?:and\s+)?|\s+and\s+/;

const splitNames = (value: string): string[] =>
  value
    .split(NAME_SEPARATOR)
    .map((name) => name.replace(/\s+/g, ' ').trim())
    .filter(Boolean);

const movieRecordSchema = z.object({
  year: z.coerce.number().int(),
  title: z.string().trim().min(1),
  studios: z.string().transform(splitNames),
  producers: z.string().transform(splitNames),
  winner: z.string().transform((value) => value.trim().toLowerCase() === 'yes'),
});

const REQUIRED_COLUMNS = movieRecordSchema.keyof().options;

const csvHeadersSchema = z.array(z.string()).check((ctx) => {
  const missing = REQUIRED_COLUMNS.filter((column) => !ctx.value.includes(column));
  if (missing.length > 0) {
    ctx.issues.push({
      code: 'custom',
      message: `Missing CSV columns: ${missing.join(', ')}`,
      input: ctx.value,
    });
  }
});

const validateHeaders = (headers: string[]): void => {
  csvHeadersSchema.parse(headers);
};

const toRecord = (headers: string[], values: string[]): Movie =>
  movieRecordSchema.parse(
    Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ''])),
  );

export type CsvMovieSourceOptions = {
  filePath: string;
  logger: Logger;
};

export const csvMovieSource = (options: CsvMovieSourceOptions): MovieSource => ({
  readAll: async () => {
    const movies: Movie[] = [];
    for await (const movie of csvParser(options).parse({ validateHeaders, toRecord })) {
      movies.push(movie);
    }
    return movies;
  },
});
