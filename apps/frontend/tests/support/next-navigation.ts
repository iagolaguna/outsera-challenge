import { useSyncExternalStore } from 'react';
import { vi } from 'vitest';

type Listener = () => void;

const listeners = new Set<Listener>();
let pathname = '/';
let searchParams = new URLSearchParams();

function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function setUrl(href: string): void {
  const url = new URL(href, 'http://localhost');
  pathname = url.pathname;
  searchParams = new URLSearchParams(url.search);
  for (const listener of listeners) listener();
}

const router = {
  replace: vi.fn(setUrl),
  push: vi.fn(setUrl),
};

export const navigation = {
  router,
  setUrl,
  currentUrl: (): string => {
    const query = searchParams.toString();
    return query === '' ? pathname : `${pathname}?${query}`;
  },
};

export function useSearchParams(): URLSearchParams {
  return useSyncExternalStore(subscribe, () => searchParams);
}

export function usePathname(): string {
  return useSyncExternalStore(subscribe, () => pathname);
}

export function useRouter(): typeof router {
  return router;
}
