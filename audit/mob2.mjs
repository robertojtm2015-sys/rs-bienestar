import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
await p.addInitScript(()=>sessionStorage.setItem('rsTip','1'));
await p.goto('http://localhost:8091/index-preview.html');await p.waitForTimeout(3800);await p.screenshot({path:'/tmp/m4.jpg',quality:75});
await p.waitForTimeout(600);await p.screenshot({path:'/tmp/m5.jpg',quality:75,clip:{x:0,y:520,width:390,height:324}});
await p.goto('http://localhost:8091/index-preview.html#equipo');await p.waitForTimeout(1800);await p.screenshot({path:'/tmp/m6.jpg',quality:75});
await b.close();
