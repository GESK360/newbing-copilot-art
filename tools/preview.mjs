import fs from 'node:fs';
import sharp from 'sharp';
import {read} from './catalog.mjs';
const all=read('manifest.json');
fs.mkdirSync('preview',{recursive:true});
async function board(list,path,cols,w,h){
 if(!list.length)return;
 const cells=[];
 for(const [i,img] of list.entries()){
  const input=await sharp(img).resize(w-6,h-6,{fit:'contain',background:'#00000000'}).png().toBuffer();
  cells.push({input,left:3+(i%cols)*w,top:3+Math.floor(i/cols)*h});
 }
 await sharp({create:{width:w*Math.min(cols,list.length),height:h*Math.ceil(list.length/cols),channels:4,background:'#eff2fb'}}).composite(cells).png().toFile('preview/'+path+'.png');
}
const faces=list=>list.flatMap(p=>p.items.map(f=>f.file));
await board(all.map(p=>p.portrait),'portraits',6,240,390);
await board(faces(all),'expressions',12,120,121);
