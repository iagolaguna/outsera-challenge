import type { DatabaseSync } from 'node:sqlite';
import type { Movie, MovieRepository, ProducerIntervalRow } from '../../domain/movie.ts';
import {
  FIND_PRODUCER_WIN_INTERVALS,
  INSERT_MOVIE,
  LINK_MOVIE_PRODUCER,
  LINK_MOVIE_STUDIO,
  UPSERT_PRODUCER,
  UPSERT_STUDIO,
} from './queries.ts';

const toProducerIntervalRow = (row: Record<string, unknown>): ProducerIntervalRow => ({
  kind: row.kind === 'min' ? 'min' : 'max',
  producer: String(row.producer),
  interval: Number(row.interval),
  previousWin: Number(row.previousWin),
  followingWin: Number(row.followingWin),
});

const prepare = (db: DatabaseSync) => ({
  insertMovie: db.prepare(INSERT_MOVIE),
  upsertProducer: db.prepare(UPSERT_PRODUCER),
  upsertStudio: db.prepare(UPSERT_STUDIO),
  linkProducer: db.prepare(LINK_MOVIE_PRODUCER),
  linkStudio: db.prepare(LINK_MOVIE_STUDIO),
  findProducerWinIntervals: db.prepare(FIND_PRODUCER_WIN_INTERVALS),
  countMovies: db.prepare('SELECT COUNT(*) AS total FROM movies'),
  countProducers: db.prepare('SELECT COUNT(*) AS total FROM producers'),
  countStudios: db.prepare('SELECT COUNT(*) AS total FROM studios'),
});

export function createMovieRepository(db: DatabaseSync): MovieRepository {
  const statements = prepare(db);

  const saveOne = ({ year, title, winner, producers, studios }: Movie) => {
    const { lastInsertRowid: movieId } = statements.insertMovie.run({
      year,
      title,
      winner: winner ? 1 : 0,
    });

    for (const studio of studios) {
      const row = statements.upsertStudio.get(studio);
      statements.linkStudio.run(movieId, Number(row?.id));
    }

    for (const producer of producers) {
      const row = statements.upsertProducer.get(producer);
      statements.linkProducer.run(movieId, Number(row?.id));
    }
  };

  return {
    saveMany: (movies) => {
      db.exec('BEGIN');
      try {
        movies.forEach(saveOne);
        db.exec('COMMIT');
      } catch (error) {
        db.exec('ROLLBACK');
        throw error;
      }
    },

    findProducersIntervalWins: () =>
      statements.findProducerWinIntervals.all().map(toProducerIntervalRow),

    count: () => ({
      movies: Number(statements.countMovies.get()?.total),
      producers: Number(statements.countProducers.get()?.total),
      studios: Number(statements.countStudios.get()?.total),
    }),
  };
}
