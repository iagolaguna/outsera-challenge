import type { UseQueryResult } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { describeError } from '@/shared/api/api-error';
import { StatusMessage } from '@/shared/components/status-message/status-message';

export type QueryContainerProps<T> = {
  query: UseQueryResult<T>;
  children: (data: T) => ReactNode;
  idle?: ReactNode;
};

export function QueryContainer<T>({ query, children, idle = null }: QueryContainerProps<T>) {
  switch (query.status) {
    case 'pending':
      if (query.fetchStatus === 'idle') return idle;
      return <StatusMessage tone="info">Loading…</StatusMessage>;
    case 'error':
      return <StatusMessage tone="error">{describeError(query.error)}</StatusMessage>;
    case 'success':
      return children(query.data);
    default: {
      const unhandled: never = query;
      return unhandled;
    }
  }
}
