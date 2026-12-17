import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true});
await p.addInitScript(()=>sessionStorage.setItem('rsTip','1'));
await p.goto('http://localhost:8091/index-preview.html#equipo');await p.waitForTimeout(2000);
const els=await p.locator('.pro .av').all();await els[1].scrollIntoViewIfNeeded();await p.waitForTimeout(600);const bx=await els[1].boundingBox();await p.screenshot({path:'/tmp/rav.png',clip:{x:bx.x-12,y:bx.y-12,width:bx.width+24,height:bx.height+24}});await b.close();
