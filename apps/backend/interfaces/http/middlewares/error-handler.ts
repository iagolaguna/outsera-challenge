import type { ErrorRequestHandler } from 'express';
import { StatusCodes } from 'http-status-codes';

export const errorHandler: ErrorRequestHandler = (error, _req, res, next) => {
  res.err = error instanceof Error ? error : new Error(String(error));

  if (res.headersSent) {
    next(error);
    return;
  }

  res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
    status: StatusCodes.INTERNAL_SERVER_ERROR,
    message: 'Unexpected error',
  });
};
