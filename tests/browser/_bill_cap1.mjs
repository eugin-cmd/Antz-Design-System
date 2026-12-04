import { chromium } from 'playwright';
const OUT='../../references-private/designers/bill-desk/shots/';
const b = await chromium.launch({ channel: 'chrome' });
const apps={a:'https://billdesk-v2.pages.dev',b:'https://procurement-billdesk.vercel.app'};
const vps={desktop:[1440,900],tablet:[1024,768],phone:[390,844]};
const log={};
for (const [k,base] of Object.entries(apps)) {
  let i=1;
  for (const [n,[w,h]] of Object.entries(vps)) {
    const p = await b.newPage({ viewport:{width:w,height:h} });
    await p.goto(base+'/bill-desk/', { waitUntil:'networkidle' }); await p.waitForTimeout(2000);
    await p.screenshot({ path: OUT+`${k}-0${i++}-landing-${n}.png`, fullPage:true });
    await p.close();
  }
  // crawl: nav links + tabs
  const p = await b.newPage({ viewport:{width:1440,height:900} });
  const seen=new Set(); const queue=['/bill-desk/'];
  log[k]=[];
  while(queue.length && seen.size<30){
    const path=queue.shift(); if(seen.has(path)) continue; seen.add(path);
    await p.goto(base+path,{waitUntil:'networkidle'}).catch(()=>{}); await p.waitForTimeout(1500);
    const cur=new URL(p.url()).pathname+new URL(p.url()).search;
    const links=await p.evaluate(()=>[...new Set([...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')).filter(h=>h.startsWith('/bill-desk')))]);
    const tabs=await p.evaluate(()=>[...document.querySelectorAll('[role=tab]')].map(t=>t.innerText.trim()));
    const btns=await p.evaluate(()=>[...document.querySelectorAll('button')].filter(e=>e.offsetParent).map(e=>(e.innerText||e.getAttribute('aria-label')||'').trim().replace(/\s+/g,' ').slice(0,30)));
    log[k].push({path,cur,tabs,btns:btns.slice(0,30),links});
    for(const l of links) if(!seen.has(l)) queue.push(l);
  }
  await p.close();
}
console.log(JSON.stringify(log,null,1));
await b.close();
