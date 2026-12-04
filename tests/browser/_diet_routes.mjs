import { chromium } from 'playwright';
const OUT='../../references-private/designers/diet-request/shots/';
const B='https://antz-diet-creation-request.pages.dev/';
const b = await chromium.launch({ channel: 'chrome' });
const ctx = await b.newContext({ viewport:{width:1180,height:820} });
const p = await ctx.newPage();
const shots = [
 ['03-overview','?fill&as=admin#/overview'],
 ['04-species','?fill&as=admin#/species'],
 ['05-requests','?fill&as=dietitian#/requests'],
 ['06-diets','?fill&as=dietitian#/diets'],
 ['07-changes','?fill&as=admin#/changes'],
 ['08-import','?fill&as=admin#/import'],
 ['09-dupes','?fill&as=admin#/dupes'],
 ['10-kitchen-packing','?fill&as=admin#/kitchen/packing'],
 ['11-kitchen-prep','?fill&as=admin#/kitchen/prep'],
 ['12-kitchen-packaging','?fill&as=admin#/kitchen/packaging'],
 ['13-kitchen-dashboard','?fill&as=admin#/kitchen/dashboard'],
];
for (const [n,u] of shots){
  await p.goto(B+u,{waitUntil:'networkidle'}); await p.waitForTimeout(900);
  await p.screenshot({path:OUT+n+'.png'});
  const t = await p.evaluate(()=>document.querySelector('#app')?.innerText.replace(/\s+/g,' ').slice(0,500));
  console.log('==',n,location?.hash??'', t);
}
// species ids
await p.goto(B+'?fill&as=admin#/species',{waitUntil:'networkidle'});
console.log(await p.evaluate(()=>JSON.stringify({sp:(D.species||[]).slice(0,5).map(s=>s.id||s.tsn), req:(D.requests||[]).map(r=>r.id+':'+r.state+':'+r.type), plans:D.plans.slice(0,3).map(x=>x.id+':'+x.sp+':'+x.scope)})));
await b.close();
