import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const b=await chromium.launch();
for (const [name,down,rtt] of [['3G lento',400,400],['3G rápido',1600,150]]){
const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/script\.google/,r=>r.abort());
const c=await p.context().newCDPSession(p);await c.send('Network.enable');await c.send('Network.emulateNetworkConditions',{offline:false,latency:rtt,downloadThroughput:down*1024/8,uploadThroughput:down*1024/8});
let bytes=0;p.on('response',async r=>{try{bytes+=(await r.body()).length}catch(e){}});
const t0=Date.now();await p.goto('http://localhost:8095/',{waitUntil:'load',timeout:90000});const load=Date.now()-t0;
const fcp=await p.evaluate(()=>performance.getEntriesByName('first-contentful-paint')[0]?.startTime|0);
await p.waitForTimeout(500);
console.log(name,JSON.stringify({fcp_ms:fcp,load_ms:load,kb:Math.round(bytes/1024),errs}));}
await b.close();
