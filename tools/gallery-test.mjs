import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const {episodes}=JSON.parse(fs.readFileSync('design.json'));
const packs=JSON.parse(fs.readFileSync('manifest.json'));
const js=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
class Element {
 children=[];style={};
 append(...kids){this.children.push(...kids)}
 replaceChildren(...kids){this.children=kids}
 setAttribute(key,value){this[key]=String(value)}
}
const nodes={},events={},location={hash:''};
const document={querySelector:key=>nodes[key]??=new Element(),createElement:()=>new Element()};
vm.runInNewContext(js,{location,document,window:{addEventListener:(name,handler)=>events[name]=handler}});
const nav=nodes.nav.children;
assert.equal(nav.length,episodes.length);
function check(i){
 const ep=episodes[i];
 assert.equal(nodes.h2.textContent,ep.title);
 assert.deepEqual(nav.map(b=>b['aria-pressed']),episodes.map((_,j)=>String(j===i)));
 const figs=nodes.article.children;
 assert.equal(figs.length,2);
 const pair=packs.filter(p=>p.episode===ep.key);
 for(const [j,fig] of figs.entries()){
  const [info,body,links]=fig.children,p=pair[j];
  const [hero,faces]=body.children;
  assert.equal(info.textContent,p.role);
  assert.equal(hero.children[0].src,p.portrait);
  assert.deepEqual(faces.children.map(a=>a.children[0].src),p.items.map(f=>f.file));
  for(const a of [hero,...faces.children,...links.children]){
   assert.ok(fs.existsSync(a.href),a.href);
   assert.equal(a.download.split('.').pop(),a.href.split('.').pop());
  }
 }
}
assert.equal(episodes[0].title,'原版');
check(0);
nav.forEach((button,i)=>{button.onclick();location.hash='#'+location.hash;events.hashchange();check(i)});
events.keydown({key:'ArrowRight'});
assert.equal(location.hash,'00-original');
location.hash='#unknown';events.hashchange();check(0);
console.log('Default, episode navigation and downloads passed.');
