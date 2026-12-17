import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
await p.addInitScript(()=>sessionStorage.setItem('rsTip','1'));
await p.goto('http://localhost:8091/index-preview.html');await p.waitForTimeout(2800);await p.evaluate(()=>scrollTo(0,520));await p.waitForTimeout(500);await p.screenshot({path:'/tmp/m7.jpg',quality:75});
console.log(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));await b.close();
