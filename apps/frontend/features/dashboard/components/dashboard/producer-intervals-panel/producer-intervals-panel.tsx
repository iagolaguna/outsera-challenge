'use client';

import { useProducerIntervals } from '@/features/dashboard/hooks/use-producer-intervals';
import { Panel } from '@/shared/components/panel/panel';
import { QueryContainer } from '@/shared/components/query-container/query-container';
import { ProducerIntervalsTable } from './producer-intervals-table/producer-intervals-table';

export function ProducerIntervalsPanel() {
  const query = useProducerIntervals();

  return (
    <Panel title="Producers with longest and shortest interval between wins">
      <QueryContainer query={query}>
        {(data) => (
          <>
            <ProducerIntervalsTable title="Maximum" intervals={data.max} />
            <ProducerIntervalsTable title="Minimum" intervals={data.min} />
          </>
        )}
      </QueryContainer>
    </Panel>
  );
}
