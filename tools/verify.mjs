import fs from 'node:fs';
import sharp from 'sharp';
import {strict as assert} from 'node:assert';
import {createHash} from 'node:crypto';
import {islands} from './segment.mjs';
const packs=JSON.parse(fs.readFileSync('manifest.json')),cfg=JSON.parse(fs.readFileSync('design.json'));
const seen=new Set();
async function check(path,w,h,count){
 const bytes=fs.readFileSync(path);
 const {data,info}=await sharp(bytes).raw().toBuffer({resolveWithObject:true});
 if(w)assert(info.width===w&&info.height===h,path);
 assert.equal(info.channels,4,path);
 const sha=createHash('sha256').update(bytes).digest('hex');
 assert(!seen.has(sha),path);seen.add(sha);
 let border=0;
 for(let j=0;j<info.height*info.width;j++){
  if(j<info.width||j>=(info.height-1)*info.width||j%info.width===0||j%info.width===info.width-1)border=Math.max(border,data[j*4+3]);
 }
 if(w&&w!==768&&w!==512&&w!==1536)assert(border<10,'unsafe edge '+path);
 const large=islands(data,info.width,info.height).parts.filter(p=>p.size>10000);
 assert.equal(large.length,count,path);
 return large;
}
assert.equal(packs.length,18);
const gallery=fs.readFileSync('index.html','utf8');
assert(!gallery.includes('__DATA__')&&!gallery.includes('stickers/'));
for(const ep of cfg.episodes){
 const pair=packs.filter(p=>p.episode===ep.key);
 assert.deepEqual(pair.map(p=>p.role),['NewBing','Copilot']);
 for(const p of pair){
  assert.equal(p.items.length,12);
  const orig=ep.folder==='original';
  await check(p.atlas,0,0,orig?12:13);
  if(orig){
    const hash=createHash('sha256').update(fs.readFileSync(p.portrait)).digest('hex').toUpperCase();
    assert.equal(hash,p.role==='NewBing'?'C5F1FB0EBC2586A26E6F6FAB123F11B8C095BFB7E63C95B3957B99F3EB2D2310':'064BEDC8961263B02A820A0D00D34CC5629CA74055175524F36FCD5B72015085');
  }else {await check(p.portrait,800,1360,1);await check(p.overlay,1672,941,1)}
  await check(p.square,512,512,1);await check(p.circle,512,512,1);
  await check(p.sheet,1536,1152,12);
  for(const [i,f] of p.items.entries()){
   assert(f.id===i+1&&f.expression===cfg.emotions[i]&&gallery.includes(f.file));
   const [box]=await check(f.file,768,768,1);
   assert(box.b>=765&&box.r-box.l>320&&box.l>1&&box.r<766&&box.t>1,f.file);
  }
 }
}
console.log('Verified',seen.size,'unique transparent PNGs in',packs.length,'sets with',packs.length*12,'individual expressions.');

await import('./gallery-test.mjs');
