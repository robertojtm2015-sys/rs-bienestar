import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:460,height:400}});
await p.goto('file:///tmp/logo/hug.html');await p.screenshot({path:'/tmp/logo/hug.png'});await b.close();
