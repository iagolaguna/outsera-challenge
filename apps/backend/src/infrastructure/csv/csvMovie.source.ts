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

const toRecord = (headers: string[], values: string[]): Movie =>
  movieRecordSchema.parse(
    Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ''])),
  );

export const csvMovieSource = (filePath?: string): MovieSource => ({
  readAll: async () => {
    const movies: Movie[] = [];
    for await (const movie of csvParser(filePath).parse(toRecord)) {
      movies.push(movie);
    }
    return movies;
  },
});
