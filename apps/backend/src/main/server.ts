import 'dotenv/config';
import { buildApp } from './app.ts';

const app = await buildApp();

const server = app.listen(process.env.PORT, () => {
  console.info(`Server listening on port ${process.env.PORT} (${process.env.NODE_ENV})`);
});

function shutdown(signal: NodeJS.Signals): void {
  console.info(`${signal} received, shutting down`);
  server.close((error) => {
    process.exit(error ? 1 : 0);
  });
}

process.once('SIGINT', shutdown);
process.once('SIGTERM', shutdown);
