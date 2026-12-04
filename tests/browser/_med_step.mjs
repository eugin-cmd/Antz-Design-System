// usage: node _med_step.mjs <query> <shotname> [W H] [steps JSON: [{click:"text"}|{sel:"css"}|{wait:ms}]]
import { chromium } from 'playwright';
const [q,name,W='1180',H='820',stepsJ='[]']=process.argv.slice(2);
const OUT='../../references-private/designers/medical-flow/shots/';
const b=await chromium.launch({channel:'chrome'});
const p=await b.newPage({viewport:{width:+W,height:+H}});
await p.goto('https://antz-medical-flow-ipad.vercel.app/flow/ipad/app_3.html'+q,{waitUntil:'networkidle'}); await p.waitForTimeout(1800);
for(const s of JSON.parse(stepsJ)){
  try{
  if(s.click) await p.getByText(s.click,{exact:!!s.exact}).filter({visible:true}).nth(s.n||0).click({timeout:4000});
  if(s.sel) await p.locator(s.sel).filter({visible:true}).nth(s.n||0).click({timeout:4000});
  if(s.fill) await p.locator(s.fill).filter({visible:true}).first().fill(s.v);
  }catch(e){console.log('STEP FAIL',JSON.stringify(s),e.message.split('\n')[0]);}
  await p.waitForTimeout(s.wait||900);
}
if(name!=='-') await p.screenshot({path:OUT+name+'.png',fullPage:true});
const info=await p.evaluate(()=>{
 const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'};
 const cl=[...document.querySelectorAll('button,a,[data-act],[data-mf3],[role=tab],[onclick]')].filter(vis).filter(e=>!e.closest('[data-feedback-toolbar],[class*=agentation]'))
   .map(e=>(e.getAttribute('data-act')||e.getAttribute('data-mf3')||e.tagName)+' | '+(e.innerText||e.getAttribute('aria-label')||'').trim().replace(/\s+/g,' ').slice(0,50));
 return {screen:(window.ui&&ui.screen)||'', cl:[...new Set(cl)].slice(0,150), text:(document.querySelector('#device')||document.body).innerText.replace(/\n+/g,' / ').slice(0,1800)};});
console.log(JSON.stringify(info,null,0));
await b.close();
