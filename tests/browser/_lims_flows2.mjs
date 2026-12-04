import { chromium } from 'playwright';
const OUT='../../references-private/designers/lims-dashboard/shots/';
const b=await chromium.launch({channel:'chrome'});
let n=19;
for (const h of ['lab','dept']){
 const p=await b.newPage({viewport:{width:1440,height:900}});
 await p.goto('https://lims-dashboard-eta.vercel.app/flows.html#'+h,{waitUntil:'networkidle'});await p.waitForTimeout(1500);
 const names=await p.evaluate(()=>[...document.querySelectorAll('button.i')].map(e=>e.innerText.trim()));
 console.log(h, names.length, names.join(' ; '));
 for (let i=0;i<names.length;i++){
  await p.goto('about:blank');await p.goto('https://lims-dashboard-eta.vercel.app/flows.html#'+h,{waitUntil:'networkidle'});await p.waitForTimeout(800);
  try{
   const toggle=p.getByText('Figma screens · jump to state'); if(await toggle.count()) await toggle.first().click().catch(()=>{});
   await p.waitForTimeout(300);
   await p.locator('button.i').nth(i).click({force:true});
   await p.waitForTimeout(1000);
   // close jump menu if open
   await p.keyboard.press('Escape').catch(()=>{});
   await p.waitForTimeout(300);
   const fn=String(n).padStart(2,'0')+'-'+h+'-'+names[i].toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-+$/,'');
   await p.screenshot({path:OUT+fn+'.png'}); console.log(fn); n++;
  }catch(e){console.log('ERR',names[i],e.message.split('\n')[0]);}
 }
 await p.close();
}
await b.close();
