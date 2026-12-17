import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const axe=fs.readFileSync('node_modules/axe-core/axe.min.js','utf8');
const b=await chromium.launch();
for (const [w,h,t] of [[1366,860,'d'],[390,844,'m']]){const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8091/index-preview.html');await p.waitForTimeout(8800);
const box=await p.locator('#waTip').boundingBox();await p.screenshot({path:`/tmp/t-${t}.png`,clip:{x:box.x-10,y:box.y-10,width:box.width+90,height:box.height+20}});
await p.addScriptTag({content:axe});const ax=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']})).violations.map(v=>v.id+':'+v.nodes.map(n=>n.target).join('|')));
await p.click('.st[data-r="5"]');await p.waitForTimeout(600);const b2=await p.locator('#waTip').boundingBox();await p.screenshot({path:`/tmp/t-${t}-2.png`,clip:{x:b2.x-10,y:b2.y-10,width:b2.width+90,height:b2.height+20}});
console.log(t,JSON.stringify({ax,errs,href:await p.getAttribute('#waTipA','href')}));}
await b.close();
