import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const axe = fs.readFileSync('node_modules/axe-core/axe.min.js','utf8');
const b = await chromium.launch();
for (const [w,h,tag] of [[1366,860,'d'],[390,844,'m']]) {
  const p = await b.newPage({viewport:{width:w,height:h}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
  await p.goto('http://localhost:8090/',{waitUntil:'networkidle'}); await p.waitForTimeout(4200);
  await p.screenshot({path:`/tmp/av-${tag}-rest.jpg`,quality:80});
  const info = await p.evaluate(()=>{const c=document.querySelector('.state .cta').getBoundingClientRect().bottom;const s=document.getElementById('stage').getBoundingClientRect().top;return {ctaBottom:c,stageTop:s,ovf:document.documentElement.scrollWidth>innerWidth}});
  await p.addScriptTag({content:axe});
  const r = await p.evaluate(async()=>{const r=await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']});return r.violations.map(v=>v.id+':'+v.nodes.length)});
  await p.mouse.move(w*0.9,h*0.8); await p.waitForTimeout(1200); await p.screenshot({path:`/tmp/av-${tag}-right.jpg`,quality:80}); await p.mouse.wheel(0,300); await p.waitForTimeout(150); await p.screenshot({path:`/tmp/av-${tag}-mid.jpg`,quality:80}); await p.mouse.wheel(0,1200); await p.waitForTimeout(1500); await p.screenshot({path:`/tmp/av-${tag}-scroll.jpg`,quality:80}); await p.mouse.wheel(0,2500); await p.waitForTimeout(1800);
  await p.screenshot({path:`/tmp/av-${tag}-scroll.jpg`,quality:80});
  const s2 = await p.evaluate(()=>document.getElementById('stage').getBoundingClientRect().top);
  await p.mouse.wheel(0,-900); await p.waitForTimeout(250); await p.screenshot({path:`/tmp/av-${tag}-back.jpg`,quality:80}); await p.keyboard.press('Home'); await p.waitForTimeout(1500);
  await p.click('.state .btn:not(.main)'); await p.waitForTimeout(1200);
  await p.screenshot({path:`/tmp/av-${tag}-paq.jpg`,quality:80});
  const r2 = await p.evaluate(async()=>{const r=await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']});return r.violations.map(v=>v.id+':'+v.nodes.length)});
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  await p.click('.state .btn.main'); await p.waitForTimeout(1200);
  const pick = await p.evaluate(()=>document.getElementById('i').value);
  await p.screenshot({path:`/tmp/av-${tag}-cont.jpg`,quality:80});
  console.log(tag, JSON.stringify({info, afterScrollStageTop:s2, axeHero:r, axePanel:r2, pick, errs}));
}
await b.close();
