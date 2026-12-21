CREATE TABLE movies (
  id     INTEGER PRIMARY KEY,
  year   INTEGER NOT NULL,
  title  TEXT    NOT NULL,
  winner INTEGER NOT NULL
) STRICT;

CREATE TABLE producers (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE) STRICT;
CREATE TABLE studios   (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE) STRICT;

CREATE TABLE movie_producers (
  movie_id    INTEGER NOT NULL REFERENCES movies(id),
  producer_id INTEGER NOT NULL REFERENCES producers(id),
  PRIMARY KEY (movie_id, producer_id)
) STRICT;

CREATE TABLE movie_studios (
  movie_id  INTEGER NOT NULL REFERENCES movies(id),
  studio_id INTEGER NOT NULL REFERENCES studios(id),
  PRIMARY KEY (movie_id, studio_id)
) STRICT;

CREATE INDEX idx_movies_year_winner ON movies(year, winner);
