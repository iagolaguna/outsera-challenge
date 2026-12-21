import { Router } from 'express';
import type { GetProducerWinnerIntervalUseCase } from '../../../domain/usecases/getProducerWinnerInterval.usecase.ts';

export type MovieRoutesDeps = {
  getProducerWinnerInterval: GetProducerWinnerIntervalUseCase;
};

export const movieRoutes = ({ getProducerWinnerInterval }: MovieRoutesDeps): Router => {
  const router = Router();

  router.get('/maxMinWinIntervalForProducers', (_req, res) => {
    res.status(200).json(getProducerWinnerInterval.execute());
  });

  return router;
};
