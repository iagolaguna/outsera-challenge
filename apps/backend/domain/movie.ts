export type Movie = {
  title: string;
  studios: string[];
  producers: string[];
  year: number;
  winner: boolean;
};

export type ProducerInterval = {
  producer: string;
  interval: number;
  previousWin: number;
  followingWin: number;
};

export type ProducerIntervalKind = 'min' | 'max';

export type ProducerIntervalRow = ProducerInterval & { kind: ProducerIntervalKind };

export type MovieCounts = {
  movies: number;
  producers: number;
  studios: number;
};

export interface MovieRepository {
  saveMany: (movies: Movie[]) => void;
  findProducersIntervalWins: () => ProducerIntervalRow[];
  count: () => MovieCounts;
}

export interface MovieSource {
  readAll: () => Promise<Movie[]>;
}
