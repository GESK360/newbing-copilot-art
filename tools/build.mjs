import fs from 'node:fs';
import sharp from 'sharp';
import {separate} from './segment.mjs';
const {episodes,emotions}=JSON.parse(fs.readFileSync('design.json','utf8'));
const transparent='#00000000';
const blank=(width,height,background=transparent)=>sharp({create:{width,height,channels:4,background}});
const entries=[],bad=[];
for(const ep of episodes)for(const [role,costume] of Object.entries(ep.cast)){
 const dir='episodes/'+ep.key+'/'+role,atlas=dir+'/atlas.png';
 if(!fs.existsSync(atlas)){bad.push(dir);continue}
 try{
 const {data,info:{width:w,height:h}}=await sharp(atlas).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 const sprites=separate(data,w,h,ep.options?.[role]);
 const original=ep.folder==='original';
 const portrait=dir+(original&&role==='Copilot'?'/portrait.jpeg':'/portrait.png'),sheet=dir+'/sheet.png';
 const entry={episode:ep.key,role,costume,atlas,portrait,sheet,items:[]},grid=[];
 fs.mkdirSync(dir+'/expressions',{recursive:true});
 const busts=sprites.slice(original?0:1);
 const crop=Math.max(...busts.map(s=>Math.max(s.bbox[2]-s.bbox[0],s.bbox[3]-s.bbox[1])))+12;
 for(const [idx,sp] of sprites.entries()){
  const i=idx+Number(original);
  const {pixels,width,height,anchorX,anchorY,bbox}=sp;
  const W=i?crop:800,H=i?crop:1360;
  const left=Math.round(W/2-anchorX),top=(i?crop-1:1320)-anchorY;
  if(left<0||top<0||left+width>W||(!i&&top+height>H))throw Error('unexpected bounds '+i+' '+JSON.stringify(bbox));
  const source=await sharp(pixels,{raw:{width,height,channels:4}}).extract({left:0,top:0,width,height:i?anchorY+1:height}).png().toBuffer();
  const frame=await blank(W,H).composite([{input:source,left,top}]).png().toBuffer();
  if(!i){
   fs.writeFileSync(portrait,frame);entry.bounds=bbox;
   entry.overlay=dir+'/overlay.png';
   const cut=await sharp(frame).extract({left,top,width,height}).resize({height:Math.round(927*height/(bbox[3]-bbox[1]+1))}).png().toBuffer({resolveWithObject:true});
   await blank(1672,941).composite([{input:cut.data,gravity:'centre'}]).png().toFile(entry.overlay);
   continue
  }
  const expression=emotions[i-1],file=dir+'/expressions/'+String(i).padStart(2,'0')+'_'+expression+'.png';
  await sharp(frame).resize(768).png().toFile(file);
  if(i===1){
   entry.square=dir+'/头像_方.png';entry.circle=dir+'/头像_圆.png';
   const side=Math.round(crop*.78);
   await sharp(frame).extract({left:Math.floor((crop-side)/2),top:Math.round(crop*.13),width:side,height:side}).resize(512).png().toFile(entry.square);
   const disk=Buffer.from('<svg width="512" height="512"><circle cx="256" cy="256" r="255" fill="white"/></svg>');
   await sharp(entry.square).composite([{input:disk,blend:'dest-in'}]).png().toFile(entry.circle);
  }
  entry.items.push({id:i,expression,file,bounds:bbox});
  grid.push({input:await sharp(frame).resize(384).png().toBuffer(),left:((i-1)%4)*384,top:Math.floor((i-1)/4)*384});
 }
 await blank(1536,1152).composite(grid).png().toFile(sheet);
 entries.push(entry);
 console.log(dir,'OK');
 }catch(e){console.error(dir,e.message);bad.push(dir)}
}
if(bad.length){console.error('Incomplete',bad);process.exit(1)}
fs.writeFileSync('manifest.json',JSON.stringify(entries,null,2)+'\n');
const template=fs.readFileSync('tools/gallery.html','utf8');
fs.writeFileSync('index.html',template.replace('__DATA__',()=>JSON.stringify({episodes,entries,emotions}).replaceAll('<','\\u003c')));
await import('./preview.mjs');
