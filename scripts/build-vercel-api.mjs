import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const apiDir = path.resolve(rootDir, 'api');
const outFile = path.resolve(apiDir, 'index.mjs');

fs.mkdirSync(apiDir, { recursive: true });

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
