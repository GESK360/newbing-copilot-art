import fs from 'node:fs';
import sharp from 'sharp';
import {strict as assert} from 'node:assert';
import {createHash} from 'node:crypto';
import {catalog,read,render,publicData,cfg} from './catalog.mjs';
const packs=catalog();
assert.deepEqual(read('manifest.json'),JSON.parse(JSON.stringify(packs)),'请先运行 npm run gallery');
assert.equal(fs.readFileSync('index.html','utf8')===render(publicData(packs)),true,'首页需要重新生成');
const dirs=new Set();
async function check(file,width,height,bust=false){
 const {data,info}=await sharp(file).raw().toBuffer({resolveWithObject:true});
 assert(info.width===width&&info.height===height&&info.channels===4,file+' 规格不符');
 let left=width,right=-1,top=height,bottom=-1,transparent=0;
 for(let j=0;j<width*height;j++){
  const alpha=data[4*j+3];
  if(!alpha)transparent++;
  if(alpha<100)continue;
  const x=j%width,y=Math.floor(j/width);
  left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
 }
 assert(right>left&&bottom>top&&transparent>0,file+' 未检测到透明背景或主体');
 if(bust)assert(bottom>=height-5&&left>0&&right<width-1&&top>0,file+' 胸口未贴底或轮廓出界');
}
let count=0;
for(const p of packs){
 assert(!dirs.has(p.dir));dirs.add(p.dir);
 const custom=p.dir.startsWith('characters/');
 const r=custom?read(p.dir+'/recipe.json'):cfg;
 if(custom){
  for(const k of ['role','outfit','size','theme'])assert.equal(p[k],r[k],p.dir+' 配方变更后需重做');
  assert.equal(p.atlases.length,r.layout==='4x3'?1:2);
 }
 assert.equal(p.items.length,12);
 assert.deepEqual(p.items.map(f=>f.expression),r.emotions);
 for(const f of [p.portrait,...p.prompts,...p.atlases])assert(fs.statSync(f).size>0,f);
 const {width,height}=await sharp(p.portrait).metadata();assert(width&&height);
 if(p.sha256)assert.equal(createHash('sha256').update(fs.readFileSync(p.portrait)).digest('hex').toUpperCase(),p.sha256,p.portrait);
 for(const f of p.atlases)assert((await sharp(f).metadata()).hasAlpha,f);
 if(p.overlay)await check(p.overlay,1672,941);
 await check(p.square,512,512);await check(p.circle,512,512);
 await check(p.sheet,1536,1152);
 for(const [j,item] of p.items.entries()){
  assert.equal(j+1,item.id);await check(item.file,p.size,p.size,true);count++;
 }
}
console.log('已验证 '+packs.length+' 套造型，'+count+' 张表情，'+packs.length*2+' 张头像');
await import('./gallery-test.mjs');