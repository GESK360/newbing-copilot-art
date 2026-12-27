import fs from 'node:fs';
import sharp from 'sharp';
import {islands} from './segment.mjs';
const blank=(width,height)=>sharp({create:{width,height,channels:4,background:'#00000000'}});
async function slice(file,cols,count){
 const {data,info:{width:w,height:h}}=await sharp(file).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 const {parts,labels}=islands(data,w,h,56);
 const groups=Array.from({length:count},()=>[]);
 for(const p of parts)groups[Math.floor(p.y*(count/cols)/h)*cols+Math.floor(p.x*cols/w)].push(p);
 const crops=[];
 for(const [i,group] of groups.entries()){
  const big=group.filter(p=>p.size>w*h/count*.060);
  if(big.length!==1||big[0].size>w*h/count*.98)throw Error(file+' 第 '+(i+1)+' 格主体异常，检查透明通道、间隔、粘连或空格');
  const main=big[0],gap=Math.min(w/cols,h*cols/count)*.09;
  const near=group.filter(p=>p.l<=main.r+gap&&p.r>=main.l-gap&&p.t<=main.b+gap&&p.b>=main.t-gap);
  const x=Math.max(0,Math.min(...near.map(p=>p.l))-4),y=Math.max(0,Math.min(...near.map(p=>p.t))-4);
  const width=Math.min(w,Math.max(...near.map(p=>p.r))+5)-x,height=main.b-y+1;
  if(width>w/cols*1.2||height>h*cols/count*1.2)throw Error(file+' 第 '+(i+1)+' 格超出预期范围');
  const ids=new Set(near.map(p=>p.id));
  const pixels=Buffer.alloc(width*height*4);
  for(let v=0;v<height;v++)for(let u=0;u<width;u++){
   const j=(y+v)*w+x+u,k=(v*width+u)*4;
   if(data[j*4+3]<3)continue;
   if(ids.has(labels[j])||(!labels[j]&&[1,-1,w,-w,w-1,w+1,-w-1,-w+1].some(d=>ids.has(labels[j+d]))))data.copy(pixels,k,j*4,j*4+4);
  }
  const input=await sharp(pixels,{raw:{width,height,channels:4}}).png().toBuffer();
  crops.push({input,width,height,bounds:[x,y,x+width-1,y+height-1]});
 }
 const sorted=crops.map(p=>p.height).sort((a,b)=>a-b);
 const median=(sorted[count/2]+sorted[count/2-1])/2;
 return crops.map(p=>({...p,median}));
}
export async function produce(entry,cols,count,names){
 const {dir,size,portrait,atlases}=entry;
 const parts=[];
 for(const file of atlases)parts.push(...await slice(file,cols,count));
 const target=Math.min(size*.925,...parts.map(p=>(size-14)*p.median/Math.max(p.width,p.height)));
 const grid=[];
 const {hasAlpha}=await sharp(portrait).metadata();
 if(hasAlpha&&(await sharp(portrait).stats()).channels[3]?.min===0){
  const cropped=await sharp(portrait).trim({background:'#00000000',threshold:8}).resize(1658,927,{fit:'inside'}).png().toBuffer();
  entry.overlay=dir+'/overlay.png';
  await blank(1672,941).composite([{input:cropped,gravity:'centre'}]).png().toFile(entry.overlay);
 }
 fs.mkdirSync(dir+'/expressions',{recursive:true});
 for(const [i,p] of parts.entries()){
  const expression=names[i],file=dir+'/expressions/'+String(i+1).padStart(2,'0')+'_'+expression+'.png';
  const resized=await sharp(p.input).resize({height:Math.round(p.height*target/p.median)}).png().toBuffer();
  await blank(size,size).composite([{input:resized,gravity:'south'}]).png().toFile(file);
  entry.items.push({id:i+1,expression,file,bounds:p.bounds});
  grid.push({input:await sharp(file).resize(384).png().toBuffer(),left:(i%4)*384,top:Math.floor(i/4)*384});
 }
 entry.square=dir+'/头像_方.png';entry.circle=dir+'/头像_圆.png';entry.sheet=dir+'/sheet.png';
 const side=Math.round(size*.78);
 await sharp(entry.items[0].file).extract({left:Math.floor((size-side)/2),top:Math.round(size*.13),width:side,height:side}).resize(512).png().toFile(entry.square);
 const disk=Buffer.from('<svg width="512" height="512"><circle cx="256" cy="256" r="255" fill="white"/></svg>');
 await sharp(entry.square).composite([{input:disk,blend:'dest-in'}]).png().toFile(entry.circle);
 await blank(1536,1152).composite(grid).png().toFile(entry.sheet);
}
