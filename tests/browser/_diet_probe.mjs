import { chromium } from 'playwright';
const OUT='../../references-private/designers/diet-request/shots/';
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport:{width:390,height:844}, deviceScaleFactor:1 });
await p.goto('https://antz-diet-creation-request.pages.dev/#/home',{waitUntil:'networkidle'});
await p.waitForTimeout(1500);
await p.screenshot({path:OUT+'01-home-phone.png', fullPage:true});
const info = await p.evaluate(()=>({
 hrefs:[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')+' | '+a.innerText.trim().slice(0,40)),
 buttons:[...document.querySelectorAll('button,[role=button],[onclick]')].map(x=>x.innerText.trim().slice(0,40)+' | '+(x.getAttribute('aria-label')||'')),
 text: document.body.innerText.slice(0,2000)
}));
console.log(JSON.stringify(info,null,1));
const scripts = await p.evaluate(()=>[...document.scripts].map(s=>s.src));
console.log(scripts);
const t = await b.newPage({ viewport:{width:810,height:1080}});
await t.goto('https://antz-diet-creation-request.pages.dev/#/home',{waitUntil:'networkidle'});
await t.waitForTimeout(1500);
await t.screenshot({path:OUT+'02-home-tablet.png', fullPage:true});
await b.close();
