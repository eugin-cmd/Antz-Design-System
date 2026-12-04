import { chromium } from 'playwright';
const OUT='../../references-private/designers/lims-dashboard/shots/';
const b=await chromium.launch({channel:'chrome'});
for (const [n,w,h] of [['01-home-desktop',1440,900],['02-home-tablet',1024,768],['03-home-phone',390,844]]){
const p=await b.newPage({viewport:{width:w,height:h}});
await p.goto('https://lims-dashboard-eta.vercel.app/',{waitUntil:'networkidle'});
await p.waitForTimeout(2000);
await p.screenshot({path:OUT+n+'.png',fullPage:true});
if(w===1440){
const els=await p.evaluate(()=>[...document.querySelectorAll('a,button,[role=tab],[role=button],select,[onclick]')].map(e=>(e.tagName+'|'+(e.getAttribute('href')||'')+'|'+(e.innerText||'').trim().replace(/\s+/g,' ').slice(0,40)+'|'+(e.getAttribute('aria-label')||'')+'|'+e.className.toString().slice(0,40))));
console.log(els.join('\n'));
console.log(await p.evaluate(()=>document.documentElement.scrollHeight));
}
await p.close();}
await b.close();
