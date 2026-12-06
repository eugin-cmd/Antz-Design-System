// Bundles charts-docs/entry.tsx into the docs site's assets/charts.js (the live charts on the Charts pages, DD-033).
import { build } from 'esbuild';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(HERE, '../../../assets/charts.js');
await build({ entryPoints: [path.join(HERE, '../charts-docs/entry.tsx')], bundle: true, outfile: out, format: 'iife', jsx: 'automatic', minify: true,
  define: { 'process.env.NODE_ENV': '"production"' }, legalComments: 'eof', logLevel: 'warning' });
console.log(`✓ assets/charts.js (${Math.round(fs.statSync(out).size / 1024)} KB)`);
