import { setupServer } from 'msw/node';
import { handlers } from './handlers';

export const server = setupServer(...handlers);

export function recordRequests(): URL[] {
  const requests: URL[] = [];
  server.events.on('request:start', ({ request }) => {
    requests.push(new URL(request.url));
  });
  return requests;
}

export function requestsTo(requests: readonly URL[], endpoint: string): URL[] {
  const { pathname } = new URL(endpoint);
  return requests.filter((url) => url.pathname === pathname);
}
