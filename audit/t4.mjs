import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const axe=fs.readFileSync('node_modules/axe-core/axe.min.js','utf8');
const b=await chromium.launch();
for (const [w,h,tag] of [[1366,860,'d'],[390,844,'m']]){
 const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('http://localhost:8090/');await p.waitForTimeout(4300);
 await p.screenshot({path:`/tmp/o-${tag}-0rest.jpg`,quality:80});
 const before=await p.evaluate(()=>[...document.querySelectorAll('.shot')].slice(0,40).map(b=>b.dataset.p).join());
 await p.mouse.move(w/2,40);await p.mouse.wheel(0,600);await p.waitForTimeout(1600);
 await p.screenshot({path:`/tmp/o-${tag}-1down.jpg`,quality:80});
 await p.mouse.wheel(0,3000);await p.waitForTimeout(1800);
 await p.screenshot({path:`/tmp/o-${tag}-2far.jpg`,quality:80});
 await p.mouse.wheel(0,-8000);await p.waitForTimeout(2000);
 await p.screenshot({path:`/tmp/o-${tag}-3back.jpg`,quality:80});
 await p.waitForTimeout(6000);
 const after=await p.evaluate(()=>[...document.querySelectorAll('.shot')].slice(0,40).map(b=>b.dataset.p).join());
 await p.screenshot({path:`/tmp/o-${tag}-4swapped.jpg`,quality:80});
 await p.addScriptTag({content:axe});
 const r=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']})).violations.map(v=>v.id+':'+v.nodes.length));
 console.log(tag,JSON.stringify({swapped:before!==after,r,errs}));
}
await b.close();
