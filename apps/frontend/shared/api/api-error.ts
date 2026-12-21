import type { ProblemDetails } from './api-types';

export class ApiError extends Error {
  readonly kind = 'api';

  constructor(
    readonly status: number,
    message: string,
    readonly problem: ProblemDetails | null = null,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export function isProblemDetails(value: unknown): value is ProblemDetails {
  if (typeof value !== 'object' || value === null) return false;
  return 'status' in value && 'title' in value && typeof value.title === 'string';
}

export function describeError(error: Error): string {
  if (!(error instanceof ApiError)) return 'Could not reach the server. Check your connection.';
  if (error.status >= 500) return 'The server failed to answer. Try again in a moment.';
  return error.problem?.detail ?? error.message;
}
