import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const axe=fs.readFileSync('node_modules/axe-core/axe.min.js','utf8');
const b=await chromium.launch();
for(const [w,h,t] of [[1366,860,'d'],[390,844,'m']]){const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:2});await p.addInitScript(()=>sessionStorage.setItem('rsTip','1'));
await p.goto('http://localhost:8091/index-preview.html#contacto');await p.waitForTimeout(5500);const bx=await p.locator('.cbox.msgs').boundingBox();await p.screenshot({path:`/tmp/c-${t}.png`,clip:bx});
await p.addScriptTag({content:axe});console.log(t,JSON.stringify(await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']})).violations.map(v=>v.id))));}
await b.close();
