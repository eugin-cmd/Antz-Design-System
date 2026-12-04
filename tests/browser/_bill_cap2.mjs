import { chromium } from 'playwright';
const OUT='../../references-private/designers/bill-desk/shots/';
const b = await chromium.launch({ channel: 'chrome' });
const [,, k, base, ...paths] = process.argv;
let n = Number(process.env.START||10);
const p = await b.newPage({ viewport:{width:1440,height:900} }); p.setDefaultTimeout(10000);
const shot = async (name) => { await p.waitForTimeout(1200); const f=`${k}-${String(n++).padStart(2,'0')}-${name}.png`; await p.screenshot({ path: OUT+f, fullPage:true }); console.log(f, p.url()); };
const go = async (u) => { await p.goto(base+u,{waitUntil:'networkidle'}).catch(()=>{}); await p.waitForTimeout(1500); };
for (const spec of paths) {
  const [u, action, name] = spec.split('|');
  await go(u);
  try {
  if (!action) { await shot(name); continue; }
  if (action.startsWith('tab:')) { await p.getByRole('tab',{name:new RegExp(action.slice(4),'i')}).first().click(); await shot(name); }
  else if (action.startsWith('btn:')) { await p.getByRole('button',{name:new RegExp(action.slice(4),'i')}).first().click(); await shot(name); }
  else if (action.startsWith('text:')) { await p.getByText(new RegExp(action.slice(5),'i')).first().click(); await shot(name); }
  else if (action.startsWith('row')) { const idx=Number(action.slice(3)||0); await p.locator('.MuiDataGrid-row, tbody tr').nth(idx).locator('[role=gridcell], td').nth(2).click({timeout:8000}); await p.waitForTimeout(1500); await shot(name); }
  else if (action.startsWith('css:')) { await p.locator(action.slice(4)).first().click(); await shot(name); }
  } catch(e) { console.log('FAIL', spec, e.message.split('\n')[0]); }
}
await b.close();
