import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:860}});
await p.goto('http://localhost:8091/index-preview.html');await p.waitForTimeout(2500);await p.screenshot({path:'/tmp/h.jpg',quality:82});
await p.click('#waFloat');await p.waitForTimeout(100);
await p.goto('http://localhost:8091/index-preview.html#equipo');await p.waitForTimeout(1800);await p.screenshot({path:'/tmp/h-eq.jpg',quality:82,clip:{x:480,y:240,width:420,height:200}});
const p2=await b.newPage({viewport:{width:390,height:844}});await p2.goto('http://localhost:8091/index-preview.html');await p2.waitForTimeout(500);await p2.click('#waFloat');await p2.waitForTimeout(2200);await p2.screenshot({path:'/tmp/h-m.jpg',quality:82});
console.log('tip hidden after float click:',await p2.evaluate(()=>document.getElementById('waTip').hidden));
await b.close();
