import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:860}});
await p.goto('http://localhost:8090/');await p.waitForTimeout(4500);await p.addStyleTag({content:process.argv[2]||''});
await p.addScriptTag({content:fs.readFileSync('node_modules/axe-core/axe.min.js','utf8')});
console.log(await p.evaluate(()=>{const r=document.querySelector('.btn[data-open=paquetes]').getBoundingClientRect();return [r.top,r.bottom,document.elementsFromPoint(r.left+30,r.bottom-4).slice(0,3).map(e=>e.className)]}));console.log(JSON.stringify(await p.evaluate(async()=>(await axe.run(document,{runOnly:['target-size']})).violations.map(v=>v.nodes.map(n=>[n.target,n.failureSummary.slice(0,200)])))));
await b.close();
