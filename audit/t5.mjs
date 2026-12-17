import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const axe=fs.readFileSync('node_modules/axe-core/axe.min.js','utf8');
const b=await chromium.launch();
for (const [w,h,tag] of [[1366,860,'d'],[390,844,'m']]){
 const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('http://localhost:8090/');await p.waitForTimeout(4300);
 await p.click('.state .btn.main',{timeout:3000});await p.waitForTimeout(5200);
 const c1=await p.evaluate(()=>document.getElementById('p-contacto').open&&document.getElementById('i').value);
 await p.screenshot({path:`/tmp/k-${tag}-cont.jpg`,quality:80});
 await p.keyboard.press('Escape');await p.waitForTimeout(400);
 await p.click('.state .btn:not(.main)',{timeout:3000});await p.waitForTimeout(900);
 const c2=await p.evaluate(()=>document.getElementById('p-paquetes').open);
 await p.keyboard.press('Escape');await p.waitForTimeout(400);
 await p.mouse.move(w/2,30);await p.mouse.wheel(0,5000);await p.waitForTimeout(1800);
 await p.screenshot({path:`/tmp/k-${tag}-end.jpg`,quality:80});
 const vis=await p.evaluate(()=>[...document.querySelectorAll('.col')].map(c=>{const r=c.lastElementChild.getBoundingClientRect();return Math.round(r.bottom)}));
 await p.keyboard.press('Home');await p.waitForTimeout(1500);
 await p.click('.oko-nav button[data-open=servicios]');await p.waitForTimeout(800);
 await p.evaluate(()=>document.getElementById('t-pain').scrollIntoView());await p.waitForTimeout(500);
 await p.screenshot({path:`/tmp/k-${tag}-pain.jpg`,quality:80});
 await p.evaluate(()=>document.getElementById('t-mach').scrollIntoView());await p.waitForTimeout(5000);
 await p.screenshot({path:`/tmp/k-${tag}-mach.jpg`,quality:80});
 await p.addScriptTag({content:axe});
 const r=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']})).violations.map(v=>v.id+':'+v.nodes.length));
 console.log(tag,JSON.stringify({c1,c2,lastBottoms:vis,h,r,errs}));
}
await b.close();
