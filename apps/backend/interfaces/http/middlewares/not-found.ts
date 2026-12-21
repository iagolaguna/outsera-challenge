import type { RequestHandler } from 'express';
import { StatusCodes } from 'http-status-codes';

export const notFound: RequestHandler = (req, res) => {
  res.status(StatusCodes.NOT_FOUND).json({
    status: StatusCodes.NOT_FOUND,
    message: `Route ${req.method} ${req.path} not found`,
  });
};
