import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const axe=fs.readFileSync('node_modules/axe-core/axe.min.js','utf8');
const b=await chromium.launch();
for (const [w,h,tag] of [[1366,860,'d'],[390,844,'m']]){
 const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
 await p.goto('http://localhost:8091/');await p.waitForTimeout(2600);
 await p.screenshot({path:`/tmp/n-${tag}-home.jpg`,quality:82});
 if(tag==='m') await p.screenshot({path:`/tmp/n-${tag}-homefull.jpg`,quality:70,fullPage:true});
 const ax=[];const run=async()=>{await p.addScriptTag({content:axe});ax.push(...await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']})).violations.map(v=>v.id+':'+v.nodes.map(n=>n.target).join('|'))));};
 await run();
 await p.click('.tile >> nth=1');await p.waitForTimeout(1300);await p.screenshot({path:`/tmp/n-${tag}-odo.jpg`,quality:82});
 await p.click('.sitem[data-s=len]');await p.waitForTimeout(1600);await p.screenshot({path:`/tmp/n-${tag}-len.jpg`,quality:82});await run();
 await p.click('.tab[data-go=agendar]');await p.waitForTimeout(900);await p.click('#book [data-s=odo]');await p.waitForTimeout(700);await p.screenshot({path:`/tmp/n-${tag}-ag.jpg`,quality:82});await run();
 await p.click('.tab[data-go=cotizar]');await p.waitForTimeout(900);await p.click('.qitem >> nth=1');await p.waitForTimeout(500);await p.screenshot({path:`/tmp/n-${tag}-q.jpg`,quality:82});await run();
 await p.click('.tab[data-go=contacto]');await p.waitForTimeout(1200);await p.screenshot({path:`/tmp/n-${tag}-c.jpg`,quality:82,fullPage:true});await run();
 const ovf=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
 console.log(tag,JSON.stringify({ovf,ax:[...new Set(ax)],errs}));
}
await b.close();
