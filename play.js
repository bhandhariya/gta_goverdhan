const T=THREE,$=id=>document.getElementById(id),scene=new T.Scene(),cam=new T.PerspectiveCamera(65,1,.1,650),renderer=new T.WebGLRenderer({canvas:$('game'),antialias:true});
function resize(){renderer.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
onresize=resize;resize();
const {sin,cos,atan2,hypot,PI}=Math,sky=0xadd7e8;
scene.background=new T.Color(sky);scene.fog=new T.FogExp2(0xf1dfc3,.0048);
scene.add(new T.HemisphereLight(0xfffaff,0xf2bd94,1.85));
const sun=new T.DirectionalLight(0xffe3b2,2.15);sun.position.set(-35,60,35);scene.add(sun);
let seed=716;
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const cube=new T.BoxGeometry(),leaf=new T.DodecahedronGeometry(.5),cone=new T.CylinderGeometry(.07,.5,1,12),cyl=new T.CylinderGeometry(.5,.5,1,16),batch=new Map,helper=new T.Object3D,mat=new T.MeshLambertMaterial();
function part(x,y,z,w,h,d,c,r=0,g=cube,parent=null){
 if(parent){let o=new T.Mesh(g,new T.MeshLambertMaterial({color:c}));o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.y=r;parent.add(o);return o}
 helper.position.set(x,y,z);helper.rotation.set(0,r,0);helper.scale.set(w,h,d);helper.updateMatrix();
 if(!batch.has(g))batch.set(g,[]);batch.get(g).push([helper.matrix.clone(),c])
}
function flush(){for(let [g,items] of batch){let m=new T.InstancedMesh(g,mat,items.length);items.forEach(([tr,c],i)=>{m.setMatrixAt(i,tr);m.setColorAt(i,new T.Color(c))});scene.add(m)}batch.clear()}
function label(txt,x,y,z,w,r,bg='#973818'){
 let canvas=document.createElement('canvas');canvas.width=512;canvas.height=100;let ctx=canvas.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,512,100);ctx.strokeStyle='#ffe5a0';ctx.lineWidth=5;ctx.strokeRect(5,5,502,90);ctx.fillStyle='#fff7de';ctx.font='bold 59px Nirmala UI';ctx.textAlign='center';ctx.fillText(txt,256,71,480);
 let tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;let o=new T.Mesh(new T.PlaneGeometry(w,w/5),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}));o.position.set(x,y,z);o.rotation.y=r;scene.add(o)
}
const blocks=[],roads=[];
function inside(x,z,p){let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){let [a,b]=p[i],[c,d]=p[j];if((b>z)!=(d>z)&&x<(c-a)*(z-b)/(d-b)+a)hit=!hit}return hit}
function polygon(p,h,c,y=0){
 let sh=new T.Shape(p.map(([x,z])=>new T.Vector2(x,-z))),g=new T.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false}),o=new T.Mesh(g,new T.MeshLambertMaterial({color:c}));o.rotation.x=-PI/2;o.position.y=y;scene.add(o)
}
part(0,-.6,-1200,5800,1,6200,0xc2b17c);
for(let p of town.water)polygon(p,.105,0x349eaa);
for(let p of town.platforms)polygon(p,.28,0xd6b490);
function segments(p,cb){for(let i=1;i<p.length;i++){let [x,z]=p[i-1],[u,v]=p[i],l=hypot(u-x,v-z);if(l>.1)cb(x,z,(u-x)/l,(v-z)/l,l,atan2(u-x,v-z))}}
for(let [p,w] of town.roads)segments(p,(x,z,a,b,l,r)=>{
 roads.push([x,z,a,b,l,w]);let X=x+a*l/2,Z=z+b*l/2;
 part(X,-.054,Z,w+1.5,.08,l+1,0xcbb59b,r);
 part(X,-.025,Z,w,.05,l+.6,w>=5?0x66676a:0x998b7c,r);
 if(w>=8)for(let i=2;i<l;i+=7)part(x+a*i,.012,z+b*i,.13,.02,2.7,0xffe7b0,r)
});
function onRoad(x,z,extra=0){return roads.some(([u,v,a,b,l,w])=>{let d=Math.max(0,Math.min(l,(x-u)*a+(z-v)*b));return (x-u-a*d)**2+(z-v-b*d)**2<(w/2+extra)**2})}
for(let p of town.rail)segments(p,(x,z,a,b,l,r)=>{
 part(x+a*l/2,.024,z+b*l/2,3.2,.06,l,0x655d57,r);
 for(let s of [-.84,.84])part(x+a*l/2+s*b,.12,z+b*l/2-s*a,.12,.12,l,0xb6b9b9,r);
 for(let i=0;i<l;i+=1.3)part(x+a*i,.062,z+b*i,2.5,.06,.24,0x493e34,r)
});
const colors=[0xe3a760,0xf2c896,0xc17855,0xd98d77,0x87b9b1,0xe4d6af];
for(let [p,id] of town.buildings)if(p.length>3 && !p.some(([a,b])=>hypot(a-60,b+244)<32||hypot(a+100,b+2790)<45)){polygon(p,4+rand()*7,colors[Math.floor(rand()*6)]);blocks.push(p)}
function tower(x,z,h){
 for(let i=0;i<6;i++)part(x,h+i*.63,z,5-i*.62,.68,5-i*.62,i%2?0xffcd83:0xf7ac66,0,cyl);
 part(x,h+5,z,2,3,2,0xe98a44,0,cone);part(x,h+7,z,.11,3,.11,0x763f28);part(x+.78,h+8,z,1.55,.86,.09,0xf34b10)
}
for(let x of [-24,-14,-4,6,16]){
 let z=10+(x+24)*.38;
 part(x,3,z,10,6,12,0xe99562);part(x,6,z,10.2,.6,12.6,0xffdb99);
 for(let k=-4;k<=4;k+=2){part(x+k,2.5,z+6,.48,5,.8,0xffd897,0,cyl);part(x+k,4.7,z+6,.85,.5,1,0xffeabb)}
 part(x,2,z+6.04,7,4,.08,0x874528);if(x===-4)part(x,8,z,5.6,4,5.6,0xffc07b,0,cyl);tower(x,z,x===-4?10:6);
 blocks.push([[x-5,z-6],[x+5,z-6],[x+5,z+6],[x-5,z+6]])
}
label('श्री दानघाटी मंदिर',-14,5.6,20.8,10,0);
function tree(x,z){
 let h=3+rand()*3;part(x,h*.5,z,.42,h,.42,0x715139,0,cyl);
 for(let i=-1;i<2;i++)part(x+i*1.2,h+rand()*2,z+rand(),3.7,3.7,3.7,[0x6d923d,0x467743,0x86a542][i+1],rand(),leaf);
 part(x,.019,z,4,.02,3,0x90845c,0,cyl)
}
const shops=[],names=['ब्रज मिष्ठान','लस्सी भंडार','राधे राधे','पूजा सामग्री','चाय घर','ब्रज बाजार'];
for(let [x,z,a,b,l,w] of roads){
 if(w<4||Math.abs(x)>650||z>500||z< -3090)continue;
 for(let i=5;i<l;i+=10)for(let side of [-1,1]){
 let X=x+a*i+b*side*(w/2+5.8),Z=z+b*i-a*side*(w/2+5.8);
 if((X>-36&&X<27&&Z>0&&Z<44)||hypot(X-60,Z+245)<34||(Z< -700&&rand()<.8)||onRoad(X,Z,4)||town.water.some(p=>inside(X,Z,p))||blocks.some(p=>inside(X,Z,p))||shops.some(([u,v])=>hypot(X-u,Z-v)<9)||Math.abs(X+116+(Z+2796)*.585)<32&&Z< -2250)continue;
 if(rand()<.24){tree(X,Z);continue}
 let r=atan2(-b*side,a*side),h=4+Math.floor(rand()*3)*3.2,c=colors[Math.floor(rand()*6)];
 shops.push([X,Z]);let local=(u,y,v,W,H,D,C)=>part(X+cos(r)*u+sin(r)*v,y,Z-sin(r)*u+cos(r)*v,W,H,D,C,r);
 local(0,h/2,0,8,h,7,c);local(0,h,0,8.4,.32,7.4,0xfce2ad);
 local(0,1.43,3.52,6.2,2.85,.1,0x424c4b);local(0,2.9,4.2,7.6,.2,1.7,rand()<.5?0x137579:0xc7472c);
 for(let j=4.8;j<h;j+=3.2){for(let u of [-2,0,2])local(u,j,3.53,1.2,1.6,.12,0x39535a);local(0,j-.9,3.8,7.8,.2,.9,0xffdda8)}
 if(hypot(X,Z)<160)label(names[Math.floor(rand()*6)],X+sin(r)*3.63,3.55,Z+cos(r)*3.63,5,r,'#146263')
 }
}
for(let i=0;i<10;i++)part(60,.05+i*.12,-259+i*1.45,42,.2,1.5,0xe1aa77);
for(let x of [44,76]){for(let i of [-2,2])part(x+i,3,-246,.5,4,.5,0xfad69c);tower(x,-246,5)}
label('मानसी गंगा',48,3,-245,8,0);
for(let i=0;i<160;i++){let a=rand()*PI*2;if(sin(a)>.24)continue;part(95+cos(a)*185,4,-425+sin(a)*192,14,8+rand()*9,11,colors[i%6],a)}
for(let i=0;i<170;i++){let d=rand()*500;tree(-100-d+rand()*100,90+d*1.1+rand()*55)}
blocks.push([[-76,-2816],[-58,-2816],[-58,-2776],[-76,-2776]]);part(-67,3,-2796,18,6,40,0xe2bb79);part(-67,6,-2796,21,.5,42,0xa74931);
label('गोवर्धन   GOVERDHAN',-76.2,4,-2796,14,-PI/2,'#aa6500');
for(let i=-5;i<=5;i++){let x=-98+i*8,z=-2796-i*13.68;part(x,2,z,.23,4,.23,0x545150);part(x,4,z,6,.25,16,0x3a7794,-.529)}
flush();
const train=new T.Group(),hero=new T.Group(),bike=new T.Group();scene.add(train,hero,bike);
const railAngle=atan2(475.7,813.36);
train.rotation.y=PI-railAngle;
for(let i=0;i<6;i++){
 let k=-i*20;
 const box=(x,y,z,w,h,d,c)=>part(x,y,k+z,w,h,d,c,0,cube,train);
 box(0,2.35,0,3.1,3.35,19,i?0x165da0:0xbc4e28);box(0,4.09,0,3.2,.24,19,0xd5d6c7);box(0,2.7,0,3.14,1.25,19,0xd2ebec);box(0,.62,0,2.4,.8,16,0x292e33);
 for(let j=-8;j<=8;j+=2)box(0,2.7,j,3.18,.86,1.42,0x1d3545);
 box(0,2.8,9.52,2.7,1,.1,0x193448)
}
function body(x,y,z,w,h,d,c,g=cube,p=hero){return part(x,y,z,w,h,d,c,0,g,p)}
let limbs=[];
for(let s of [-1,1]){limbs.push(body(s*.13,.45,0,.21,.83,.24,0x253552));limbs.push(body(s*.34,1.03,0,.17,.63,.21,0xc97943))}
body(0,1.12,0,.52,.67,.34,0x16818a);body(0,1.65,0,.43,.44,.42,0xc48659,leaf);body(0,1.81,.03,.47,.25,.46,0x2c2223,leaf);body(0,1.36,.2,.49,.13,.13,0xf59433);body(-.14,1.15,.23,.16,.45,.09,0xf59433);
for(let s of [-1,1]){body(0,.32,s*.76,.61,.18,.61,0x252629,cyl,bike).rotation.z=PI/2}
body(0,.62,0,.54,.42,1.63,0xb93829,cube,bike);body(0,.88,.2,.54,.15,1.2,0x312e2b,cube,bike);body(0,.96,-.77,.54,.57,.29,0xe54b29,cube,bike);body(0,1,-.94,.32,.23,.06,0xffdd90,cube,bike);
const shade=body(0,.035,0,1.1,.02,.85,0x4a453e,cyl,scene);
let x,z,yaw,ride=false,velocity=0,keys={},big=false,drag=false,clock=0,muted=false,ac,motor,railSound,visited=new Set,checkpoint=0;
const spots=[[-14,42,0,'दानघाटी मंदिर'],[60,-239,0,'मानसी गंगा'],[-100,-2782,-.48,'गोवर्धन स्टेशन']];
function jump(i){if(i===2){clock=0;last=-1};checkpoint=i;[x,z,yaw]=spots[i];velocity=0;ride=false;keys={}}
jump(0);
function audio(){
 if(ac)return;ac=new AudioContext();
 function tone(f){let o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.value=0;o.connect(g).connect(ac.destination);o.start();return [o,g.gain]}
 motor=tone(55);railSound=tone(85)
}
onkeydown=e=>{audio();keys[e.code]=true;if(e.repeat)return;
 if(e.code==='KeyE'){ride=!ride;velocity=0}
 if(e.code==='KeyR')jump(checkpoint);
 if(e.code==='KeyM'){big=!big;$('radar').classList.toggle('big',big)}
 if(e.code==='KeyV')muted=!muted;
 if(['1','2','3'].includes(e.key))jump(+e.key-1)
};
onkeyup=e=>keys[e.code]=false;onblur=()=>{keys={};drag=false;ac?.suspend()};onfocus=()=>ac?.resume();
$('game').onpointerdown=()=>{audio();drag=true};onpointerup=()=>drag=false;onpointermove=e=>{if(drag)yaw+=e.movementX*.006};
function blocked(X,Z){return Math.abs(X)>950||Z< -3280||Z>760||town.water.some(p=>inside(X,Z,p))||(!onRoad(X,Z)&& (blocks.some(p=>inside(X,Z,p))||shops.some(([a,b])=>hypot(X-a,Z-b)<4.35)))}
const ctx=$('map').getContext('2d');
function radar(){
 let n=big?Math.min(innerHeight-100,innerWidth-40):185,m=big?n/4400:.64;
 $('map').width=$('map').height=n;ctx.translate(n/2,n/2);ctx.scale(m,m);ctx.translate(big?0:-x,big?1280:-z);
 function draw(p,c,w){ctx.beginPath();for(let [a,b] of p)ctx.lineTo(a,b);ctx.fillStyle=ctx.strokeStyle=c;if(w){ctx.lineWidth=w;ctx.stroke()}else ctx.fill()}
 for(let p of town.water)draw(p,'#3288a0');for(let [p,w]of town.roads)draw(p,'#9dafa6',Math.max(w,1/m));for(let p of town.rail)draw(p,'#f5a76e',2/m);
 for(let [i,[u,v]]of spots.entries()){ctx.fillStyle='#ffd777';ctx.font='bold '+16/m+'px Arial';ctx.fillText(i+1,u,v)}
 ctx.translate(x,z);ctx.rotate(yaw);ctx.scale(1/m,1/m);draw([[0,-11],[7,8],[0,5],[-7,8]],'#fff')
}
let prev=performance.now(),last=-1;
function frame(now){
 let dt=Math.min(.053,(now-prev)/1000);prev=now;clock+=dt;
 const key=(a,b)=>Number(!!(keys[a]||keys[b]));
 yaw+=(key('KeyD','ArrowRight')-key('KeyA','ArrowLeft'))*dt*(ride?1.72:2.35);
 let move=key('KeyW','ArrowUp')-key('KeyS','ArrowDown');
 velocity+=((ride?(move<0?6:19):keys.ShiftLeft?8:4)*move-velocity)*Math.min(1,dt*(ride?3:14));
 let dx=sin(yaw)*velocity*dt,dz=-cos(yaw)*velocity*dt;
 if(dx&&!blocked(x+dx,z))x+=dx;if(dz&&!blocked(x,z+dz))z+=dz;
 let height=town.platforms.some(p=>inside(x,z,p))?.29:0;
 if(x>39&&x<81&&z< -237&&z> -260)height=Math.min((z+260)*.08,Math.max(0,(-237-z)*.16));
 hero.position.set(x,height+(ride?.19:0),z);bike.position.set(x,height,z);shade.position.set(x,height+.04,z);
 hero.rotation.y=bike.rotation.y=-yaw;bike.visible=ride;
 limbs.forEach((o,i)=>{o.rotation.x=ride?(i%2?1.1:-.72):Math.sin(clock*10)*Math.min(.61,Math.abs(velocity)*.14)*([1,-1,-1,1][i])});
 let t=(clock+19)%64;
 let dist=t<24?-390*(1-t/24)**2:t<32?0:560*((t-32)/32)**2;
 train.position.set(-103+sin(railAngle)*dist,0,-2818-cos(railAngle)*dist);
 if(ac){
 motor[0].frequency.value=52+Math.abs(velocity)*4;motor[1].setTargetAtTime(ride&&!muted?.042:0,ac.currentTime,.05);
 let near=Infinity;for(let i=0;i<6;i++)near=Math.min(near,hypot(x-train.position.x+sin(railAngle)*20*i,z-train.position.z-cos(railAngle)*20*i));
 railSound[1].setTargetAtTime(muted||dist===0?0:Math.max(0,1-near/100)*.06,ac.currentTime,.04);railSound[0].frequency.value=70+sin(clock*29)*8
 }
 let range=ride?6.4:4.8;
 for(let d=.5;d<range;d+=.4){let X=x-sin(yaw)*d,Z=z+cos(yaw)*d;if(shops.some(([a,b])=>hypot(X-a,Z-b)<4)||blocks.some(p=>inside(X,Z,p))){range=d;break}}
 cam.position.set(x-sin(yaw)*range,height+(ride?3.35:2.55),z+cos(yaw)*range);cam.lookAt(x+sin(yaw)*4,height+1.08,z-cos(yaw)*4);
 if(clock-last>.125){last=clock;radar();let ds=spots.map(([a,b])=>hypot(x-a,z-b)),idx=ds.indexOf(Math.min(...ds));if(ds[idx]<21)visited.add(idx);
 $('place').textContent=ds[idx]<100?spots[idx][3]:'गोवर्धन';
 $('hud').textContent=(ride?'Bike · '+Math.round(Math.abs(velocity)*3.6)+' km/h':'On foot')+'   •   '+visited.size+'/3 places   •   '+(muted?'Muted':'Sound on');
 $('tip').textContent=idx===2&&ds[idx]<100?'GDO  ·  '+(t<24?'Train arriving':t<32?'At platform':'Train departing') :visited.size===3?'✓ तीनों जगहें देख लीं • Free roam':'Explore  /  '+spots.map((p,i)=>visited.has(i)?'':p[3]+' '+Math.round(ds[i])+' m').filter(Boolean).join('   ·   ')
 }
 renderer.render(scene,cam);requestAnimationFrame(frame)
}
requestAnimationFrame(frame)


