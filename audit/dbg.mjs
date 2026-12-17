import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:860}});
await p.goto('http://localhost:8091/index-preview.html');await p.click('#waFloat');await p.waitForTimeout(2500);
console.log(await p.evaluate(()=>{const a=document.getElementById('waTipA');const l=a.querySelector('.lb');return [getComputedStyle(a).color,getComputedStyle(a).opacity,getComputedStyle(l).color,getComputedStyle(l).opacity,getComputedStyle(a).animationName]}));
const bx=await p.locator('#waTipA').boundingBox();await p.screenshot({path:'/tmp/wb.png',clip:bx});await b.close();
