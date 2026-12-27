import fs from 'node:fs';
import sharp from 'sharp';
const all=JSON.parse(fs.readFileSync('manifest.json','utf8'));
fs.mkdirSync('preview',{recursive:true});
const create=(width,height,background)=>sharp({create:{width,height,channels:4,background}});
const portraits=[],faces=[],plaid=[],base=[];
for(const [i,p] of all.entries()){
 if(i>=2){
 const k=i-2;
 const input=await sharp(p.portrait).resize(300,510).png().toBuffer();
 const x=20+(k%8)*262+Math.floor(k%8/2)*16;
 const y=18+Math.floor(k/8)*532;
 if(i%2===0)portraits.push({input:await create(524,516,['#e2eaff','#f1eafa','#e1eefa','#f5eae1','#edf0fa','#f1eafb','#dfeeee','#f8ebdf'][k>>1]).png().toBuffer(),left:x,top:y});
 portraits.push({input,left:x-19,top:y});
 }
 for(const [j,f] of p.items.entries()){
  const face=await sharp(f.file).resize(118).png().toBuffer();
  faces.push({input:face,left:12+j*120,top:8+i*121});
  if(i<2)base.push({input:await sharp(f.file).resize(200).png().toBuffer(),left:10+j%6*200,top:6+(Math.floor(j/6)+2*i)*204});
  if(i===10||i===11)plaid.push({input:await sharp(f.file).resize(200).png().toBuffer(),left:10+j%6*200,top:6+(Math.floor(j/6)+2*(i-10))*204});
 }
}
await create(2184,1084,'#fafbff').composite(portraits).png().toFile('preview/wardrobe.png');
await create(1464,2194,'#f4f5fc').composite(faces).png().toFile('preview/expressions.png');
await create(1220,824,'#ecf0fa').composite(plaid).png().toFile('preview/elevator.png');
await create(1220,824,'#ecf0fa').composite(base).png().toFile('preview/original.png');
