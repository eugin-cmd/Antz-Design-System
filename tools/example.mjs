#!/usr/bin/env node
/* ==========================================================================
   Antz Design System · example prototype for the website
   Builds examples/pharmacy-prototype/ with the agent's own /systemprototype
   helper (new, screen), then fills its screens with the system's Pharmacy
   screens. The Design System Agent page embeds its preview.

     node tools/example.mjs          rebuild it, pinned to the latest published release
   ========================================================================== */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'examples', 'pharmacy-prototype');
const HELPER = path.join(ROOT, 'agent', 'scripts', 'antz.mjs');
const latest = JSON.parse(fs.readFileSync(path.join(ROOT, 'releases', 'index.json'), 'utf8')).latest;
const run = (...a) => execFileSync('node', [HELPER, ...a, '--source', ROOT, '--version', latest], { cwd: ROOT, stdio: 'pipe' }).toString();

// Each screen comes from a system screen page; devices as a designer would choose them.
const SCREENS = [
  { slug: 'home', title: 'Home', from: 'pages/screen-home-pharmacy.html', devices: 'mobile,tablet-p,tablet-l,desktop' },
  { slug: 'requests', title: 'Requests', from: 'pages/screen-pharmacy-requests.html', devices: 'mobile,tablet-p,desktop' },
];

if (!OUT.startsWith(path.join(ROOT, 'examples'))) throw new Error('unexpected output folder');
fs.rmSync(OUT, { recursive: true, force: true });
run('new', path.relative(ROOT, OUT), 'Pharmacy (example)');
// `new` makes a first screen, home.html, for every device; the list is rebuilt below.
const manifest = JSON.parse(fs.readFileSync(path.join(OUT, 'screens.json'), 'utf8'));
manifest.screens = [];
fs.writeFileSync(path.join(OUT, 'screens.json'), JSON.stringify(manifest, null, 2) + '\n');
fs.rmSync(path.join(OUT, 'screens', 'home.html'));

for (const sc of SCREENS) {
  run('screen', path.relative(ROOT, OUT), sc.slug, sc.title, '--devices', sc.devices);
  const file = path.join(OUT, 'screens', sc.slug + '.html');
  const tpl = fs.readFileSync(path.join(ROOT, sc.from), 'utf8').match(/<template>([\s\S]*?)<\/template>/)[1]
    .replace(/(src|href)="\.\.\/assets\//g, '$1="../../../assets/')       // pages/ → examples/<name>/screens/
    .replace(/href="(?!https?:|#|\.\.\/\.\.\/\.\.\/)[^"]*"/g, 'href="#"');  // links to other docs pages go nowhere in a prototype
  let html = fs.readFileSync(file, 'utf8');
  const start = html.indexOf('<div class="shell-host proto-host">\n') + '<div class="shell-host proto-host">\n'.length;
  const end = html.lastIndexOf('\n</div>\n</body>');
  html = html.slice(0, start) + tpl.trim() + html.slice(end);
  fs.writeFileSync(file, html);
}
fs.writeFileSync(path.join(OUT, 'README.md'), `# Pharmacy (example)\n\nThe example prototype shown on the Design System Agent page: made with /systemprototype (new, screen) and the system's Pharmacy screens, pinned to Antz Design System ${latest}. Rebuild with \`node tools/example.mjs\`.\n`);
console.log(`✓ examples/pharmacy-prototype: ${SCREENS.length} screens, pinned to ${latest}.`);
