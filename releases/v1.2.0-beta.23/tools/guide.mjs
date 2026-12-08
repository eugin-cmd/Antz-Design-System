#!/usr/bin/env node
/* ==========================================================================
   Antz Design System · the agent guide PDF (needs Chrome or Chromium)
   Renders docs/guide/agent-guide.html and module-guide.html, with the current VERSION and date, to
   assets/downloads/antz-design-system-{agent,module}-guide.pdf for the Downloads page.
   The self-tests fail until the PDF matches VERSION, so rebuild it each release.

     node tools/guide.mjs
   ========================================================================== */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { findChrome } from '../agent/scripts/browser.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VERSION = fs.readFileSync(path.join(ROOT, 'VERSION'), 'utf8').trim();
const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
// Two guides share the page styles: how to use the agent, and building a module's screens step by step (for designers).
const GUIDES = [['agent-guide.html', 'antz-design-system-agent-guide.pdf'], ['module-guide.html', 'antz-design-system-module-guide.pdf']];
const os = await import('node:os');
for (const [page, pdf] of GUIDES) {
  const src = fs.readFileSync(path.join(ROOT, 'docs/guide', page), 'utf8').replaceAll('{{VERSION}}', VERSION).replaceAll('{{DATE}}', date);
  const tmp = path.join(ROOT, 'docs/guide/.' + page.replace('.html', '.build.html'));
  const out = path.join(ROOT, 'assets/downloads', pdf);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(tmp, src);
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'antz-guide-'));
  try {
    execFileSync(findChrome(), ['--headless=new', '--disable-gpu', '--allow-file-access-from-files', `--user-data-dir=${prof}`, '--no-pdf-header-footer', '--virtual-time-budget=6000', `--print-to-pdf=${out}`, 'file://' + tmp], { stdio: 'ignore' });
  } finally { fs.rmSync(tmp, { force: true }); fs.rmSync(prof, { recursive: true, force: true }); }
  console.log(`✓ assets/downloads/${pdf} (Antz Design System ${VERSION}, ${Math.round(fs.statSync(out).size / 1024)} KB)`);
}
fs.writeFileSync(path.join(ROOT, 'assets/downloads/agent-guide.json'), JSON.stringify({ version: VERSION, date, pdf: 'antz-design-system-agent-guide.pdf' }, null, 2) + '\n');
