import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:360,height:740},deviceScaleFactor:2,isMobile:true,hasTouch:true});
await p.addInitScript(()=>sessionStorage.setItem('rsTip','1'));
for(const [h,f] of [['cotizar','q'],['contacto','c']]){await p.goto('http://localhost:8091/index-preview.html#'+h);await p.waitForTimeout(h==='contacto'?6500:1500);
const sel=h==='cotizar'?'#qtabs':'.cbox.msgs';const bx=await p.locator(sel).boundingBox();await p.screenshot({path:`/tmp/mq-${f}.png`,clip:{x:0,y:Math.max(0,bx.y-20),width:390,height:Math.min(bx.height+60,844)}});}
await b.close();
