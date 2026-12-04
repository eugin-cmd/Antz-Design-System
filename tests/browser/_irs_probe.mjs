import { chromium } from 'playwright';
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
await p.goto('https://antz-incident-report.pages.dev/irs/#/home', { waitUntil: 'networkidle' });
await p.waitForTimeout(2000);
const info = await p.evaluate(() => ({
  title: document.title,
  hashes: [...new Set([...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')))],
  buttons: [...document.querySelectorAll('button,[role=button],[onclick]')].filter(e=>e.offsetParent).map(e => (e.innerText||e.getAttribute('aria-label')||'').trim().slice(0,50)),
  text: document.body.innerText.slice(0, 1500),
}));
console.log(JSON.stringify(info, null, 1));
const scripts = await p.evaluate(() => [...document.scripts].map(s => s.src));
console.log(scripts);
await b.close();
