import { type UseQueryResult, useQuery } from '@tanstack/react-query';
import type { StudioWinCount } from '@/shared/api/api-types';
import { fetchStudiosWithWinCount } from '@/shared/api/movies-api';
import { movieKeys } from '@/shared/api/query-keys';

export function useTopStudios(limit: number): UseQueryResult<StudioWinCount[]> {
  return useQuery({
    queryKey: movieKeys.studiosWithWinCount(),
    queryFn: ({ signal }) => fetchStudiosWithWinCount(signal),
    select: (data) => data.studios.toSorted((a, b) => b.winCount - a.winCount).slice(0, limit),
  });
}
