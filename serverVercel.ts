import express, { type Request, type Response } from 'express';
import { mountKaamApiRoutes } from './serverApi.ts';
import { restoreVercelRequestUrl } from './src/utils/vercelRouting.ts';

let cachedApp: ReturnType<typeof express> | null = null;

function getExpressApp() {
  if (cachedApp) return cachedApp;
  const app = express();
  mountKaamApiRoutes(app);
  cachedApp = app;
  return cachedApp;
}

export default async function handler(req: Request, res: Response): Promise<void> {
  return await new Promise<void>((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      res.removeListener('finish', finish);
      res.removeListener('close', finish);
      res.removeListener('error', finish);
      resolve();
    };

    res.on('finish', finish);
    res.on('close', finish);
    res.on('error', finish);

    try {
      req.url = restoreVercelRequestUrl(req.url, req.headers);
      const app = getExpressApp();
      app(req, res);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error('[KaamAI:VercelHandler] Unhandled serverless error:', message);
      if (!res.headersSent) {
        res.status(500).json({
          ok: false,
          errorCode: 'SERVER_HANDLER_ERROR',
          error: `Kaam server handler failed: ${message}`,
        });
      }
      finish();
    }
  });
}
