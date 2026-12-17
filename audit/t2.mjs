import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const axe=fs.readFileSync('node_modules/axe-core/axe.min.js','utf8');
const b=await chromium.launch();
for (const [w,h,tag] of [[1366,860,'d'],[390,844,'m']]){
 const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('http://localhost:8090/');await p.waitForTimeout(4200);
 await p.mouse.move(5,h-5);await p.mouse.wheel(0,1500);await p.waitForTimeout(1500);
 await p.screenshot({path:`/tmp/h-${tag}-lift.jpg`,quality:80});
 await p.click('#homeBtn');await p.waitForTimeout(1500);
 await p.screenshot({path:`/tmp/h-${tag}-home.jpg`,quality:80});
 await p.click('.oko-nav button[data-open=servicios]');await p.waitForTimeout(800);
 await p.evaluate(()=>document.getElementById('t-auto').scrollIntoView());await p.waitForTimeout(7500);
 await p.screenshot({path:`/tmp/h-${tag}-auto.jpg`,quality:80});
 await p.addScriptTag({content:axe});
 const r=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']})).violations.map(v=>v.id+':'+v.nodes.length));
 await p.keyboard.press('Escape');await p.waitForTimeout(300);
 await p.click('.oko-nav button[data-open=contacto]');await p.waitForTimeout(1200);
 await p.screenshot({path:`/tmp/h-${tag}-cont.jpg`,quality:80});
 console.log(tag,JSON.stringify({r,errs}));
}
await b.close();
