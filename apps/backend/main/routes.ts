import { Router } from 'express';
import { movieRoutes } from '../interfaces/http/routes/movie.routes.ts';
import type { Dependencies } from './initialize.ts';

export const routes = ({ getProducerWinnerInterval }: Dependencies): Router => {
  const router = Router();

  router.use('/api/movies', movieRoutes({ getProducerWinnerInterval }));

  return router;
};
