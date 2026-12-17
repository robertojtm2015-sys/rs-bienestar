import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const svg=fs.readFileSync('/tmp/logo/icon.svg','utf8');
const b=await chromium.launch();
for(const n of [192,512]){const p=await b.newPage({viewport:{width:n,height:n}});await p.setContent(`<body style="margin:0;background:#2aa7dc">${svg.replace('<svg ',`<svg width="${n}" height="${n}" `)}</body>`);await p.screenshot({path:`/home/claude/entrega/web/icon-${n}.png`});}
await b.close();
