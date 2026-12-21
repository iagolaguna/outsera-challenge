import type { Logger } from 'pino';
import { createLogger } from '../../infrastructure/logging/logger.ts';

export type LogLevel = 'DEBUG' | 'INFO' | 'WARN' | 'ERROR';

export type LogEntry = {
  level: LogLevel;
  time: string;
  message: string;
  err?: { message: string };
  [key: string]: unknown;
};

export type CapturedLogger = {
  logger: Logger;
  entries: LogEntry[];
};

export const captureLogger = (): CapturedLogger => {
  const entries: LogEntry[] = [];
  const logger = createLogger({
    level: 'debug',
    destination: { write: (line: string) => entries.push(JSON.parse(line)) },
  });
  return { logger, entries };
};
