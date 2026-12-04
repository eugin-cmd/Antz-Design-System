import { chromium } from 'playwright';
const b=await chromium.launch({channel:'chrome'});
const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('https://lims-dashboard-eta.vercel.app/flows.html#lab',{waitUntil:'networkidle'});await p.waitForTimeout(1500);
const els=await p.evaluate(()=>[...document.querySelectorAll('a,button,[role=tab],[role=button],select,option,[data-state],[data-screen]')].map(e=>(e.tagName+'|'+(e.getAttribute('href')||e.getAttribute('data-state')||e.getAttribute('data-screen')||'')+'|'+(e.innerText||e.textContent||'').trim().replace(/\s+/g,' ').slice(0,50)+'|'+(e.className.toString?e.className.toString().slice(0,30):''))));
console.log([...new Set(els)].join('\n'));
await b.close();
