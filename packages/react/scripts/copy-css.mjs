// Copies the system's tokens.css and components.css into dist/, so the package ships the exact CSS its components
// render (same version, one install). Generated at build time; never edited by hand.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../..');
const VERSION = fs.readFileSync(path.join(ROOT, 'VERSION'), 'utf8').trim();
fs.mkdirSync(path.join(HERE, '../dist'), { recursive: true });
for (const f of ['tokens.css', 'components.css']) {
  fs.writeFileSync(path.join(HERE, '../dist', f), `/* Antz Design System ${VERSION} · ${f}, copied from the system for @eugin-cmd/antz-react. Do not edit. */\n` + fs.readFileSync(path.join(ROOT, f), 'utf8'));
}
// Type declaration for the CSS subpaths, so `import '@eugin-cmd/antz-react/tokens.css'` type-checks in any setup.
fs.writeFileSync(path.join(HERE, '../dist/css.d.ts'), '// Side-effect CSS import: no exports.\nexport {};\n');
console.log(`✓ dist/tokens.css and dist/components.css (${VERSION})`);
