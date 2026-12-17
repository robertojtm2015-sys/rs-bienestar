import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const axe=fs.readFileSync('node_modules/axe-core/axe.min.js','utf8');
const b=await chromium.launch();
for (const [w,h,tag] of [[1366,860,'d'],[390,844,'m']]){
 const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('http://localhost:8091/');await p.waitForTimeout(1400);
 await p.screenshot({path:`/tmp/r-${tag}-home.jpg`,quality:80});
 const ax=[];const run=async()=>{await p.addScriptTag({content:axe});ax.push(...await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']})).violations.map(v=>v.id+':'+v.nodes.length)));};
 await run();
 await p.click('.tile >> nth=1');await p.waitForTimeout(1000);
 await p.screenshot({path:`/tmp/r-${tag}-svc.jpg`,quality:80});await run();
 await p.click('#detail .btn.main');await p.waitForTimeout(900);
 await p.click('.day >> nth=2');await p.waitForTimeout(600);
 await p.screenshot({path:`/tmp/r-${tag}-slots.jpg`,quality:80});
 await p.click('.slot:not([disabled]) >> nth=0');await p.waitForTimeout(500);
 await p.click('#bsend');await p.waitForTimeout(300);const errTxt=await p.textContent('#berr');
 await p.fill('#bn','Ana Pérez');await p.fill('#bp','0414 123 4567');await p.click('#bsend');await p.waitForTimeout(1200);
 await p.screenshot({path:`/tmp/r-${tag}-done.jpg`,quality:80});await run();
 await p.click('.tab[data-go=cotizar]');await p.waitForTimeout(900);await p.check('[data-q="0-1"]');await p.click('.qtab[data-a="1"]');await p.check('[data-q="1-0"]');
 const tot=await p.textContent('#qtot');await p.screenshot({path:`/tmp/r-${tag}-q.jpg`,quality:80});await run();
 await p.click('.tab[data-go=contacto]');await p.waitForTimeout(900);await p.screenshot({path:`/tmp/r-${tag}-c.jpg`,quality:80});await run();
 const ovf=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
 console.log(tag,JSON.stringify({errTxt,tot,ovf,ax:[...new Set(ax)],errs}));
}
await b.close();
