import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const axe=fs.readFileSync('node_modules/axe-core/axe.min.js','utf8');
const b=await chromium.launch();
for (const [w,h,t] of [[1366,860,'d'],[1024,768,'t'],[390,844,'m'],[360,740,'s']]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8091/index-preview.html#equipo');await p.waitForTimeout(2200);await p.screenshot({path:`/tmp/e-${t}.jpg`,quality:80,fullPage:t==='m'});
await p.addScriptTag({content:axe});const ax=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']})).violations.map(v=>v.id));
const ovf=await p.evaluate(()=>[document.documentElement.scrollWidth>innerWidth,document.getElementById('tabs').scrollWidth>document.getElementById('tabs').clientWidth]);
console.log(t,JSON.stringify({ax,errs,ovf}));}
await b.close();
