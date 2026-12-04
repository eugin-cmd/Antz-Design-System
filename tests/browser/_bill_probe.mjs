import { chromium } from 'playwright';
const b = await chromium.launch({ channel: 'chrome' });
for (const [k,u] of [['d','https://antz-item-requests.pages.dev/Projects/Item-requests-v1/#/requests']]) {
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const r = await p.goto(u, { waitUntil: 'networkidle' }).catch(e=>({status:()=>String(e)}));
await p.waitForTimeout(2500);
const info = await p.evaluate(() => ({
  url: location.href, title: document.title, lm: document.lastModified,
  links: [...new Set([...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')))],
  buttons: [...document.querySelectorAll('button,[role=button],[role=tab]')].filter(e=>e.offsetParent).map(e => (e.innerText||e.getAttribute('aria-label')||'').trim().replace(/\s+/g,' ').slice(0,40)),
  text: document.body.innerText.slice(0, 2500),
  scripts: [...document.scripts].map(s=>s.src),
}));
console.log('=====',k, r.status?.(), JSON.stringify(info, null, 1));
await p.close();
}
await b.close();
