import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
import {catalog,publicData,render,write} from './catalog.mjs';
const dest=process.argv[2]||'dist';
const data=publicData(catalog());
data.web=true;
if(!data.entries.length)throw Error('素材库为空，取消发布');
fs.mkdirSync(path.join(dest,'art'),{recursive:true});
const revision=process.env.GITHUB_SHA||'local';
let count=0;
for(const p of data.entries){
 const list=[p.portrait,p.sheet,p.square,p.circle,...p.items.map(x=>x.file),p.overlay,...p.atlases].filter(Boolean);
 p.preview={};
 for(const src of list){
  const edge=src===p.portrait?1440:src===p.sheet||p.atlases.includes(src)||src===p.overlay?1120:480;
  const image=await sharp(src).resize({width:edge,height:edge,fit:'inside',withoutEnlargement:true}).webp({quality:85,effort:4}).toBuffer();
  const out='art/'+createHash('sha256').update(image).digest('hex').slice(0,24)+'.webp';
  fs.writeFileSync(path.join(dest,out),image);
  p.preview[src]=out;
  count++;
 }
}
const html=render(data);
for(const p of data.entries)for(const file of Object.values(p.preview)){
 if(!html.includes(file)||!fs.statSync(path.join(dest,file)).size)throw Error('缺少网页预览 '+file);
}
fs.writeFileSync(path.join(dest,'index.html'),html);
write(path.join(dest,'version.json'),{revision,outfits:data.entries.length,expressions:data.entries.reduce((n,p)=>n+p.items.length,0),previews:count});
console.log('已导出',data.entries.length,'套造型，共',count,'张预览图');
