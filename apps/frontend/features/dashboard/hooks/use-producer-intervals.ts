import { type UseQueryResult, useQuery } from '@tanstack/react-query';
import type { ProducerIntervalsResponse } from '@/shared/api/api-types';
import { fetchProducerIntervals } from '@/shared/api/movies-api';
import { movieKeys } from '@/shared/api/query-keys';

export function useProducerIntervals(): UseQueryResult<ProducerIntervalsResponse> {
  return useQuery({
    queryKey: movieKeys.producerIntervals(),
    queryFn: ({ signal }) => fetchProducerIntervals(signal),
  });
}
