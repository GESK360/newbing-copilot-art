// Import approved Codex outputs. Original input references stay out of the public tree.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import sharp from 'sharp';
import {projects,read} from './catalog.mjs';
const [role,look,stage,...sources]=process.argv.slice(2);
const dir='characters/'+role+'/'+look;
if(!projects().includes(dir)||!['portrait','expressions'].includes(stage))
 throw Error('npm run collect -- 角色编号 服装编号 portrait|expressions 文件 [文件 B]');
const recipe=read(dir+'/recipe.json');
const portrait=stage==='portrait';
if(!/^master\.(png|jpe?g|webp)$/i.test(recipe.portrait))throw Error('立绘文件名无效');
const targets=portrait?[recipe.portrait]:recipe.layout==='4x3'?['atlas.png']:['A.png','B.png'];
if(sources.length!==targets.length)throw Error('需要 '+targets.length+' 张图片，按 '+targets.join('、')+' 顺序传入');
const run=(file,...args)=>execFileSync(process.execPath,[fileURLToPath(new URL('./'+file+'.mjs',import.meta.url)),...args],{stdio:'inherit'});
const pending=[];
for(const [i,source] of sources.entries()){
 const file=path.join(dir,targets[i]);
 const bytes=fs.readFileSync(source);
 const image=sharp(bytes),meta=await image.metadata();
 const format=path.extname(file).slice(1).toLowerCase().replace(/^jpg$/,'jpeg');
 if(meta.format!==format)throw Error('格式不匹配，请提供 '+format+' 文件');
 if(!portrait&&(!meta.hasAlpha||(await image.stats()).channels[3].min!==0))throw Error('表情母版需要透明背景');
 if(fs.existsSync(file)){
  if(!fs.readFileSync(file).equals(bytes))throw Error('已有不同图片，保留原文件。请使用新服装编号，或审核后单独替换 '+file);
 }else pending.push({file,bytes});
}
for(const {file,bytes} of pending)fs.writeFileSync(file,bytes,{flag:'wx'});
if(portrait){
 run('studio','refs',role,look);
}else{
 run('studio','make',role,look);
 run('verify');
 const p=read(dir+'/output.json');
 console.log('待检查的立绘与表情',p.portrait,p.sheet);
 const q=new URLSearchParams({role:p.role,outfit:p.outfit,theme:p.theme});
 console.log('发布后查看', 'https://gesk360.github.io/newbing-copilot-art/#'+q);
}
