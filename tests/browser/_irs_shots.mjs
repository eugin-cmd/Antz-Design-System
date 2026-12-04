import { chromium } from 'playwright';
const OUT = '../../references-private/designers/incident-report/shots/';
const BASE = 'https://antz-incident-report.pages.dev/irs/';
const b = await chromium.launch({ channel: 'chrome' });
const VP = { phone: { width: 390, height: 844 }, tablet: { width: 810, height: 1080 } };
async function page(dev, as = '') {
  const ctx = await b.newContext({ viewport: VP[dev] });
  const p = await ctx.newPage(); p.dev = dev;
  await p.goto(BASE + '?device=' + dev + (as ? '&as=' + as : '') + '#/list', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1200); return p;
}
async function shot(p, name, full = true) {
  await p.setViewportSize(VP[p.dev]); await p.waitForTimeout(300);
  if (full) {
    const extra = await p.evaluate(() => Math.max(0, ...[...document.querySelectorAll('.app-main,[data-keep]')].map(e => e.scrollHeight - e.clientHeight)));
    if (extra > 0) { await p.setViewportSize({ width: VP[p.dev].width, height: Math.min(VP[p.dev].height + extra, 9000) }); await p.waitForTimeout(500); }
  }
  await p.screenshot({ path: OUT + name });
  await p.setViewportSize(VP[p.dev]);
  const btns = await p.evaluate(() => [...document.querySelectorAll('[data-act]')].filter(e => e.offsetParent || getComputedStyle(e).position==='fixed').map(e => e.dataset.act + (e.dataset.arg ? '(' + e.dataset.arg + ')' : '') + ':' + (e.innerText || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 30)));
  console.log(name, '\n  ', [...new Set(btns)].slice(0, 60).join(' | '));
}
const go = async (p, h) => { await p.evaluate(h => location.hash = h, h); await p.waitForTimeout(900); };
const mode = process.argv[2];
if (mode === 'routes') {
  const p = await page('phone');
  for (const [h, n] of [['#/list','02-list-phone.png'],['#/dash','03-dash-phone.png'],['#/new','04-new-report-phone.png'],['#/new/2','05-new-report-p2-phone.png'],
    ['#/i/IR-26-0100','06-detail-investigation-phone.png'],['#/i/IR-26-0013','07-detail-capa-phone.png'],['#/i/IR-26-0009','08-detail-approval-critical-phone.png'],
    ['#/i/IR-26-0004','09-detail-closed-phone.png'],['#/i/IR-26-0100/inv','10-investigate-phone.png'],['#/dl','11-dash-list-phone.png']]) { await go(p, h); await shot(p, n); }
  const t = await page('tablet');
  for (const [h, n] of [['#/list','21-list-tablet.png'],['#/dash','22-dash-tablet.png'],['#/new','23-new-report-tablet.png'],['#/i/IR-26-0013','24-detail-split-tablet.png'],['#/i/IR-26-0100/inv','25-investigate-tablet.png']]) { await go(t, h); await shot(t, n); }
}
await b.close();
