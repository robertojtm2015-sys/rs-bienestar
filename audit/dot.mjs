import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
await p.addInitScript(()=>sessionStorage.setItem('rsTip','1'));
await p.goto('http://localhost:8091/index-preview.html#equipo');await p.waitForTimeout(2500);await p.tap('#fabConf');await p.waitForTimeout(600);
const r=await p.evaluate(()=>{const f=document.getElementById('fabConf').getBoundingClientRect();const x=f.left-14,y=f.top+f.height/2;return {x,y,els:document.elementsFromPoint(x,y).slice(0,5).map(e=>e.tagName+'.'+(typeof e.className==='string'?e.className:e.className.baseVal)+'#'+e.id)}});
console.log(JSON.stringify(r));await p.screenshot({path:'/tmp/dot.png',clip:{x:r.x-30,y:r.y-30,width:90,height:60}});await b.close();
