import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:860}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/script\.google|jsdelivr/,r=>r.abort());
await p.goto('http://localhost:8091/index-inline-test.html#servicios');await p.waitForTimeout(800);await p.click('.sitem[data-s=odo]');await p.waitForTimeout(900);
const ok=await p.evaluate(()=>[...document.images].map(i=>i.complete&&i.naturalWidth>0));console.log(JSON.stringify({ok,errs}));await b.close();
