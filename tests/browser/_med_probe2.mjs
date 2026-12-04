import { chromium } from 'playwright';
const b=await chromium.launch({channel:'chrome'});
const p=await b.newPage({viewport:{width:1180,height:820}});
await p.goto('https://antz-medical-flow-ipad.vercel.app/flow/ipad/app_3.html',{waitUntil:'networkidle'}); await p.waitForTimeout(2000);
console.log(p.frames().map(f=>f.url()));
const info=await p.evaluate(()=>{
 const out=[];const walk=(root,d)=>{for(const e of root.querySelectorAll('*')){ if(e.shadowRoot) out.push('SHADOW '+e.tagName);} };walk(document);
 return {iframes:[...document.querySelectorAll('iframe')].map(i=>i.src), shadows:out, bodyKids:[...document.body.children].map(c=>c.tagName+'#'+c.id+'.'+c.className).slice(0,30)};});
console.log(JSON.stringify(info,null,1));
await b.close();
