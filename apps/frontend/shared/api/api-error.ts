export class ApiError extends Error {
  constructor(readonly status: number) {
    super(`Request failed with status ${status}`);
    this.name = 'ApiError';
  }
}

export function describeError(error: Error): string {
  if (!(error instanceof ApiError)) return 'Could not reach the server. Check your connection.';
  if (error.status >= 500) return 'The server failed to answer. Try again in a moment.';
  return 'The request could not be completed.';
}
