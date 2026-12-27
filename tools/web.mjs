import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import {catalog,publicData,render} from './catalog.mjs';
const dest=process.argv[2]||'dist';
const data=publicData(catalog());
data.web=true;
fs.mkdirSync(dest,{recursive:true});
for(const [i,p] of data.entries.entries()){
 const list=[p.portrait,p.sheet,p.square,p.circle,...p.items.map(x=>x.file),p.overlay,...p.atlases].filter(Boolean);
 p.preview={};
 for(const [j,src] of list.entries()){
  const out='art/'+i+'-'+j+'.webp';
  fs.mkdirSync(path.join(dest,'art'),{recursive:true});
  const edge=src===p.portrait?1440:src===p.sheet||p.atlases.includes(src)||src===p.overlay?1120:480;
  await sharp(src).resize({width:edge,height:edge,fit:'inside',withoutEnlargement:true}).webp({quality:85,effort:4}).toFile(path.join(dest,out));
  p.preview[src]=out;
 }
}
fs.writeFileSync(path.join(dest,'index.html'),render(data));
console.log('已导出',data.entries.length,'套网页预览到',dest);
