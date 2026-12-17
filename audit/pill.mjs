import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const axe=fs.readFileSync('node_modules/axe-core/axe.min.js','utf8');
const b=await chromium.launch();
for (const [w,h,t,m] of [[1366,860,'d',false],[390,844,'m',true]]){const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:2,isMobile:m,hasTouch:m});await p.addInitScript(()=>sessionStorage.setItem('rsTip','1'));const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8091/index-preview.html');await p.waitForTimeout(3200);
const shot=async n=>{const bx=await p.locator('#ratePill').boundingBox();await p.screenshot({path:`/tmp/p-${t}-${n}.png`,clip:{x:Math.max(0,bx.x-10),y:bx.y-10,width:Math.min(w-Math.max(0,bx.x-10),bx.width+100),height:bx.height+20}});};
await shot(1);
await p.addScriptTag({content:axe});const ax=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']})).violations.map(v=>v.id+':'+v.nodes.map(n=>n.target).join('|')));
await p.click('#ratePill .st[data-r="5"]');await p.waitForTimeout(400);await shot(2);await p.waitForTimeout(1800);await shot(3);
console.log(t,JSON.stringify({ax,errs,txt:await p.textContent('#rpTxt')}));}
await b.close();
