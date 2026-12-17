import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const axe=fs.readFileSync('node_modules/axe-core/axe.min.js','utf8');
const b=await chromium.launch();
for (const [w,h,tag] of [[1366,860,'d'],[390,844,'m']]){
 const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('http://localhost:8091/');await p.waitForTimeout(1800);
 await p.screenshot({path:`/tmp/v-${tag}-home.jpg`,quality:82});
 if(tag==='m') await p.screenshot({path:`/tmp/v-${tag}-homefull.jpg`,quality:70,fullPage:true});
 const ax=[];const run=async()=>{await p.addScriptTag({content:axe});ax.push(...await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']})).violations.map(v=>v.id+':'+v.nodes.length)));};
 await run();
 await p.click('.tile >> nth=1');await p.waitForTimeout(1100);await p.screenshot({path:`/tmp/v-${tag}-odo.jpg`,quality:82});
 await p.click('.sitem[data-s=len]');await p.waitForTimeout(900);await p.screenshot({path:`/tmp/v-${tag}-len.jpg`,quality:82});await run();
 const ovf=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
 console.log(tag,JSON.stringify({ovf,ax:[...new Set(ax)],errs}));
}
await b.close();
