import { Router } from 'express';
import { StatusCodes } from 'http-status-codes';
import type { GetProducerWinnerIntervalUseCase } from '../../../domain/usecases/getProducerWinnerInterval.usecase.ts';

export type MovieRoutesDeps = {
  getProducerWinnerInterval: GetProducerWinnerIntervalUseCase;
};

export const movieRoutes = ({ getProducerWinnerInterval }: MovieRoutesDeps): Router => {
  const router = Router();

  router.get('/maxMinWinIntervalForProducers', (_req, res) => {
    res.status(StatusCodes.OK).json(getProducerWinnerInterval.execute());
  });

  return router;
};
