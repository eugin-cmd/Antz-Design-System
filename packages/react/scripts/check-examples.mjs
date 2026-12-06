// Typechecks every React example on the docs chart pages against the chart components (DD-033), so the code the
// agent copies for teams always compiles. Runs in `npm run build`.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), PKG = path.join(HERE, '..'), DOCS = path.join(PKG, '../../docs-src');
const unescape = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, '&');
const names = fs.readFileSync(path.join(PKG, 'src/charts/index.ts'), 'utf8').matchAll(/export \{([^}]*)\}/g);
const exported = [...names].flatMap((m) => m[1].split(',').map((x) => x.trim()).filter((x) => x && !x.startsWith('type ') && /^[A-Z]/.test(x)));
const examples = fs.readdirSync(DOCS).filter((f) => /^chart.*\.html$/.test(f)).flatMap((f) => [...fs.readFileSync(path.join(DOCS, f), 'utf8').matchAll(/<summary>React<\/summary><pre><code>([\s\S]*?)<\/code><\/pre>/g)].map((m) => unescape(m[1])));
const dir = path.join(PKG, '.examples-check');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'examples.tsx'), `import { ${exported.join(', ')} } from '../src/charts';\nexport const all = [\n${examples.map((e) => `  (${e}),`).join('\n')}\n];\n`);
fs.writeFileSync(path.join(dir, 'tsconfig.json'), JSON.stringify({ extends: '../tsconfig.json', compilerOptions: { noEmit: true, rootDir: '..' }, include: ['examples.tsx'] }));
try { execFileSync(process.execPath, [path.join(PKG, 'node_modules/typescript/bin/tsc'), '-p', path.join(dir, 'tsconfig.json')], { stdio: 'inherit' }); }
catch { console.error('✗ A React chart example in docs-src does not compile.'); process.exit(1); }
finally { fs.rmSync(dir, { recursive: true, force: true }); }
console.log(`✓ ${examples.length} React chart examples compile`);
