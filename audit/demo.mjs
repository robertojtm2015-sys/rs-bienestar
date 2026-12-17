import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const b=await chromium.launch();
for(const [w,h,t] of [[390,844,'m'],[1366,860,'d']]){const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>sessionStorage.setItem('rsTip','1'));
await p.goto('http://localhost:8091/index-preview.html?demo=1');await p.waitForTimeout(3500);
const bx=await p.locator('#ratePill').boundingBox();await p.screenshot({path:`/tmp/demo-${t}.png`,clip:{x:Math.max(0,bx.x-10),y:bx.y-16,width:Math.min(w-Math.max(0,bx.x-10),bx.width+90),height:bx.height+30}});
console.log(t,await p.textContent('#rpTxt'),JSON.stringify(errs));}
await b.close();
