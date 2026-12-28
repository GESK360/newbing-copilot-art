import fs from 'node:fs';
import path from 'node:path';
export const read=file=>JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));
export const write=(file,obj)=>fs.writeFileSync(file,JSON.stringify(obj,null,2)+'\n');
export const cfg=read('design.json');
export function projects(){
 return fs.existsSync('characters')?fs.globSync('characters/*/*/recipe.json').sort().map(f=>path.dirname(f).replaceAll('\\','/')):[];
}
export function catalog(){
 const legacy=cfg.episodes?.length?read('episodes/catalog.json'):[];
 const entries=[];
 for(const ep of cfg.episodes||[])for(const [role,costume] of Object.entries(ep.cast)){
  const p=legacy.find(row=>row.episode===ep.key&&row.role===role);
  if(!p)throw Error('重建旧版母版索引需要执行 npm run build');
  const base='episodes/'+ep.key+'/'+role;
  entries.push({...p,costume,theme:ep.theme,outfit:ep.outfit,title:ep.title,number:ep.number,dir:base,prompts:[base+'/prompt.txt'],atlases:[p.atlas],size:768,sha256:ep.options?.[role]?.sha256});
 }
 for(const dir of projects()){
  const file=dir+'/output.json';
  if(!fs.existsSync(file))continue;
  const p=read(file);
  if(p.dir!==dir)throw Error('路径变更后请重新制作 '+dir);
  const recipe=read(dir+'/recipe.json');
  if(recipe.episodeKey){
   const ep=cfg.episodes.find(e=>e.key===recipe.episodeKey);
   if(!ep||p.theme!==ep.theme||p.outfit!==ep.outfit)throw Error('请核对分集与服装 '+dir);
   entries.push({...p,episode:ep.key,number:ep.number,title:ep.title,costume:recipe.costume||p.outfit});
  }else entries.push(p);
 }
 return entries;
}
export const publicData=entries=>({repository:cfg.repository,defaultOutfit:cfg.defaultOutfit,entries:entries.map(({sha256,bounds,items,...p})=>({...p,items:items.map(({bounds,...item})=>item)}))});
export function render(data){
 return fs.readFileSync('tools/gallery.html','utf8').replace('__DATA__',()=>JSON.stringify(data).replaceAll('<','\\u003c'));
}