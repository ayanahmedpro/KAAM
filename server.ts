import 'dotenv/config';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import express, { type NextFunction, type Request, type Response } from 'express';
import { getRequestOrigin, mountKaamApiRoutes } from './serverApi.ts';
import { resolveSeoRedirect } from './src/utils/seo.ts';

function injectSsrIntoTemplate(
  template: string,
  rendered: { headHtml: string; html: string }
): string {
  const withHead = template.replace(
    /<!--ssr-head-start-->[\s\S]*?<!--ssr-head-end-->/,
    () => rendered.headHtml
  );
  return withHead.replace('<!--ssr-outlet-->', () => rendered.html);
}

function shouldBypassSsr(reqPath: string): boolean {
  if (
    reqPath.startsWith('/api/') ||
    reqPath.startsWith('/@') ||
    reqPath.startsWith('/src/') ||
    reqPath.startsWith('/node_modules/') ||
    reqPath.startsWith('/assets/')
  ) {
    return true;
  }
  return /\.(js|mjs|cjs|ts|tsx|jsx|css|png|jpe?g|webp|svg|ico|json|webmanifest|woff2?|ttf|eot|mp4|webm|ogg|mp3|wav|map|txt|xml)$/i.test(
    reqPath
  );
}

async function startServer() {
  const app = express();
  mountKaamApiRoutes(app);

  // 301 Permanent Redirects for legacy/alias paths, trailing slashes, and mixed-case canonical routes
  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }
    const redirectTarget = resolveSeoRedirect(req.originalUrl);
    if (redirectTarget && redirectTarget !== req.originalUrl) {
      res.redirect(301, redirectTarget);
      return;
    }
    next();
  });

  const httpServer = http.createServer(app);
  httpServer.keepAliveTimeout = 65_000;
  httpServer.headersTimeout = 66_000;
  httpServer.requestTimeout = 120_000;

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const hmrDisabled = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        hmr: hmrDisabled ? false : { server: httpServer },
        ws: { server: httpServer },
      },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    type DevSsrModule = {
      render: (
        reqUrl: string,
        reqOrigin: string
      ) => { html: string; headHtml: string; statusCode: number };
    };
    const indexHtmlPath = path.resolve(process.cwd(), 'index.html');
    const cachedRawTemplate = fs.readFileSync(indexHtmlPath, 'utf-8');
    let warmedSsrModule: DevSsrModule | null = null;
    const warmSsrPromise: Promise<DevSsrModule | null> = vite
      .ssrLoadModule('/src/entry-server.tsx')
      .then((mod) => {
        warmedSsrModule = mod as DevSsrModule;
        return warmedSsrModule;
      })
      .catch((err) => {
        console.warn('Dev SSR warm-up skipped:', err instanceof Error ? err.message : String(err));
        return null;
      });

    app.get('*', async (req, res, next) => {
      if (shouldBypassSsr(req.path)) {
        next();
        return;
      }
      const url = req.originalUrl;
      const origin = getRequestOrigin(req);
      try {
        const rawTemplate = fs.existsSync(indexHtmlPath)
          ? fs.readFileSync(indexHtmlPath, 'utf-8')
          : cachedRawTemplate;
        const template = await vite.transformIndexHtml(url, rawTemplate);

        let ssrModule = warmedSsrModule;
        if (!ssrModule) {
          ssrModule = await Promise.race([
            warmSsrPromise,
            new Promise<null>((resolve) => setTimeout(() => resolve(null), 1500)),
          ]);
        }

        if (ssrModule) {
          const rendered = ssrModule.render(url, origin);
          const finalHtml = injectSsrIntoTemplate(template, rendered);
          res
            .status(rendered.statusCode)
            .set({ 'Content-Type': 'text/html; charset=utf-8' })
            .end(finalHtml);
          return;
        }

        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(template);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        try {
          res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(cachedRawTemplate);
        } catch {
          next(err);
        }
      }
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    const distServerDir = path.resolve(process.cwd(), 'dist-server');
    const prodTemplate = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
    const ssrEntryFile = fs.existsSync(path.join(distServerDir, 'entry-server.mjs'))
      ? path.join(distServerDir, 'entry-server.mjs')
      : path.join(distServerDir, 'entry-server.js');
    const ssrModule = (await import(pathToFileURL(ssrEntryFile).href)) as {
      render: (
        reqUrl: string,
        reqOrigin: string
      ) => { html: string; headHtml: string; statusCode: number };
    };

    app.use(
      '/assets',
      express.static(path.join(distDir, 'assets'), { maxAge: '1y', immutable: true })
    );
    app.use(express.static(distDir, { index: false }));
    app.get('*', (req, res, next) => {
      if (shouldBypassSsr(req.path)) {
        res.status(404).end('Not found');
        return;
      }
      try {
        const rendered = ssrModule.render(req.originalUrl, getRequestOrigin(req));
        const finalHtml = injectSsrIntoTemplate(prodTemplate, rendered);
        res
          .status(rendered.statusCode)
          .set({ 'Content-Type': 'text/html; charset=utf-8' })
          .end(finalHtml);
      } catch (err) {
        next(err);
      }
    });
  }

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    const msg = err instanceof Error ? err.message : 'Internal server error';
    if (!res.headersSent) {
      res.status(500).json({ ok: false, error: msg });
    }
  });

  const port = Number(process.env.PORT || 3000);
  httpServer.listen(port, '0.0.0.0', () => {
    console.log(`Kaam server listening on http://0.0.0.0:${port}`);
  });
}

void startServer();
