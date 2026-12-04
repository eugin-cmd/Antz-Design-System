import { chromium } from 'playwright';
const OUT='../../references-private/designers/medical-flow/shots/';
const b=await chromium.launch({channel:'chrome'});
const base='https://antz-medical-flow-ipad.vercel.app/flow/ipad/';
let n=1;
for (const app of ['app_1','app_2','app_3']) {
  for (const [w,h,tag] of [[1180,820,'land'],[820,1180,'port'],[390,844,'phone']]) {
    const p=await b.newPage({viewport:{width:w,height:h}});
    await p.goto(base+app+'.html',{waitUntil:'networkidle'}); await p.waitForTimeout(1500);
    const f=String(n++).padStart(2,'0')+`-${app}-${tag}.png`;
    await p.screenshot({path:OUT+f,fullPage:true});
    if(tag==='land'){
      const info=await p.evaluate(()=>({title:document.title,
        clickables:[...document.querySelectorAll('a,button,[onclick],[role=tab],[data-screen],[data-target]')].map(e=>(e.tagName+' '+(e.getAttribute('href')||e.getAttribute('onclick')||e.dataset.screen||e.dataset.target||'')+' | '+e.innerText.trim().replace(/\s+/g,' ').slice(0,40))).slice(0,120),
        text:document.body.innerText.slice(0,1500)}));
      console.log('=== '+app, JSON.stringify(info,null,1));
    }
    await p.close();
  }
}
await b.close();
