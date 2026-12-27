import fs from 'node:fs';
import sharp from 'sharp';
import {cfg,projects,read,write} from './catalog.mjs';
import {produce} from './produce.mjs';
import {createHash} from 'node:crypto';
const [cmd,slug,look,role,outfit,theme,identity,clothes]=process.argv.slice(2);
const valid=x=>/^[\p{L}\p{N}_-]{1,52}$/u.test(x)&&!/^(con|prn|aux|nul|com\d|lpt\d)$/i.test(x);
if(slug&&(!valid(slug)||!valid(look||'')))throw Error('请使用角色编号和服装编号，中英文、数字、下划线或短横线');
const dir='characters/'+slug+'/'+look;
if(cmd==='new'){
 if(!slug||!role||!outfit)throw Error('npm run new -- 角色编号 服装编号 "显示名" "服装名" ["主题" "外观" "服装细节"]');
 if(fs.existsSync(dir))throw Error('已经存在 '+dir);
 const prior=projects().find(p=>p.split('/')[1]===slug);
 fs.mkdirSync(dir,{recursive:true});
 write(dir+'/recipe.json',{role,outfit,theme:theme||'自由创作',identity:identity|| (prior&&read(prior+'/recipe.json').identity)||'依照所附角色设定图，锁定轮廓、脸型、眼睛、发型、颜色及标志性配件',
 clothes:clothes||outfit,style:'细致的日系动画立绘，干净描线，清晰的赛璐璐光影',portrait:'master.png',
 emotions:cfg.emotions,layout:'4x3',size:768});
}
if(!slug&&cmd!=='make')throw Error('请给出角色编号和服装编号');
const queue=slug?[dir]:projects();
for(const base of queue){
 const recipe=base+'/recipe.json', r=read(recipe);
 const {role,outfit,theme,identity,clothes,style,emotions,portrait,layout,size}=r;
 if(![role,outfit,theme,identity,clothes,style].every(x=>typeof x==='string'&&x.trim())||
 !/^master\.(png|jpe?g|webp)$/i.test(portrait)||!['4x3','3x2+3x2'].includes(layout)||![768,1024].includes(size)||
 !Array.isArray(emotions)||emotions.length!==12||new Set(emotions).size!==12||!emotions.every(x=>typeof x==='string'&&valid(x)))throw Error('请检查 '+recipe+' 的字段、排版、12 个不重复表情名和尺寸');
 const image=base+'/'+portrait,cols=layout==='4x3'?4:3,per=cols===4?12:6;
 const atlases=(cols===4?['atlas']:['A','B']).map(key=>base+'/'+key+'.png');
 const prompts=[base+'/portrait.txt',...atlases.map(x=>x.replace('.png','.txt'))];
 const common=role+'，'+identity+'。主题为'+theme+'，服装为'+outfit+'，'+clothes+'。'+style+'。';
 const texts=[common+'以角色原始设定图为身份参考，服装样图仅参考服装。单人正面全身站姿，构图从头顶至脚底，配件不得出框，手脚清楚，四周留白，不要地面投影。竖幅 9:16，透明背景 PNG，无水印、文字、对白、边框或其他人物。'];
 atlases.forEach((file,i)=>{
  const names=emotions.slice(i*per,(i+1)*per);
  texts.push(common+'严格参考已定稿的全身图和上半身近景，完全相同的服装、脸型、发饰、视角、光照、胸口裁线及头部大小，只调整表情。横幅，透明 PNG。'+cols+' 列 × '+(per/cols)+' 行，共 '+per+' 个互相分开的半身像，每格一个，头顶和肩膀完整，胸口水平截断，禁止跨格和相连。图像内禁止文字、字母、数字、气泡、分隔线、边框、水印或悬浮装饰。顺序从左至右、从上到下为 '+names.join('、')+'。');
 });
 if(['new','prompts'].includes(cmd)){
  prompts.forEach((file,i)=>fs.writeFileSync(file,texts[i]+'\n'));
  console.log('已准备',recipe,prompts);continue;
 }
 if(cmd==='refs'){
  const {width,height}=await sharp(image).metadata();
  fs.mkdirSync(base+'/refs',{recursive:true});
  for(const [name,h] of [['full',height],['upper',Math.ceil(height*.48)]]){
   await sharp(image).extract({left:0,top:0,width,height:h}).flatten({background:'#eeeef1'}).resize({height:1400,withoutEnlargement:true}).png().toFile(base+'/refs/'+name+'.png');
  }
  console.log('参考图',base+'/refs');continue;
 }
 if(cmd!=='make')throw Error('未知操作');
 if(!slug&&!fs.existsSync(base+'/output.json')&&![image,...atlases].every(f=>fs.existsSync(f))){console.log('跳过草稿',base);continue}
 for(const f of [image,...atlases,...prompts])if(!fs.existsSync(f))throw Error('缺少 '+f);
 const sha256=createHash('sha256').update(fs.readFileSync(image)).digest('hex').toUpperCase();
 const entry={dir:base,episode:base,role,costume:outfit,outfit,theme,title:theme,portrait:image,sha256,atlases,atlas:atlases[0],prompts,size,items:[]};
 await produce(entry,cols,per,emotions);
 write(base+'/output.json',entry);
 console.log('完成',base);
}
if(cmd==='make')await import('./gallery.mjs');
