import { StatusCodes } from 'http-status-codes';
import type { Logger } from 'pino';
import { type HttpLogger, pinoHttp } from 'pino-http';

export const requestLogger = (logger: Logger): HttpLogger =>
  pinoHttp({
    logger,
    customLogLevel: (_req, res, error) => {
      if (error || res.statusCode >= StatusCodes.INTERNAL_SERVER_ERROR) return 'error';
      if (res.statusCode >= StatusCodes.BAD_REQUEST) return 'warn';
      return 'info';
    },
  });
