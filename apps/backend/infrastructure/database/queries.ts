export const FIND_PRODUCER_WIN_INTERVALS = `
  WITH wins AS (
    SELECT p.name AS producer, m.year
    FROM movies m
    JOIN movie_producers mp ON mp.movie_id = m.id
    JOIN producers p ON p.id = mp.producer_id
    WHERE m.winner = 1
  ),
  intervals AS (
    SELECT
      producer,
      LAG(year) OVER (PARTITION BY producer ORDER BY year) AS previousWin,
      year AS followingWin
    FROM wins
  ),
  valid AS (
    SELECT
      producer,
      followingWin - previousWin AS interval,
      previousWin,
      followingWin
    FROM intervals
    WHERE previousWin IS NOT NULL
  )
  SELECT 'min' AS kind, producer, interval, previousWin, followingWin
  FROM valid
  WHERE interval = (SELECT MIN(interval) FROM valid)

  UNION ALL

  SELECT 'max' AS kind, producer, interval, previousWin, followingWin
  FROM valid
  WHERE interval = (SELECT MAX(interval) FROM valid)

  ORDER BY kind, producer, previousWin
`;

export const INSERT_MOVIE = 'INSERT INTO movies(year,title,winner) VALUES ($year, $title, $winner)';

export const UPSERT_PRODUCER =
  'INSERT INTO producers(name) VALUES (?) ON CONFLICT(name) DO UPDATE SET name = excluded.name RETURNING id';

export const UPSERT_STUDIO =
  'INSERT INTO studios (name) VALUES (?) ON CONFLICT(name) DO UPDATE SET name = excluded.name RETURNING id';

export const LINK_MOVIE_PRODUCER =
  'INSERT OR IGNORE INTO movie_producers (movie_id, producer_id) VALUES (?, ?)';

export const LINK_MOVIE_STUDIO =
  'INSERT OR IGNORE INTO movie_studios (movie_id, studio_id) VALUES (?, ?)';

export const COUNT_MOVIES = 'SELECT COUNT(*) AS total FROM movies';
export const COUNT_PRODUCERS = 'SELECT COUNT(*) AS total FROM producers';
export const COUNT_STUDIOS = 'SELECT COUNT(*) AS total FROM studios';
