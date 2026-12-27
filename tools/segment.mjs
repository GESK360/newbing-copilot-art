// Locate the main islands using opaque pixels. Keep antialiasing near each island.
export function islands(data,w,h,threshold=110){
 const N=w*h,labels=new Int32Array(N),queue=new Int32Array(N),parts=[];
 let id=0;
 for(let i=0;i<N;i++){
  if(labels[i]||data[i*4+3]<threshold)continue;
  let size=1,head=0,l=w,t=h,r=-1,b=-1;
  queue[0]=i;labels[i]=++id;
  while(head<size){
   let j=queue[head++],x=j%w,y=(j/w)|0;
   if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y;
   for(const m of [j-1,j+1,j-w,j+w]){
    if(m<0||m>=N||labels[m]||data[m*4+3]<threshold)continue;
    if((x===0&&m===j-1)||(x===w-1&&m===j+1))continue;
    labels[m]=id;queue[size++]=m;
   }
  }
  if(size>120)parts.push({id,l,t,r,b,size,x:(l+r)/2,y:(t+b)/2});
 }
 return {parts:parts.sort((a,b)=>b.size-a.size),labels};
}

export function separate(data,w,h,options={}){
 let regions;
 for(const threshold of [110,155,200,232,80]){
  const tmp=islands(data,w,h,threshold);
  if(tmp.parts.filter(p=>p.size>10000).length===(options.facesOnly?12:13)){regions=tmp;break}
 }
 if(!regions)throw Error('需检查连通域或增加此母版专有切线');
 const {parts,labels}=regions;
 const [full,...faces]=options.facesOnly?[null,...parts.slice(0,12)]:parts.slice(0,13);
 const ordered=full?[full]:[];
 faces.sort((a,b)=>a.y-b.y);
 const columns=options.columns||3;
 for(let i=0;i<faces.length;i+=columns)
  ordered.push(...faces.slice(i,i+columns).sort((a,b)=>a.x-b.x));
 if(full&&full.b-full.t<h*.76)throw Error('未识别全身像');
 const owner=new Uint8Array(labels.length),lookup=new Uint8Array(Math.max(...ordered.map(c=>c.id))+1);
 ordered.forEach((p,i)=>lookup[p.id]=i+1);
 for(let j=0;j<owner.length;j++)owner[j]=lookup[labels[j]]||0;
 // Restore the semitransparent outline of each island without sampling adjacent sprites.
 for(let step=0;step<5;step++){
  const last=owner.slice();
  for(let j=0;j<owner.length;j++){
   if(last[j]||data[4*j+3]<3)continue;
   owner[j]=last[j-w]||last[j+w]||(j%w&&last[j-1])||((j+1)%w&&last[j+1])||0;
  }
 }
 return ordered.map(({l,t,r,b},i)=>{
  const x=Math.max(0,l-6),y=Math.max(0,t-6),width=Math.min(w,r+7)-x,height=Math.min(h,b+7)-y;
  const pixels=Buffer.alloc(width*height*4);
  for(let v=0;v<height;v++)for(let u=0;u<width;u++){
   const j=(y+v)*w+x+u;
   if(owner[j]===i+1)data.copy(pixels,(v*width+u)*4,j*4,j*4+4);
  }
  return {pixels,width,height,anchorX:(l+r)/2-x,anchorY:b-y,bbox:[l,t,r,b]};
 });
}