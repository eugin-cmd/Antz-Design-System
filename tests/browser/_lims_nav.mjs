import { chromium } from 'playwright';
const OUT='../../references-private/designers/lims-dashboard/shots/';
const b=await chromium.launch({channel:'chrome'});
const URL='https://lims-dashboard-eta.vercel.app/';
async function fresh(){const p=await b.newPage({viewport:{width:1440,height:900}});await p.goto(URL,{waitUntil:'networkidle'});await p.waitForTimeout(1200);return p;}
async function shot(name,act,full=true){const p=await fresh();try{await act(p);await p.waitForTimeout(1200);await p.screenshot({path:OUT+name+'.png',fullPage:full});
 const t=await p.evaluate(()=>document.body.innerText.slice(0,600).replace(/\s+/g,' '));console.log('==',name,p.url(),'\n',t);}catch(e){console.log('ERR',name,e.message.split('\n')[0]);}await p.close();}
await shot('04-lab-wise', p=>p.locator('button.nav',{hasText:'Lab-wise Requests'}).click());
await shot('05-dept-wise', p=>p.locator('button.nav',{hasText:'Department-wise Requests'}).click());
await shot('06-reports-ready', p=>p.locator('button.rrb').click(),false);
await shot('07-pending-requests-card', p=>p.locator('span.fct',{hasText:'Pending Requests'}).click());
await shot('08-dept-chip', p=>p.locator('button.dhot',{hasText:'Microbiology'}).click());
await shot('09-cell-click', p=>p.locator('button.stc.pe').first().click(),false);
await shot('10-filters', p=>p.locator('button.pgcz').first().click(),false);
await shot('11-date-range', p=>p.locator('button.pdt').first().click(),false);
await shot('12-labs-dropdown', p=>p.locator('button.pgc',{hasText:'Labs'}).click(),false);
await shot('13-site-row', p=>p.locator('button.frr').first().click(),false);
await shot('14-aging-bucket', p=>p.locator('div.agr').nth(3).click(),false);
await shot('15-week-bar', p=>p.locator('div.sbc').first().click(),false);
for (const [i,r] of [['16','Site management'],['17','Department head'],['18','Lab technician']]) await shot(i+'-role-'+r.split(' ')[0].toLowerCase(), p=>p.selectOption('select',{label:r}));
await b.close();
