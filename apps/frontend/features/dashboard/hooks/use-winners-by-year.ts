import { skipToken, type UseQueryResult, useQuery } from '@tanstack/react-query';
import type { WinnersByYearResponse } from '@/shared/api/api-types';
import { fetchWinnersByYear } from '@/shared/api/movies-api';
import { movieKeys } from '@/shared/api/query-keys';

export function useWinnersByYear(year: number | null): UseQueryResult<WinnersByYearResponse> {
  return useQuery({
    queryKey: movieKeys.winnersByYear(year),
    queryFn: year === null ? skipToken : ({ signal }) => fetchWinnersByYear(year, signal),
  });
}
