import express, { type Request, type Response } from 'express';
import { mountKaamApiRoutes } from '../serverApi.ts';

const app = express();
mountKaamApiRoutes(app);

export default function handler(req: Request, res: Response): void {
  app(req, res);
}
