import { ApiError } from './api-error';

export const API_BASE_URL = 'https://challenge.outsera.tech/api';

export type QueryValue = string | number | boolean | null | undefined;
export type QueryParams = Record<string, QueryValue>;

export function buildUrl(path: string, params: QueryParams = {}): string {
  const url = new URL(`${API_BASE_URL}/${path}`);
  for (const [name, value] of Object.entries(params)) {
    if (value === null || value === undefined || value === '') continue;
    url.searchParams.set(name, String(value));
  }
  return url.toString();
}

async function getJson<T>(
  path: string,
  params: QueryParams = {},
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch(buildUrl(path, params), { signal: signal ?? null });

  if (!response.ok) throw new ApiError(response.status);

  return (await response.json()) as T;
}

export const client = {
  get: getJson,
};
