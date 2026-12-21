export type Movie = {
  id: number;
  year: number;
  title: string;
  studios: string[];
  producers: string[];
  winner: boolean;
};

export type Page<T> = {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
  numberOfElements: number;
  first: boolean;
  last: boolean;
};

export type YearWinnerCount = {
  year: number;
  winnerCount: number;
};

export type YearsWithMultipleWinnersResponse = {
  years: YearWinnerCount[];
};

export type StudioWinCount = {
  name: string;
  winCount: number;
};

export type StudiosWithWinCountResponse = {
  studios: StudioWinCount[];
};

export type ProducerInterval = {
  producer: string;
  interval: number;
  previousWin: number;
  followingWin: number;
};

export type ProducerIntervalsResponse = {
  min: ProducerInterval[];
  max: ProducerInterval[];
};

export type WinnersByYearResponse = Movie[];

export type ProblemDetails = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  instance?: string;
  code?: string;
  requestId?: string;
};
