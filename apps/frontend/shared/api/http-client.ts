import { ApiError, isProblemDetails } from './api-error';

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

async function readErrorBody(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

export async function getJson<T>(
  path: string,
  params: QueryParams = {},
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch(buildUrl(path, params), {
    headers: { accept: 'application/json' },
    ...(signal ? { signal } : {}),
  });

  if (!response.ok) {
    const body = await readErrorBody(response);
    const problem = isProblemDetails(body) ? body : null;
    throw new ApiError(response.status, problem?.title ?? response.statusText, problem);
  }

  return (await response.json()) as T;
}
