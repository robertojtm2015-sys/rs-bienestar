import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:860}});
await p.goto('http://localhost:8090/');await p.waitForTimeout(4000);
await p.click('.oko-nav button[data-open=servicios]');await p.waitForTimeout(9000);
await p.addScriptTag({content:fs.readFileSync('node_modules/axe-core/axe.min.js','utf8')});
console.log(JSON.stringify(await p.evaluate(async()=>(await axe.run(document,{runOnly:['color-contrast']})).violations.flatMap(v=>v.nodes.map(n=>[n.target.join(' '),n.any[0]?.message.slice(0,140)])))));
await b.close();
