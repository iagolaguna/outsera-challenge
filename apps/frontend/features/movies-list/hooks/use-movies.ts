import { keepPreviousData, type UseQueryResult, useQuery } from '@tanstack/react-query';
import type { MoviesFilters } from '@/features/movies-list/movies-filters';
import type { Movie, Page } from '@/shared/api/api-types';
import { fetchMovies, type MoviesQuery } from '@/shared/api/movies-api';
import { movieKeys } from '@/shared/api/query-keys';

export const MOVIES_PAGE_SIZE = 15;

export function useMovies(filters: MoviesFilters): UseQueryResult<Page<Movie>> {
  const query: MoviesQuery = { ...filters, size: MOVIES_PAGE_SIZE };
  return useQuery({
    queryKey: movieKeys.list(query),
    queryFn: ({ signal }) => fetchMovies(query, signal),
    placeholderData: keepPreviousData,
  });
}
