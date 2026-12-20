import type { DatabaseSync } from 'node:sqlite';
import {
  INSERT_MOVIE,
  UPSERT_PRODUCER,
  UPSERT_STUDIO,
  LINK_MOVIE_PRODUCER,
  LINK_MOVIE_STUDIO,
  FIND_PRODUCER_WIN_INTERVALS,
} from './queries.ts';

export type WithId<T> = { id: string } & T;

export type Movie = {
  title: string;
  studios: string[];
  producers: string[];
  year: number;
  winner: boolean;
};

export type ReturningId = {
  id: number;
};

export interface MovieRepository {
  saveOne: (movie: Movie) => void;
  findProducersIntervalWins: () => Movie[];
  findAll: () => Partial<Movie>[];
  findAllStudios: () => any[];
  findAllProducers: () => any[];
}

export function prepare(db: DatabaseSync) {
  const insertMovie = db.prepare(INSERT_MOVIE);
  const upsertProducer = db.prepare(UPSERT_PRODUCER);
  const upsertStudio = db.prepare(UPSERT_STUDIO);
  const linkProducer = db.prepare(LINK_MOVIE_PRODUCER);
  const linkStudio = db.prepare(LINK_MOVIE_STUDIO);
  const findProducerWinIntervals = db.prepare(FIND_PRODUCER_WIN_INTERVALS);
  return { insertMovie, upsertProducer, upsertStudio, linkStudio, linkProducer };
}
export function createMovieRepository(db: DatabaseSync): MovieRepository {
  const actions = prepare(db);
  const toEntity = (mv: WithId<Movie>) => {
    return mv;
  };

  return {
    saveOne: (movie: Movie) => {
      const { year, title, winner, producers, studios } = movie;

      const entity = { year, title, winner: winner ? 1 : 0 };
      const result = actions.insertMovie.run(entity);
      const movieId = result.lastInsertRowid;

      studios.forEach((studio) => {
        const { id } = actions.upsertStudio.get(studio) as ReturningId;
        actions.linkStudio.run(movieId, id);
      });

      producers.forEach((producer) => {
        const { id } = actions.upsertProducer.get(producer) as ReturningId;
        actions.linkProducer.run(movieId, id);
      });

      return result;
    },
    findAll: (): Partial<Movie>[] => {
      const result = db.prepare('SELECT * FROM movies').all();
      const movies: Partial<Movie>[] = result.map(
        (mv) =>
          ({
            title: mv.title!.valueOf() as string,
            year: mv.year!.valueOf() as string,
            winner: mv.winner!.valueOf() as unknown as boolean,
          }) as unknown as Movie,
      );
      return movies;
    },
    findAllProducers: () => {
      return db.prepare('SELECT * FROM producers').all();
    },
    findAllStudios: () => {
      return db.prepare('SELECT * FROM studios').all();
    },

    findProducersIntervalWins: () => {
      return [];
    },
  };
}
