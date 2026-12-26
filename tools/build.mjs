import fs from 'node:fs';
import sharp from 'sharp';
import {createCanvas,loadImage,GlobalFonts} from '@napi-rs/canvas';
const {roles,emotions}=JSON.parse(fs.readFileSync('design.json','utf8'));
const font=['Microsoft YaHei','Noto Sans CJK SC','PingFang SC','Source Han Sans SC'].find(f=>GlobalFonts.has(f));
if(!font)throw Error('请先安装微软雅黑或 Noto Sans CJK SC 字体。');
const white='#ffffff',ink='#162547';
function art(w,h,bg){
  const c=createCanvas(w,h),g=c.getContext('2d');
  if(bg){g.fillStyle=bg;g.fillRect(0,0,w,h)}
  g.imageSmoothingQuality='high';g.lineJoin='round';return g;
}
function label(g,str,x,y,size,col,align='center',stroke=0){
  g.font='bold '+size+'px "'+font+'"'; g.textAlign=align;g.textBaseline='middle';
  if(stroke){g.strokeStyle=white;g.lineWidth=stroke;g.strokeText(str,x,y)}
  g.fillStyle=col;g.fillText(str,x,y);
}
function box(g,x,y,w,h,r,col){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=col;g.fill()}
async function fit(g,src,x,y,w,h){
 const img=await loadImage(src),ratio=Math.min(w/img.width,h/img.height);
 g.drawImage(img,x+(w-img.width*ratio)/2,y+h-img.height*ratio,img.width*ratio,img.height*ratio);
}
function save(g,file){fs.writeFileSync(file,g.canvas.toBuffer('image/png'))}
// Approximate grid lines are refined to the closest transparent gutter.
// Row and column offsets can differ by several pixels across sheets.
function cuts(hist,n){
 const stride=hist.length/n,edges=[0];
 for(let i=1;i<n;i++){
  const center=Math.round(i*stride);let best=-1,score=1e9;
  for(let p=center-24;p<=center+24;p++){
   const s=(hist[p-1]+hist[p]+hist[p+1])*100+Math.abs(center-p);
   if(s<score){best=p;score=s}
  }
  if(score>=100)throw Error('没有安全切线 '+i);
  edges.push(best);
 }
 return edges.concat(hist.length)
}
const preview=art(1600,1060,'#f5f7fc'),entries=[];
label(preview,'NewBing   /   Copilot',54,72,52,ink,'left');
label(preview,'周末日常    ×    星夜音乐会',1546,75,30,'#47577b','right');
fs.mkdirSync('preview',{recursive:true});
let card=0;
for(const [role,r] of Object.entries(roles))for(const [look,title] of Object.entries(r.looks)){
 const dir=role+'/'+look,x=40+card++*384;
 for(const name of ['expressions','stickers'])fs.mkdirSync(dir+'/'+name,{recursive:true});
 const portrait=dir+'/portrait.png',source=dir+'/sheet.png';
 const {data,info:{width:w,height:h}}=await sharp(source).extractChannel('alpha').raw().toBuffer({resolveWithObject:true});
 const rows=Array(h).fill(0),cols=Array(w).fill(0);
 data.forEach((v,i)=>{if(v>18){rows[Math.floor(i/w)]++;cols[i%w]++}});
 const xs=cuts(cols,4),ys=cuts(rows,3);
 const pack={role,look,title,portrait,source,items:[]};
 const captions=r.captions[look].split('|');
 box(preview,x,138,366,865,28,r.light);
 label(preview,role,x+183,196,33,r.color);
 label(preview,title,x+183,247,26,ink);
 await fit(preview,portrait,x+7,270,352,538);
 for(let j=0;j<12;j++){
   const a=j%4,b=Math.floor(j/4),name=String(j+1).padStart(2,'0')+'_'+emotions[j];
   const rect={left:xs[a],top:ys[b],width:xs[a+1]-xs[a],height:ys[b+1]-ys[b]};
   const clean=dir+'/expressions/'+name+'.png',sticker=dir+'/stickers/'+name+'.png';
   const cropped=await sharp(source).extract(rect).png().toBuffer();
   const {data:mask,info}=await sharp(cropped).extractChannel('alpha').raw().toBuffer({resolveWithObject:true});
   let bottom=-1,top=info.height,left=info.width,right=0;
   mask.forEach((p,i)=>{if(p>=16){const u=i%info.width,v=Math.floor(i/info.width);bottom=Math.max(v,bottom);top=Math.min(v,top);left=Math.min(left,u);right=Math.max(right,u)}});
   if(bottom-top<250 || right-left<260)throw Error('主体缺失 '+clean);
   // Preserve original pixels. The extra space aligns the bottom of every bust.
   const offset={left:Math.round(192-(left+right)/2),top:377-bottom};
   await sharp({create:{width:384,height:384,channels:4,background:'#00000000'}}).composite([{input:cropped,...offset}]).png().toFile(clean);
   const g=art(512,512),sprite=await loadImage(clean);
   const outline=art(512,512);
   outline.drawImage(sprite,30,0,452,452);
   outline.globalCompositeOperation='source-in';outline.fillStyle=white;outline.fillRect(0,0,512,512);
   for(let i=0;i<24;i++){let t=i*Math.PI/12;g.drawImage(outline.canvas,8*Math.cos(t),8*Math.sin(t))}
   g.drawImage(sprite,30,0,452,452);
   const line=captions[j],size=Math.min(76,Math.floor(440/line.length));
   label(g,line,256,443,size,r.color,'center',16);
   save(g,sticker);
   if([1,5,8].includes(j))await fit(preview,clean,x+8+116*[1,5,8].indexOf(j),844,116,126);
   pack.items.push({id:j+1,expression:emotions[j],caption:line,clean,sticker,rect,offset});
 }
 entries.push(pack);
}
save(preview,'preview/wardrobe.png');
const stickers=art(1440,1100,'#ebeff8');
for(const [i,p] of entries.entries()){
 const r=roles[p.role];
 label(stickers,p.role+'   /   '+p.title,36,40+270*i,26,r.color,'left');
 for(let j=0;j<6;j++)await fit(stickers,p.items[[0,2,4,6,9,11][j]].sticker,j*234+28,63+270*i,205,200);
}
save(stickers,'preview/stickers.png');
fs.writeFileSync('manifest.json',JSON.stringify(entries,null,2)+'\n');
console.log('Produced '+entries.length+' sets of '+emotions.length+' expressions and stickers.');
const template=fs.readFileSync('tools/gallery.html','utf8');
const embed=obj=>JSON.stringify(obj).replaceAll('<','\\u003c');
fs.writeFileSync('index.html',template.replace('__SETS__',()=>embed(entries)).replace('__ROLES__',()=>embed(roles)));
