import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const script=html.split('<script>')[1].split('</script>')[0];
new vm.Script(script);
const pure=script.slice(script.indexOf('function match('),script.indexOf('function change('));
const match=vm.runInNewContext(pure+'; match');
const data=JSON.parse(script.split('const data=')[1].split(';\nconst {entries')[0]);
for(const p of data.entries){
 for(const f of p.items){
  const query={role:p.role,theme:p.theme,outfit:p.outfit,emotion:f.expression};
  assert(match(p,query));
  assert(!match(p,{...query,role:p.role+'!'}));
  assert.equal(match(p,{theme:'@custom'}),p.dir.startsWith('characters/'));
 }
}
for(const id of ['library','guide','viewer','prev','next','reset','home','save','cards','filters','raw','manual','docs','browse','repo','total','count','close','large','position','caption'])assert(html.includes('id="'+id+'"'),id);
console.log('已验证离线图集数据及每套造型的组合筛选');