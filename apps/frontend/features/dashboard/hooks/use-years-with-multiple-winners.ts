import { type UseQueryResult, useQuery } from '@tanstack/react-query';
import type { YearsWithMultipleWinnersResponse } from '@/shared/api/api-types';
import { fetchYearsWithMultipleWinners } from '@/shared/api/movies-api';
import { movieKeys } from '@/shared/api/query-keys';

export function useYearsWithMultipleWinners(): UseQueryResult<YearsWithMultipleWinnersResponse> {
  return useQuery({
    queryKey: movieKeys.yearsWithMultipleWinners(),
    queryFn: ({ signal }) => fetchYearsWithMultipleWinners(signal),
  });
}
