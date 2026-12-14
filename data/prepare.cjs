const fs=require('fs'),nodes=new Map,ways=new Map;
for(const file of ['raw','north','west']){
 for(const e of require('./'+file+'.json').elements){
  if(e.type==='node')nodes.set(e.id,[+((e.lon-77.4629)*98800).toFixed(2),+((27.4954-e.lat)*110800).toFixed(2)]);
  if(e.type==='way')ways.set(e.id,e)
 }
}
const map={roads:[],rail:[],buildings:[],water:[],platforms:[],station:nodes.get(2275305004),waterTower:nodes.get(6305407770)};
for(const {id,tags:t={},nodes:ids} of ways.values()){
 const p=ids.map(i=>nodes.get(i));
 if(!p.some(([x,z])=>Math.abs(x)<1150&&z<900&&z>-3450))continue;
 if(t.highway&&!t.area)map.roads.push([p,({primary:11,secondary:10,tertiary:8,residential:5,service:4,footway:2,path:2,steps:2,track:3})[t.highway]||5]);
 if(t.railway==='rail')map.rail.push(p);
 if(t.railway==='platform')map.platforms.push(p);
 if(t.building&&id!==335565194)map.buildings.push([p,id]);
 if(t.natural==='water'||id===335565200)map.water.push(p);
 if(id===335565200)map.lake=p;
 if(id===910515825)map.line=p;
 if(id===673308052)map.danGhati=p;
 if(id===335565194)map.harideva=p;
}
fs.writeFileSync('data/map.js','const town='+JSON.stringify(map)+';')
console.log(map.station,map.line,map.lake.slice(0,3),map.roads.length,map.buildings.length,map.water.length,map.platforms)
