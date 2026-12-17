import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const b=await chromium.launch();
for (const [w,h,t] of [[1366,860,'d'],[390,844,'m']]){const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:t==='d'?1:2});
await p.goto('http://localhost:8091/');await p.waitForTimeout(2500);
await p.evaluate(()=>scrollTo(0,99999));await p.waitForTimeout(400);await p.screenshot({path:`/tmp/f-${t}.jpg`,quality:80});
if(t==='d'){await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(300);await p.screenshot({path:'/tmp/f-logo.png',clip:{x:90,y:36,width:220,height:60}});}}
await b.close();
