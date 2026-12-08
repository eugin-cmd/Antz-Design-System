#!/usr/bin/env node
/* Antz Design System · guardrail self-test
   Proves the gates work: the token build passes, the bad fixture trips every
   automated rule, and the good fixture passes. Run: node tools/test.mjs */
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const node = (...a) => { try { return { code: 0, out: execFileSync('node', a, { cwd: ROOT, stdio: 'pipe' }).toString() }; } catch (e) { return { code: e.status, out: e.stdout.toString() + e.stderr.toString() }; } };
let fails = 0;
const ok = (cond, msg) => { console.log(`${cond ? '  ✓' : '  ✗'} ${msg}`); if (!cond) fails++; };

console.log('Antz guardrail self-test');
ok(node('tools/build.mjs', '--check').code === 0, 'token build and contrast gate pass');
ok(node('tools/icons.mjs', '--check').code === 0, 'ANTZ Rounded icons: sprite, UI icons and docs grid are up to date');
const bad = JSON.parse(node('tools/check.mjs', '--json', 'tools/fixtures/bad-prototype.html').out);
const hit = new Set(bad.findings.map((f) => f.rule));
for (const r of ['ANTZ-GRD-01', 'ANTZ-COL-03', 'ANTZ-COL-01', 'ANTZ-TYP-02', 'ANTZ-TYP-01', 'ANTZ-TYP-03', 'ANTZ-SPC-01', 'ANTZ-SHP-01', 'ANTZ-ELV-01', 'ANTZ-COL-02', 'ANTZ-TOK-01', 'ANTZ-TOK-02', 'ANTZ-MOT-01', 'ANTZ-A11Y-01', 'ANTZ-A11Y-02', 'ANTZ-A11Y-03', 'ANTZ-CMP-03'])
  ok(hit.has(r), `bad fixture trips ${r}`);
ok(node('tools/check.mjs', 'tools/fixtures/bad-prototype.html').code === 1, 'bad fixture fails the check (exit 1)');
const good = JSON.parse(node('tools/check.mjs', '--json', 'tools/fixtures/good-prototype.html').out);
ok(good.findings.length === 0, `good fixture passes (${good.findings.length} findings)`);
// Module screens (DD-037): a tab bar on a prototype screen listed for tablet landscape or desktop fails; a phone-only tab bar and the module side panel pass.
const nav = JSON.parse(node('tools/check.mjs', '--json', 'tools/fixtures/nav-prototype').out).findings;
ok(nav.length === 1 && nav[0].rule === 'ANTZ-NAV-01' && /rail\.html$/.test(nav[0].file), `tab bar on a desktop screen trips ANTZ-NAV-01; phone-only tab bar and the side panel pass (${nav.length} finding)`);
const modTpl = fs.readFileSync(path.join(ROOT, 'agent/templates/prototype/screen-module.html'), 'utf8');
ok(/class="modnav[^"]*"/.test(modTpl) && /data-modnav-fold/.test(modTpl) && !/class="tabbar"/.test(modTpl) && /screen-module\.html/.test(fs.readFileSync(path.join(ROOT, 'agent/scripts/antz.mjs'), 'utf8')), 'the prototype starter for desktop screens is the module home layout with the foldable side panel, and the helper uses it');
ok(/modnav__fold/.test(fs.readFileSync(path.join(ROOT, 'docs-src/module-bar.html'), 'utf8').split('<summary>Markup</summary>')[1] || ''), 'the module bar page gives the whole side panel markup to copy');
// Developer code (design agent): the checker reads MUI sx/style objects and React Native StyleSheet.
const js = (f) => { const r = JSON.parse(node('tools/check.mjs', '--json', f).out); return { n: r.findings.length, rules: new Set(r.findings.map((x) => x.rule)) }; };
const bm = js('tools/fixtures/bad-mui.tsx');
for (const r of ['ANTZ-COL-01', 'ANTZ-COL-03', 'ANTZ-TYP-01', 'ANTZ-TYP-02', 'ANTZ-TYP-03', 'ANTZ-SPC-01', 'ANTZ-SHP-01', 'ANTZ-ELV-01', 'ANTZ-MOT-01', 'ANTZ-DEP-01']) ok(bm.rules.has(r), `MUI fixture trips ${r}`);
const br = js('tools/fixtures/bad-rn.tsx');
for (const r of ['ANTZ-COL-01', 'ANTZ-TYP-01', 'ANTZ-TYP-02', 'ANTZ-TYP-03', 'ANTZ-SPC-01', 'ANTZ-SHP-01', 'ANTZ-ELV-01']) ok(br.rules.has(r), `React Native fixture trips ${r}`);
ok(js('tools/fixtures/good-mui.tsx').n === 0, 'good MUI fixture passes (theme values and tokens)');
ok(js('tools/fixtures/good-rn.tsx').n === 0, 'good React Native fixture passes (antzTheme values)');
ok(node('tools/check.mjs', 'tools/fixtures/bad-rn.tsx').code === 1 && node('tools/check.mjs', 'tools/fixtures/good-mui.tsx').code === 0, 'developer-code findings fail the check; deprecations alone warn');
// Design agent: the plugin is published from this repository, versioned with the system, with three skills.
const readJ = (f) => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8')); } catch { return null; } };
const VERSION_NOW = fs.readFileSync(path.join(ROOT, 'VERSION'), 'utf8').trim();
const mkt = readJ('.claude-plugin/marketplace.json'), plug = readJ('agent/.claude-plugin/plugin.json');
ok(mkt?.name === 'antz' && mkt.plugins?.some((p) => p.name === 'antz-design-system' && p.source === './agent'), 'marketplace "antz" lists the antz-design-system plugin from ./agent');
ok(plug?.name === 'antz-design-system' && plug.version === VERSION_NOW, `plugin.json is antz-design-system at the system version (${VERSION_NOW})`);
for (const sk of ['systemdesigner', 'systemauditor', 'openvisualguide', 'systemprototype']) {
  const md = (() => { try { return fs.readFileSync(path.join(ROOT, 'agent/skills', sk, 'SKILL.md'), 'utf8'); } catch { return ''; } })();
  ok(new RegExp('^---\\nname: ' + sk + '\\n').test(md) && /\ndescription: .{40,}/.test(md), `skill /${sk} exists with a name and a description`);
  ok(/\ndescription: '[^\n]*'\n/.test(md), `skill /${sk}: description is a quoted YAML string (a bare colon or quote would drop it)`);
}
ok(fs.existsSync(path.join(ROOT, 'agent/scripts/antz.mjs')), 'the shared helper lives in agent/scripts/antz.mjs');
// /systemauditor: read-only, graded, names the version; code-only audits say rendered checks did not run.
const aud = (f) => { try { return JSON.parse(execFileSync('node', ['agent/scripts/antz.mjs', 'audit', f, '--version', 'working', '--json'], { cwd: ROOT, stdio: 'pipe' }).toString()); } catch (e) { return null; } };
const ab = aud('tools/fixtures/bad-rn.tsx'), ag = aud('tools/fixtures/good-rn.tsx');
ok(ab?.verdict === 'Not compliant' && ab.findings.some((x) => x.rule === 'ANTZ-ELV-01' && x.cat === 'C') && ab.findings.some((x) => x.rule === 'ANTZ-COL-01' && x.cat === 'B'), 'auditor grades a bad React Native file: critical colours, major elevation');
ok(ag && ag.findings.length === 0 && ag.notRan.some((x) => /Rendered checks: not run/.test(x)) && ag.version === 'working', 'auditor finds nothing in a good file and says rendered checks did not run');
// Governance: the owner reviews every file; rulesets protect main and the release tags.
const owners = (() => { try { return fs.readFileSync(path.join(ROOT, '.github/CODEOWNERS'), 'utf8'); } catch { return ''; } })();
ok(/^\*\s+@eugin-cmd/m.test(owners) && ['/tokens/', '/components.css', '/governance/', '/agent/', '/releases/'].every((p) => owners.includes(p)), 'CODEOWNERS: the System Owner owns every file, critical paths listed');
const rsMain = readJ('.github/rulesets/main.json'), rsTags = readJ('.github/rulesets/release-tags.json');
ok(rsMain?.rules?.some((r) => r.type === 'pull_request' && r.parameters.require_code_owner_review) && rsMain.rules.some((r) => r.type === 'non_fast_forward') && rsTags?.target === 'tag' && ['update', 'deletion'].every((t) => rsTags.rules.some((r) => r.type === t)), 'rulesets: main needs code-owner review and no force-push; v* tags never move or disappear');
const old = (() => { try { return JSON.parse(execFileSync('node', ['agent/scripts/antz.mjs', 'audit', 'tools/fixtures/bad-rn.tsx', '--version', '1.2.0-beta.7', '--json'], { cwd: ROOT, stdio: 'pipe' }).toString()); } catch { return null; } })();
ok(old && old.verdict !== 'Compliant' && old.notRan.some((x) => /can't read them/.test(x)), 'auditor never calls code "compliant" when the release checker could not read its styles');
// Review fixes (design agent)
const forms = JSON.parse(node('tools/check.mjs', '--json', 'tools/fixtures/bad-mui-forms.tsx').out).findings.map((x) => x.snippet + ' ' + x.msg).join('\n');
for (const [what, re] of [['styled(Box)(({ theme }) => …)', /#FF0000/], ['styled(Box) template', /#BB0000/], ['sx array, later element', /#AA0000/], ['style array, later element', /#0000FF/], ['style array after an indexed item', /margin-top: 7px/]])
  ok(re.test(forms), `checker reads ${what}`);
ok(/MUI spacing gap: 3\.5 \(28px/.test(forms) && /MUI borderRadius: 2/.test(forms), 'MUI gap and borderRadius numbers are reported in MUI units');
const old7 = (() => { const r = (() => { try { return { out: execFileSync('node', ['agent/scripts/antz.mjs', 'check', 'tools/fixtures/bad-mui.tsx', '--version', '1.2.0-beta.7'], { cwd: ROOT, stdio: 'pipe' }).toString() }; } catch (e) { return { out: (e.stdout || '').toString() + (e.stderr || '').toString() }; } })(); return r.out; })();
ok(/could not read/.test(old7), 'check warns when the release checker could not read MUI or React Native styles');
ok(ag?.verdict !== 'Compliant' && /not fully checked/i.test(ag?.verdict || ''), 'audit is "not fully checked" when the rendered checks did not run');
// MUI spacing scale: 8px unit; numbers that land on an Antz space step pass, others are flagged with the nearest step.
const muiSrc = fs.readFileSync(path.join(ROOT, 'dist/mui/antz-mui-theme.js'), 'utf8');
ok(/"spacing": 8/.test(muiSrc) && /export const antzSpacing = /.test(muiSrc) && /"2": "--space-4"/.test(muiSrc) && /"0\.25": "--space-0-5"/.test(muiSrc), 'MUI theme sets spacing 8 and exports antzSpacing (factor → Antz space token)');
const bmF = JSON.parse(node('tools/check.mjs', '--json', 'tools/fixtures/bad-mui.tsx').out).findings;
ok(bmF.some((x) => /MUI spacing p: 3\.5 \(28px\).*nearest Antz step: p: 3/.test(x.msg)), 'off-scale MUI spacing names the nearest Antz step');
// /systemprototype: start a prototype, add a screen, pass the check, serve the preview (never shares in tests).
{
  const os = await import('node:os');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'antz-proto-')), dir = path.join(tmp, 'proto');
  const H = path.join(ROOT, 'agent/scripts/antz.mjs'), v = JSON.parse(fs.readFileSync(path.join(ROOT, 'releases/index.json'), 'utf8')).latest;
  const run = (...a) => { try { return { code: 0, out: execFileSync('node', [H, ...a, '--source', ROOT, '--version', v], { cwd: tmp, stdio: 'pipe' }).toString() }; } catch (e) { return { code: e.status, out: (e.stdout || '').toString() + (e.stderr || '').toString() }; } };
  const made = run('new', dir, 'Test prototype');
  const added = run('screen', dir, 'requests', 'Requests', '--devices', 'mobile,tablet-p');
  const man = (() => { try { return JSON.parse(fs.readFileSync(path.join(dir, 'screens.json'), 'utf8')); } catch { return null; } })();
  const home = (() => { try { return fs.readFileSync(path.join(dir, 'screens/home.html'), 'utf8'); } catch { return ''; } })();
  ok(made.code === 0 && added.code === 0 && man?.designSystem === v && man.screens.length === 2 && man.screens[1].devices.join() === 'mobile,tablet-p', 'prototype: new and screen build the folder and the screen list');
  ok(new RegExp('releases/v' + v.replace(/\./g, '\\.') + '/tokens\\.css').test(home) && /<symbol id="i-/.test(home) && !/\{\{[A-Z]+\}\}/.test(home + fs.readFileSync(path.join(dir, 'index.html'), 'utf8')), 'prototype: screens link the pinned release, carry the icons, no placeholders left');
  ok(node('tools/check.mjs', dir).code === 0, 'prototype: a new prototype passes the guardrails');
  // A plugin installed from an older tag warns on every command, unprompted; the latest one, and a deliberate pin, stay quiet.
  {
    const order = JSON.parse(fs.readFileSync(path.join(ROOT, 'releases/index.json'), 'utf8')).versions.map((x) => x.version), older = order[order.indexOf(v) + 1];
    const plug = (ver) => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'antz-plug-')); fs.mkdirSync(path.join(d, 'scripts')); fs.mkdirSync(path.join(d, '.claude-plugin'));
      for (const f of ['antz.mjs', 'browser.mjs']) fs.copyFileSync(path.join(ROOT, 'agent/scripts', f), path.join(d, 'scripts', f));
      fs.writeFileSync(path.join(d, '.claude-plugin/plugin.json'), JSON.stringify({ name: 'antz-design-system', version: ver })); return path.join(d, 'scripts/antz.mjs'); };
    const err = (h, ...a) => spawnSync(process.execPath, [h, ...a, '--source', ROOT], { cwd: tmp, encoding: 'utf8' }).stderr || '';
    const oldH = plug(older), newH = plug(v);
    ok(new RegExp('Behind the latest release[^\\n]*' + older.replace(/\./g, '\\.') + '[^\\n]*' + v.replace(/\./g, '\\.')).test(err(oldH, 'components')) && /marketplace add eugin-cmd\/Antz-Design-System#v/.test(err(oldH, 'info')), 'an agent behind the latest release says so on every command, with the upgrade commands');
    ok(!/Behind the latest/.test(err(newH, 'components')) && !/Behind the latest/.test(err(oldH, 'components', '--version', older)), 'the latest agent, and a version pinned on purpose, stay quiet');
  }
  ok(run('new', dir).code !== 0, 'prototype: new refuses to overwrite a folder that has files');
  const { spawn } = await import('node:child_process');
  const srv = spawn('node', [H, 'preview', dir, '--port', '0', '--source', ROOT, '--version', v], { cwd: tmp });
  const url = await new Promise((res) => { let buf = ''; srv.stdout.on('data', (d) => { buf += d; const m = buf.match(/http:\/\/127\.0\.0\.1:\d+\//); if (m) res(m[0]); }); setTimeout(() => res(null), 8000); });
  const codes = url ? await Promise.all(['', 'screens.json', 'screens/home.html', '../package.json'].map((p) => fetch(url + p).then((r) => r.status).catch(() => 0))) : [];
  srv.kill();
  ok(url && codes.slice(0, 3).every((c) => c === 200) && codes[3] === 404, 'prototype: preview serves the folder (and nothing outside it)');
  fs.rmSync(tmp, { recursive: true, force: true });
}
// DD-009: the tag chip and the priority picker share one priority scale, on status tokens.
const css = fs.readFileSync(path.join(ROOT, 'components.css'), 'utf8');
const rule = (sel) => (css.match(new RegExp('^' + sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\{([^}]*)\\}', 'm')) || [])[1] || '';
for (const [mod, fam] of [['normal', 'info'], ['high', 'caution'], ['critical', 'danger']])
  ok(rule(`.tag-chip--${mod}`).includes(`--color-${fam}-bg`) && rule(`.tag-chip--${mod}`).includes(`--color-${fam}-text`), `tag chip ${mod} uses the ${fam} tokens`);
ok(/--color-neutral-bg/.test(rule('.tag-chip')), 'tag chip without a priority is neutral');
ok(rule('.priority__opt--high').includes('--color-caution-'), 'priority picker High is amber (caution), same scale as tag chips');
ok(/\.priority__opt--critical\b/.test(css) && /\.priority__opt--emergency\b/.test(css), 'priority picker has Critical, and keeps --emergency as an alias (shipped in beta.6)');
// DD-009 review fixes: focus shows inside the clipped private shape; +N reads on any photo and says what it shows.
ok(/inset 0 0 0 var\(--focus-ring-width\) var\(--color-focus\)/.test(rule('.tag-chip--private:focus-visible')), 'private tag chip focus ring is drawn inside its clip-path');
ok(/background:\s*var\(--color-surface\)/.test(rule('.tag-strip__more')), '+N in the tag strip has an opaque background, so its contrast never depends on the photo');
const tagsPage = fs.readFileSync(path.join(ROOT, 'pages', 'tags.html'), 'utf8');
const more = (tagsPage.match(/<button class="tag-strip__more"[^>]*>.*?<\/button>/) || [''])[0];
ok(!!more && !/aria-label=/.test(more) && /\+5/.test(more) && /sr-only/.test(more), '+N keeps "+5" in its accessible name (no aria-label override)');
// DD-009 mobile: the opt-in bottom sheet rises from the bottom on phones, in the viewport and in a shell frame.
ok(/@media \(max-width: 599px\) \{[^}]*\.drawer--bottom[^}]*\}/.test(css) && /@container shell \(max-width: 599\.98px\) \{[^}]*\.drawer--bottom/.test(css) && /@keyframes ds-sheet-up/.test(css), 'drawer--bottom is a bottom sheet under 600px (viewport and shell container)');
// DD-009: React Native gets the same tag chip colours as the web, in every scheme.
const rnSrc = fs.readFileSync(path.join(ROOT, 'dist', 'react-native', 'antz-theme.js'), 'utf8');
const rnTheme = JSON.parse(rnSrc.slice(rnSrc.indexOf('{'), rnSrc.lastIndexOf('}') + 1));
const lightTokens = JSON.parse(fs.readFileSync(path.join(ROOT, 'colors.json'), 'utf8')).light;
const tc = rnTheme.roles?.light?.tagChip;
ok(!!tc && ['none', 'normal', 'high', 'critical'].every((k) => tc[k]?.bg && tc[k]?.text), 'RN theme has tag chip roles: none, normal, high, critical');
ok(tc?.high?.bg === lightTokens['color-caution-bg'].$value && tc?.critical?.text === lightTokens['color-danger-text'].$value, 'RN tag chip High is caution and Critical is danger, as on the web');
// The website's Design System Agent page: the guide PDF and the example prototype are current and real.
{
  const VER = fs.readFileSync(path.join(ROOT, 'VERSION'), 'utf8').trim();
  const gj = path.join(ROOT, 'assets', 'downloads', 'agent-guide.json');
  const g = fs.existsSync(gj) ? JSON.parse(fs.readFileSync(gj, 'utf8')) : {};
  ok(g.version === VER && fs.existsSync(path.join(ROOT, 'assets', 'downloads', g.pdf || '-')), `agent guide PDF is built for ${VER} (run node tools/guide.mjs)`);
  const ex = path.join(ROOT, 'examples', 'pharmacy-prototype');
  const exm = fs.existsSync(path.join(ex, 'screens.json')) ? JSON.parse(fs.readFileSync(path.join(ex, 'screens.json'), 'utf8')) : { screens: [] };
  ok(exm.screens.length >= 2 && exm.screens.every((sc) => fs.existsSync(path.join(ex, sc.file || '-'))), 'example prototype has its screens (run node tools/example.mjs)');
  const agentPage = fs.existsSync(path.join(ROOT, 'pages', 'agent.html')) ? fs.readFileSync(path.join(ROOT, 'pages', 'agent.html'), 'utf8') : '';
  ok(agentPage.includes('../examples/pharmacy-prototype/') && agentPage.includes('agent-guide.pdf') && agentPage.includes(`#v${VER}`), 'Design System Agent page embeds the example, links the guide and pins install to VERSION');
  const copyIds = [...agentPage.matchAll(/data-copy="([^"]+)"/g)].map((m) => m[1]);
  ok(copyIds.length > 0 && copyIds.every((id) => (agentPage.match(new RegExp(`id="${id}"`, 'g')) || []).length === 1 && new RegExp(`<pre id="${id}"`).test(agentPage)), 'every copy button targets one unique <pre> (not a section with the same id)');
  ok(/'examples'/.test(fs.readFileSync(path.join(ROOT, 'tools', 'release.mjs'), 'utf8')), 'releases include the example prototype');
}
// The default check covers the system's files, every reference screen and the example prototype, and they pass.
{
  const r = JSON.parse(node('tools/check.mjs', '--json').out);
  const screens = fs.readdirSync(path.join(ROOT, 'pages')).filter((n) => /^screen-.+\.html$/.test(n));
  const src = fs.readFileSync(path.join(ROOT, 'tools', 'check.mjs'), 'utf8');
  const hasAll = r.files >= screens.length + 3 && /defaultTargets = \(\) =>[\s\S]*?'examples'/.test(src) && /screen-\.\+\\\.html/.test(src);
  ok(hasAll && r.findings.length === 0 && node('tools/check.mjs').code === 0, `default check covers components, ${screens.length} screens and the example prototype, with 0 findings`);
}
// Component inventory: every block in components.css is listed once, with a valid level and status, and nothing listed is gone.
{
  const inv = JSON.parse(fs.readFileSync(path.join(ROOT, 'governance', 'components.json'), 'utf8'));
  const css = fs.readFileSync(path.join(ROOT, 'components.css'), 'utf8');
  const blocks = new Set([...css.matchAll(/^\s*\.([a-z][a-z0-9-]*)/gm)].map((m) => m[1]).filter((b) => !b.includes('--') && !b.includes('__')));
  const listed = inv.components.map((c) => c.block);
  const missing = [...blocks].filter((b) => !listed.includes(b));
  const gone = listed.filter((b) => !blocks.has(b));
  const dupes = listed.filter((b, i) => listed.indexOf(b) !== i);
  ok(!missing.length && !gone.length && !dupes.length, `inventory lists every components.css block once (${blocks.size})` + (missing.length ? ` · missing: ${missing.join(', ')}` : '') + (gone.length ? ` · gone: ${gone.join(', ')}` : '') + (dupes.length ? ` · twice: ${dupes.join(', ')}` : ''));
  const bad = inv.components.filter((c) => !inv.levels.includes(c.level) || !inv.statuses.includes(c.status) || !c.family
    || (c.spec && !fs.existsSync(path.join(ROOT, c.spec))) || (c.spec_draft && !fs.existsSync(path.join(ROOT, c.spec_draft))) || (c.docs && !fs.existsSync(path.join(ROOT, c.docs))) || ((c.status === 'stable') !== !!c.spec));
  ok(!bad.length, 'inventory entries have a level, family and status; spec and docs links exist; only specified blocks are stable' + (bad.length ? ` · check: ${bad.map((c) => c.block).join(', ')}` : ''));
}
// Spec parity: every .btn--* modifier in components.css is in the button spec's Variants section, and the reverse.
{
  const css = fs.readFileSync(path.join(ROOT, 'components.css'), 'utf8');
  const spec = fs.readFileSync(path.join(ROOT, 'specs', 'components', 'button.md'), 'utf8');
  const section = spec.slice(spec.indexOf('## Variants'), spec.indexOf('## Properties'));
  const inCss = new Set([...css.matchAll(/\.btn--([a-z][a-z0-9-]*)/g)].map((m) => m[1]));
  const inSpec = new Set([...section.matchAll(/`\.btn--([a-z][a-z0-9-]*)`/g)].map((m) => m[1]));
  const notSpecified = [...inCss].filter((v) => !inSpec.has(v));
  const notBuilt = [...inSpec].filter((v) => !inCss.has(v));
  ok(inCss.size > 0 && !notSpecified.length && !notBuilt.length, `button spec and CSS list the same ${inCss.size} modifiers` + (notSpecified.length ? ` · not in the spec: ${notSpecified.join(', ')}` : '') + (notBuilt.length ? ` · not in the CSS: ${notBuilt.join(', ')}` : ''));
  ok(!/^\.btn:active \{ transform: scale\(\.98\)/m.test(css) && (css.match(/^\.btn \{ transition:/gm) || []).length === 1, 'button motion is defined once (the motion section), not three ways');
}
// No hard-coded hex colours in the system's CSS (comments aside): everything goes through tokens.
{
  const css = fs.readFileSync(path.join(ROOT, 'components.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const hex = css.match(/#[0-9a-fA-F]{3,8}\b/g) || [];
  ok(!hex.length, 'components.css has no hex colours outside comments' + (hex.length ? ` · found: ${hex.join(', ')}` : ''));
}
// Docs-site helpers (device frames, demo cells) stay in assets/site.css, out of the product stylesheet.
ok(!/\.(device|demo-)[a-z_-]*/.test(fs.readFileSync(path.join(ROOT, 'components.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')), 'components.css has no docs-site helpers (.device*, .demo-*)');
// Deprecated classes are reported where they are used as classes, never in prose ("Stat figures").
{
  const tmp = path.join(os.tmpdir(), `antz-dep-${process.pid}.html`);
  fs.writeFileSync(tmp, '<p>Stat figures and glass chips</p>\n<div class="card figures">x</div>\n<style>.glass-chip { color: inherit; }</style>\n');
  const r = JSON.parse(node('tools/check.mjs', '--json', tmp).out); fs.unlinkSync(tmp);
  const lines = r.findings.filter((f) => f.rule === 'ANTZ-DEP-01').map((f) => f.line).sort();
  ok(lines.join() === '2,3', 'deprecated classes are flagged in class attributes and selectors, not in prose');
}
// The agent's instructions know the current system: Style 7, the React package, Hero, Stat and the workflow states.
{
  const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
  const designer = read('agent/skills/systemdesigner/SKILL.md'), platforms = read('agent/skills/systemdesigner/references/platforms.md');
  ok(/DD-010/.test(designer) && /\.hero/.test(designer) && /stat-group/.test(designer) && /workflow state/.test(designer) && /@antz\/react/.test(designer), 'agent instructions name Style 7 (DD-010), the Hero, Stat group, workflow states and @antz/react');
  const pkg = JSON.parse(read('packages/react/package.json'));
  const exported = [...read('packages/react/src/index.ts').matchAll(/export \{ ([A-Z]\w+)/g)].map((m) => m[1]);
  ok(platforms.includes(pkg.name) && exported.every((n) => platforms.includes('`' + n + '`')), `the platform guide lists every React component the package exports (${exported.length})`);
  const out = node('agent/scripts/antz.mjs', 'classes', 'figures').out;
  ok(/figures is deprecated: use stat-group/.test(out) && !/^\.figures\b/m.test(out), 'the helper hides deprecated classes from searches and names their replacement');
}
// TD-004: what ships stays dependency-free; development tools are pinned and never released.
{
  const rootPkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  ok(!rootPkg.dependencies && !rootPkg.devDependencies && !rootPkg.peerDependencies, 'TD-004: the published package.json has no dependencies');
  const bt = path.join(ROOT, 'tests', 'browser', 'package.json');
  const btPkg = fs.existsSync(bt) ? JSON.parse(fs.readFileSync(bt, 'utf8')) : {};
  const deps = { ...(btPkg.dependencies || {}), ...(btPkg.devDependencies || {}) };
  ok(btPkg.private === true && Object.keys(deps).length > 0 && Object.values(deps).every((v) => /^\d+\.\d+\.\d+$/.test(v)) && fs.existsSync(path.join(ROOT, 'tests', 'browser', 'package-lock.json')), 'TD-004: browser-test dependencies are private, pinned to exact versions and locked');
  const inc = (fs.readFileSync(path.join(ROOT, 'tools', 'release.mjs'), 'utf8').match(/const INCLUDE = \[([^\]]*)\]/) || [])[1] || '';
  ok(inc && !/'tests'|'node_modules'|'packages'/.test(inc), 'TD-004: releases never include tests/, packages/ or node_modules');
  const rp = path.join(ROOT, 'packages', 'react', 'package.json');
  const rPkg = fs.existsSync(rp) ? JSON.parse(fs.readFileSync(rp, 'utf8')) : {};
  ok(Object.values(rPkg.devDependencies || {}).every((v) => /^\d+\.\d+\.\d+$/.test(v)) && fs.existsSync(path.join(ROOT, 'packages', 'react', 'package-lock.json')) && rPkg.peerDependencies?.react && !rPkg.dependencies, 'TD-004: the React package pins its tools exactly, is locked, and only asks products for react');
  const VERSION = fs.readFileSync(path.join(ROOT, 'VERSION'), 'utf8').trim();
  ok(rPkg.name === '@eugin-cmd/antz-react' && rPkg.version === VERSION && rPkg.publishConfig?.registry === 'https://npm.pkg.github.com' && rPkg.repository?.directory === 'packages/react'
    && JSON.stringify(rPkg.files) === '["dist","README.md"]' && rPkg.exports?.['./tokens.css'] && rPkg.exports?.['./components.css'], `TD-005: the React package publishes to GitHub Packages at the system version (${VERSION}) with its CSS`);
  const wf = path.join(ROOT, '.github', 'workflows', 'publish-react.yml');
  const wft = fs.existsSync(wf) ? fs.readFileSync(wf, 'utf8') : '';
  ok(/tags: \['v\*'\]/.test(wft) && /packages: write/.test(wft) && /secrets\.GITHUB_TOKEN/.test(wft) && /tools\/test\.mjs/.test(wft), 'TD-005: the publish workflow runs on release tags, with the gates first and only GitHub\'s own token');
  // The agent runs tools/check.mjs from a cache holding only tools/, governance/ and dist/ (no pages/): it must still check named files.
  {
    const cache = fs.mkdtempSync(path.join(os.tmpdir(), 'antz-agent-cache-'));
    for (const d of ['tools', 'governance', 'dist']) fs.cpSync(path.join(ROOT, d), path.join(cache, d), { recursive: true });
    const fx = path.join(cache, 'fixture.css'); fs.writeFileSync(fx, '.x { color: #1E3A8A; }\n');
    const r = spawnSync(process.execPath, [path.join(cache, 'tools', 'check.mjs'), fx], { encoding: 'utf8' });
    ok(r.status === 1 && !/ENOENT/.test(r.stderr) && /1E3A8A/i.test(r.stdout), 'the agent can check named files from a cache with no pages/ (it finds the raw colour instead of crashing)');
    fs.rmSync(cache, { recursive: true, force: true });
  }
  {
    const assetV = crypto.createHash('sha256').update(['tokens.css', 'components.css', 'components.js', 'assets/site.css', 'assets/site.js', 'assets/screens.js']
      .map((f) => { try { return fs.readFileSync(path.join(ROOT, f)); } catch { return ''; } }).join('')).digest('hex').slice(0, 10);
    const stale = fs.readdirSync(path.join(ROOT, 'pages')).filter((f) => f.endsWith('.html') && !fs.readFileSync(path.join(ROOT, 'pages', f), 'utf8').includes(`components.css?v=${assetV}`));
    ok(stale.length === 0, `every docs page links the current assets (?v=${assetV}), so browsers fetch new CSS after a deploy${stale.length ? ' (stale: ' + stale.length + ' pages; run node tools/docs.mjs)' : ''}`);
  }
  // DD-033: the agent can build charts. It lists the Charts pages, its starter loads the chart script for prototypes,
  // and every live chart on a chart page has a React example and a Prototype (HTML) example the agent can copy.
  {
    const helper = path.join(ROOT, 'agent', 'scripts', 'antz.mjs');
    const list = spawnSync(process.execPath, [helper, '--source', ROOT, '--version', 'working', 'components'], { encoding: 'utf8' }).stdout || '';
    const starter = spawnSync(process.execPath, [helper, '--source', ROOT, '--version', 'working', 'starter'], { encoding: 'utf8' }).stdout || '';
    const chartPages = fs.readdirSync(path.join(ROOT, 'docs-src')).filter((f) => /^chart.*\.html$/.test(f));
    const unexampled = chartPages.filter((f) => { const s = fs.readFileSync(path.join(ROOT, 'docs-src', f), 'utf8'); const live = (s.split('<!--usage-->')[0].match(/data-chart='/g) || []).length, sparks = (s.split('<!--usage-->')[0].match(/&quot;type&quot;: &quot;sparkline&quot;/g) || []).length; const react = (s.match(/<summary>React<\/summary>/g) || []).length, protoEx = (s.match(/<summary>Prototype \(HTML\)<\/summary>/g) || []).length; return react !== protoEx || react < live - Math.max(0, sparks - 1); });
    ok(/\nCharts\n/.test(list) && list.includes('chart-flow'), 'the agent lists the Charts pages (node antz.mjs components)');
    ok(starter.includes('/assets/charts.js'), 'the agent starter offers the chart script for prototype screens');
    ok(chartPages.length >= 11 && unexampled.length === 0, `every chart on the chart pages has a React and a Prototype example for the agent${unexampled.length ? ' (missing: ' + unexampled.join(', ') + ')' : ''}`);
  }
  const navHrefs = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'pages', '_nav.json'), 'utf8')).groups.flatMap((g) => g.links.map((l) => l.href)));
  const offNav = fs.readdirSync(path.join(ROOT, 'pages')).filter((f) => f.endsWith('.html') && !navHrefs.has(f));
  ok(offNav.length === 0, `every docs page is in pages/_nav.json, so the sidebar and the agent's component list reach it${offNav.length ? ' (missing: ' + offNav.join(', ') + ')' : ''}`);
  const dev = fs.readFileSync(path.join(ROOT, 'pages', 'developers.html'), 'utf8');
  ok(dev.includes(`@eugin-cmd/antz-react@${VERSION}`), 'the Developers page installs the React package at the current version');
  const icons = fs.existsSync(path.join(ROOT, 'packages', 'react', 'src', 'icons.ts')) ? fs.readFileSync(path.join(ROOT, 'packages', 'react', 'src', 'icons.ts'), 'utf8') : '';
  const uiIcons = [...fs.readFileSync(path.join(ROOT, 'assets', 'site.js'), 'utf8').matchAll(/symbol id=\\"i-([a-z0-9-]+)\\"/g)].map((m) => m[1]);
  ok(uiIcons.length > 0 && uiIcons.every((n) => icons.includes(`"${n}"`)), `React icons match the system's ${uiIcons.length} UI icons (run: cd packages/react && npm run icons)`);
}
console.log(fails ? `\n✗ ${fails} self-test failure(s)` : '\n✓ All guardrail self-tests pass.');
process.exit(fails ? 1 : 0);
