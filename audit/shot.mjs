import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:420,height:380}});
await p.goto('file:///tmp/logo/m.html');await p.screenshot({path:'/tmp/logo/m.png'});await b.close();
