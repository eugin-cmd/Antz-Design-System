import { chromium } from 'playwright';
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport:{width:1440,height:900} });
await p.goto(process.argv[2],{waitUntil:'networkidle'}); await p.waitForTimeout(2000);
console.log(await p.evaluate(()=>{const r=document.querySelectorAll('[role=row]'); const t=r[1]||document.querySelector('tr:nth-child(2)'); return (r.length+' rows; ')+ (t? t.outerHTML.slice(0,1500):'none') + '\nLINKS:'+[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')).filter(h=>!h.startsWith('/bill-desk/')||h.split('/').length>4).slice(0,30).join(' ')}));
await b.close();
