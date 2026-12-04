import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.resolve(rootDir, 'dist-server');
const outFile = path.resolve(outDir, 'vercel-api.mjs');

fs.mkdirSync(outDir, { recursive: true });

await build({
  entryPoints: [path.resolve(rootDir, 'serverVercel.ts')],
  outfile: outFile,
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node20',
  packages: 'external',
  sourcemap: false,
  logLevel: 'info',
});
