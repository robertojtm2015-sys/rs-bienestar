import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const axe=fs.readFileSync('node_modules/axe-core/axe.min.js','utf8');
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:860}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8091/index-preview.html');await p.waitForTimeout(2200);
await p.hover('.tile >> nth=1');await p.waitForTimeout(900);await p.screenshot({path:'/tmp/s-tile.jpg',quality:85,clip:{x:90,y:620,width:1190,height:140}});
for (const id of ['tcc','odo','len','ocu','add']){await p.goto('http://localhost:8091/index-preview.html#servicios');await p.waitForTimeout(800);await p.click(`.sitem[data-s=${id}]`);await p.waitForTimeout(1800);await p.screenshot({path:`/tmp/s-${id}.jpg`,quality:80,clip:{x:570,y:240,width:700,height:620}});}
await p.addScriptTag({content:axe});const ax=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']})).violations.map(v=>v.id));
// big crisp render of scenes for review
console.log(JSON.stringify({ax,errs}));await b.close();
