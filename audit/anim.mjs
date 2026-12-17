import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const axe=fs.readFileSync('node_modules/axe-core/axe.min.js','utf8');
const b=await chromium.launch();
for (const [w,h,t] of [[1366,860,'d'],[390,844,'m']]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8091/index-preview.html');await p.waitForTimeout(6800);await p.screenshot({path:`/tmp/a-${t}-typing.jpg`,quality:80});
await p.waitForTimeout(1600);await p.screenshot({path:`/tmp/a-${t}-tip.jpg`,quality:80});
await p.addScriptTag({content:axe});const ax=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']})).violations.map(v=>v.id+':'+v.nodes.map(n=>n.target).join('|')));
await p.click('.tab[data-go=agendar]');await p.waitForTimeout(700);await p.click('#book [data-s=odo]');await p.waitForTimeout(500);await p.click('#book .day >> nth=0');await p.waitForTimeout(500);
await p.click('#book .slot:not([disabled]) >> nth=0');await p.waitForTimeout(500);await p.fill('#bn','Prueba');await p.fill('#bp','04140000000');await p.click('#bsend');await p.waitForTimeout(450);
await p.screenshot({path:`/tmp/a-${t}-burst.jpg`,quality:80});
// fps check
const fps=await p.evaluate(()=>new Promise(r=>{let n=0;const s=performance.now();(function f(){n++;if(performance.now()-s<2000)requestAnimationFrame(f);else r(n/2);})();}));
console.log(t,JSON.stringify({ax,errs,fps}));}
await b.close();
