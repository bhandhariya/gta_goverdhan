// Offline survey register. Preserve missing tags as unknown.
const fs=require('fs'),zip=require('zlib');
const nodes=new Map(),ways=new Map();
for(const area of ['raw','north','west'])for(const e of require('./'+area+'.json').elements){
 if(e.type==='node')nodes.set(e.id,e);
 if(e.type==='way')ways.set(e.id,e);
}
const xy=n=>[+((n.lon-77.4629)*98800).toFixed(2),+((27.4954-n.lat)*110800).toFixed(2)];
const inside=([x,z])=>Math.abs(x)<=950&&z>=-3280&&z<=760;
const out={lanes:[],barriers:[],sectors:[],exits:[],crossings:[],boundary:null};
const geo={type:'FeatureCollection',features:[]};
function feature(type,points,properties){
 const ll=([x,z])=>[77.4629+x/98800,27.4954-z/110800];
 geo.features.push({type:'Feature',properties,geometry:{type,coordinates:type==='Point'?ll(points):type==='Polygon'?[points.map(ll)]:points.map(ll)}});
}
const cuts=[760,-130,-800,-2280,-3280];
for(let i=1;i<cuts.length;i++){
 const id='S-00'+i,a=cuts[i-1],b=cuts[i],poly=[[-950,a],[950,a],[950,b],[-950,b],[-950,a]];
 out.sectors.push({id,poly});feature('Polygon',poly,{id,status:'provisional game extent only'});
}
for(const n of nodes.values()){
 if(!inside(xy(n)))continue;
 if(n.tags?.barrier)out.barriers.push([n.id,xy(n),n.tags.barrier]);
 if(n.tags?.railway==='level_crossing')out.crossings.push([n.id,xy(n)]);
}
for(const {id,tags:t={},nodes:ids} of ways.values()){
 const p=ids.map(i=>xy(nodes.get(i)));
 if(!p.some(inside))continue;
 const road=t.highway&&!t.area;
 if(road){
  const info={id,type:t.highway,name:t.name||t.ref||'',access:t.access,vehicle:t.motor_vehicle||t.vehicle,foot:t.foot,oneway:t.oneway,width:t.width,field:'unchecked'};
  out.lanes.push({...info,p});feature('LineString',p,info);
 }
 if(!road&&t.railway!=='rail')continue;
 for(let i=1;i<p.length;i++){
  const a=p[i-1],b=p[i];if(inside(a)===inside(b))continue;
  for(const [k,q] of [[0,-950],[0,950],[1,-3280],[1,760]]){
   const f=(q-a[k])/(b[k]-a[k]);if(!(f>=0&&f<=1))continue;
   const v=a.map((u,j)=>j===k?q:u+f*(b[j]-u));if(!inside(v))continue;
   const kind=road?'road':'rail';out.exits.push({id,kind,v});feature('Point',v,{id,kind});
  }
 }
}
for(const [id,v,type] of out.barriers)feature('Point',v,{id,type});
for(const [id,v] of out.crossings)feature('Point',v,{id,type:'crossing'});
fs.writeFileSync('survey/working.geojson',JSON.stringify(geo));
fs.writeFileSync('data/network.js','const network='+JSON.stringify(out)+';');
console.log(out.lanes.length,out.barriers.length,out.exits.length,out.exits.filter(e=>e.kind==='rail'),out.crossings);
const h=zip.gunzipSync(fs.readFileSync(process.argv[2]));
if(h.length!==3601**2*2)throw Error('Expected 1 arc second HGT');
const grid=[];
for(let z=-3400;z<=900;z+=25)for(let x=-1100;x<=1100;x+=25){
 const i=Math.round((.4629+x/98800)*3600),j=Math.round((.5046+z/110800)*3600);
 const v=h.readInt16BE(2*(j*3601+i));if(v<0||v>500)throw Error('Check voids');grid.push(v);
}
console.log(Math.min(...grid),Math.max(...grid));
fs.writeFileSync('data/heights.js','const dem='+JSON.stringify(grid)+';');
