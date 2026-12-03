// Bundles playground/main.tsx into playground/bundle.js (open playground/index.html in a browser; no server needed).
import { build } from 'esbuild';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
await build({ entryPoints: [path.join(HERE, '../playground/main.tsx')], bundle: true, outfile: path.join(HERE, '../playground/bundle.js'),
  format: 'iife', jsx: 'automatic', minify: true, define: { 'process.env.NODE_ENV': '"production"' }, logLevel: 'warning' });
console.log('✓ playground/bundle.js');
