// Route on shared OSM vertices, never invent a straight road through a gap.
function makeRoutes(){
 const cache=new Map();
 function graph(mode){
  if(cache.has(mode))return cache.get(mode);
  const nodes=new Map();
  function point(p){const id=p.join();if(!nodes.has(id))nodes.set(id,{p,edges:[]});return nodes.get(id)}
  for(const a of network.lanes){
   if(['private','no'].includes((mode?a.vehicle:a.foot)||a.access))continue;
   if(mode&&['steps','footway','pedestrian','path','cycleway'].includes(a.type))continue;
   if(!mode&&a.type==='motorway')continue;
   if(['construction','proposed'].includes(a.type))continue;
   for(let i=1;i<a.p.length;i++){
    const from=point(a.p[i-1]),to=point(a.p[i]);
    if(!mode||a.oneway!=='-1')from.edges.push(to);
    if(!mode||!['1','yes','true'].includes(a.oneway))to.edges.push(from);
   }
  }
  cache.set(mode,nodes);return nodes;
 }
 const distance=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]);
 function route(from,to,mode){
  const nodes=graph(mode);
  function closest(p){let best=Infinity,found;for(const a of nodes.values()){
   const d=distance(a.p,p);if(d<best){best=d;found=a}
  }return found}
  const start=closest(from),end=closest(to);
  if(!start||!end||distance(start.p,from)>165)return [];
  const q=new Set([start]),ds=new Map([[start,0]]),prev=new Map();
  while(q.size){
   let a,minD=Infinity;
   for(const b of q){const f=ds.get(b)+distance(b.p,end.p);if(f<minD){minD=f;a=b}}
   q.delete(a);
   if(a===end){
    const result=[];while(a){result.push(a.p);a=prev.get(a)}
    return result.reverse();
   }
   for(const b of a.edges){
    const d=ds.get(a)+distance(a.p,b.p);
    if(d<(ds.get(b)??Infinity)){prev.set(b,a);ds.set(b,d);q.add(b)}
   }
  }
  return [];
 }
 return route;
}
function makeJourney(){
 const places=[
  [-19,41,'Daan Ghati Mandir','दानघाटी मंदिर'],
  [60,-239,'Manasi Ganga Ghat','मानसी गंगा घाट'],
  [-100,-2782,'Goverdhan Station · GDO','गोवर्धन स्टेशन · GDO'],
  [134,-152,'Harideva Mandir','हरिदेव मंदिर'],
  [crossing.X,crossing.Z,'MDR143W crossing','MDR143W फाटक'],
  [100,-19,'Govardhan Water Tower','गोवर्धन जल मीनार'],
  [-169,-216,'Govardhan Town Center','गोवर्धन नगर केंद्र'],
  [215,149,'Bazaar Chowk East','बाज़ार चौक पूर्व'],
  [545,185,'Mathura Road Exit','मथुरा मार्ग निकास'],
  [-443,10,'Deeg Road Exit','डीग मार्ग निकास'],
  [24,54,'Daan Ghati Bazaar','दानघाटी बाज़ार'],
  [-395,-2318,'Alwar Rail Exit','अलवर रेल निकास'],
  [80,-3131,'Mathura Rail Exit','मथुरा रेल निकास']
 ];
 const route=makeRoutes();
 let destination=-1,path=[],anchor=[],lastMode,updated=-10,activity=-1,stage=0,progress=0;
 const trips=[[[48,-241],[70,-241]], [[-100,-2782],[-94,-2799]],places.slice(0,4),[[-19,41],[60,-239],[134,-152]],[[-19,41],[60,-239],[-100,-2782]]];
 const ribbonGeo=new T.BufferGeometry();
 const ribbon=new T.Line(ribbonGeo,new T.LineBasicMaterial({color:0x22e9d9,transparent:true,opacity:0.85}));
 ribbon.frustumCulled=false;ribbon.visible=false;scene.add(ribbon);
 const L=(a,b)=>prefs.hi?b:a;
 function list(){
  const term=$('find').value.trim().toLowerCase().replace('goverdhan','govardhan');
  $('results').replaceChildren();
  places.forEach((p,i)=>{
   if(!p.slice(2).join(' ').toLowerCase().replace('goverdhan','govardhan').includes(term))return;
   const b=document.createElement('button');b.textContent=(i+1)+' · '+p[prefs.hi?3:2];
   b.onclick=()=>{cancel();destination=i;closePanel()};$('results').append(b);
  });
  if(!$('results').children.length)$('results').textContent=L('No matches','कोई परिणाम नहीं');
 }
 function cancel(){activity=destination=-1;stage=progress=0;path=[];anchor=[];updated=-10;$('guide').hidden=true;ribbon.visible=false}
 function start(id){
  cancel();if(city.inJob)city.start();jump([1,2,0,0,0][id]);activity=id;closePanel();
 }
 function tick(){
  const goal=activity>=0?trips[activity][stage]:places[destination]||city.goal;
  $('guide').hidden=!goal;
  if(!goal)return;
  const dist=hypot(x-goal[0],z-goal[1]),mode=driving||ride;
  const activityName=[L('Ghat walk','घाट भ्रमण'),L('Platform walk','प्लेटफ़ॉर्म भ्रमण'),L('Town tour','नगर यात्रा'),L('Mandir circuit','मंदिर यात्रा'),L('Passenger taxi','यात्री सवारी')][activity];
  if(activity>=0&&dist<(activity===4?10:5)&&(activity===2||activity===4||!mode)){
   if(++stage>=trips[activity].length){if(activity===4)city.cash+=300;city.say(activityName+L(' complete',' पूरा')+(activity===4?' · + ₹300':''));cancel();return}
   return;
  }
  if(destination>=0&&dist<9){city.say(L('Arrived','पहुँच गए'));cancel();return}
  if(goal!==anchor||lastMode!==mode||clock-updated>1.25||clock<updated){
   anchor=goal;lastMode=mode;updated=clock;path=route([x,z],goal,mode);
   if(path.length>=2){
    const pts=path.map(([px,pz])=>new T.Vector3(px,(typeof relief==='function'?relief(px,pz):0)+0.22,pz));
    ribbonGeo.setFromPoints(pts);ribbon.visible=true;
   }else ribbon.visible=false;
  }
  const last=path.at(-1);
  let text=activity>=0?activityName+' '+(stage+1)+'/'+trips[activity].length:destination>=0?goal[prefs.hi?3:2]:L('Delivery','डिलीवरी');
  let nextPt=goal,turnHint='';
  if(path.length>=3){
    const idx=path.findIndex(p=>hypot(p[0]-x,p[1]-z)>12);
    if(idx>0&&idx<path.length-1){
      nextPt=path[idx];
      const a1=atan2(path[idx][0]-x,z-path[idx][1]);
      const a2=atan2(path[idx+1][0]-path[idx][0],path[idx][1]-path[idx+1][1]);
      const da=((a2-a1+3*PI)%(2*PI))-PI;
      if(abs(da)>0.45)turnHint=' · '+(da>0?L('↱ Turn right in ','↱ दाएँ मुड़ें '):L('↰ Turn left in ','↰ बाएँ मुड़ें '))+Math.round(hypot(nextPt[0]-x,nextPt[1]-z))+' m';
    }
  }
  const angle=atan2(nextPt[0]-x,z-nextPt[1])-yaw;
  $('guide').textContent=text+' · '+Math.round(dist)+' m '+(abs(sin(angle))<.3?cos(angle)>0?'↑':'↓':sin(angle)>0?'→':'←')+turnHint+
   (!last?L(' · No connected route',' · रास्ता नहीं मिला'):mode&&hypot(last[0]-goal[0],last[1]-goal[1])>15?L(' · Walk last stretch',' · आगे पैदल जाएँ'):'');
 }
 function overlay(ctx,m){
  if($('guide').hidden)return;
  ctx.beginPath();for(const p of path)ctx.lineTo(...p);
  ctx.strokeStyle='#22e9d9';ctx.lineWidth=4/m;ctx.stroke();
  ctx.beginPath();ctx.arc(anchor[0],anchor[1],6/m,0,PI*2);ctx.fillStyle='#ff7945';ctx.fill();
 }
 return {tick,list,cancel,start,overlay,places,get activity(){return activity},get path(){return path}};
}
