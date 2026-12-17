import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const axe=fs.readFileSync('node_modules/axe-core/axe.min.js','utf8');
const b=await chromium.launch();
for (const [w,h,tag] of [[1366,860,'d'],[390,844,'m']]){
 const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('http://localhost:8091/');await p.waitForTimeout(800);
 await p.screenshot({path:`/tmp/rs-${tag}-hero.jpg`,quality:80});
 await p.screenshot({path:`/tmp/rs-${tag}-full.jpg`,quality:70,fullPage:true});
 await p.click('[data-s=odo]');await p.click('.day >> nth=1');await p.click('.slot:not([disabled]) >> nth=0');await p.fill('#bn','Ana');
 const href=await p.getAttribute('#bsend','href');
 await p.locator('#agenda').scrollIntoViewIfNeeded();await p.screenshot({path:`/tmp/rs-${tag}-book.jpg`,quality:80});
 await p.check('[data-q="0-1"]');await p.check('[data-q="1-0"]');
 const tot=await p.textContent('#qtot');
 await p.addScriptTag({content:axe});
 const r=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']})).violations.map(v=>v.id+':'+v.nodes.length));
 const ovf=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
 console.log(tag,JSON.stringify({tot,href:decodeURIComponent(href).slice(0,140),r,ovf,errs}));
}
await b.close();
