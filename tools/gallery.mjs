import fs from 'node:fs';
import {catalog,render,publicData,write} from './catalog.mjs';
const entries=catalog();
write('manifest.json',entries);
fs.writeFileSync('index.html',render(publicData(entries)));
console.log(entries.length+' 套造型，'+entries.reduce((n,p)=>n+p.items.length,0)+' 张表情');
await import('./preview.mjs');