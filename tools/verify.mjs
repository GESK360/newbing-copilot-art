import {readFileSync} from 'node:fs';
import {strict as assert} from 'node:assert';
import sharp from 'sharp';
import {createHash} from 'node:crypto';
const sets=JSON.parse(readFileSync('manifest.json','utf8')),seen=new Set();
async function check(path,w,h){
 const bytes=readFileSync(path), hash=createHash('sha256').update(bytes).digest('hex');
 assert(!seen.has(hash),'duplicate '+path);
 seen.add(hash);
 const meta=await sharp(bytes).metadata();
 assert(meta.width===w&&meta.height===h&&meta.hasAlpha,path);
 const mask=await sharp(bytes).extractChannel('alpha').raw().toBuffer();
 let border=0,solid=0,transparent=0;
 mask.forEach((a,i)=>{
  if(a>128) solid++;
  if(!a)transparent++;
  if(i%w===0||i%w===w-1||i<w||i>=w*(h-1))border=Math.max(border,a);
 });
 assert(transparent>w*h*.05&&solid>w*h*.1,path+' alpha');
 if(border>18) console.warn(path+' edge alpha '+border);
 assert(border<90,path+' clipped');
}
assert.equal(sets.length,4);
for(const s of sets){
 await check(s.portrait,1024,1536);
 await check(s.source,1448,1086);
 assert.equal(s.items.length,12);
 for(const [i,p] of s.items.entries()){
  assert.equal(p.id,i+1);assert(p.caption);
  await check(p.clean,384,384);await check(p.sticker,512,512);
 }
}
console.log('Verified '+seen.size+' unique RGBA PNGs including four source sheets.');
