import 'dotenv/config';
import { buildApp } from './app.ts';
import { loadEnv } from './env.ts';

const env = loadEnv();
const app = await buildApp();

const server = app.listen(env.PORT, () => {
  console.info(`Server listening on port ${env.PORT} (${env.NODE_ENV})`);
});

function shutdown(signal: NodeJS.Signals): void {
  console.info(`${signal} received, shutting down`);
  server.close((error) => {
    process.exit(error ? 1 : 0);
  });
}

process.once('SIGINT', shutdown);
process.once('SIGTERM', shutdown);
