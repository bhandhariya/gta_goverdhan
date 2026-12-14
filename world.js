// Broad, smoothed terrain. Keep constructed pads and water level until surveyed.
function relief(X,Z){
 if(Math.abs(X)>1090||Z<-3300||Z>830)return 0;
 const fade=Math.max(0,Math.min(1,(Math.hypot(X,Z+230)-420)/240,(1090-Math.abs(X))/140,(Z+3300)/120,(830-Z)/120,(Z+2160)/450));
 if(!fade)return 0;
 const a=(X+1100)/25,b=(Z+3400)/25,i=Math.floor(a),j=Math.floor(b);
 const mix=(u,v,t)=>u+t*(v-u);
 function avg(k){let sum=0;for(let m=-3;m<=3;m++)for(let n=-3;n<=3;n++)sum+=dem[k+89*m+n]??dem[k];return sum/49}
 const k=i+j*89;
 return fade*(mix(mix(avg(k),avg(k+1),a-i),mix(avg(k+89),avg(k+90),a-i),b-j)-181);
}
const footSegments=network.lanes.filter(a=>['footway','steps','pedestrian'].includes(a.type)||['no','private'].includes(a.vehicle||a.access)).flatMap(a=>a.p.slice(1).map((p,i)=>[a.p[i],p]));
function noMotor(x,z){
 return footSegments.some(([[u,v],[a,b]])=>{
  const dx=a-u,dz=b-v,t=Math.max(0,Math.min(1,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz||1)));
  return (x-u-dx*t)**2+(z-v-dz*t)**2<1.1;
 });
}
function setupCrossing(){
 const [X,Z]=network.crossings[0][1],arms=[],r=.16;
 for(const sign of [-1,1]){
  const root=new T.Group();root.position.set(X+sign*17*sin(r),0,Z+sign*17*cos(r));root.rotation.y=r+(sign<0?PI:0);scene.add(root);
  part(-5.5,.66,0,.48,1.32,.48,0xf0a820,0,cube,root);
  const bar=new T.Group();bar.position.set(-5.5,1.18,0);root.add(bar);
  for(let i=0;i<11;i++)part(i+.5,0,0,1,.2,.15,i%2?0xffce35:0x181b1f,0,cube,bar);
  const lamp=part(-5.5,1.56,0,.31,.31,.31,0xff3312,0,leaf,root);
  arms.push({bar,lamp,root});
 }
 let closed=false;
 function update(dist,dt){
  closed=dist>=-875&&dist<-556;
  for(const {bar,lamp,root} of arms){
   root.visible=hypot(x-X,z-Z)<270;
   bar.rotation.z=max(0,min(1.49,bar.rotation.z+(closed?-1:1)*dt*.95));
   lamp.material.emissive.setHex(closed&&sin(clock*9)>0?0xff2200:0x100000);
  }
 }
 function stop(u,v){
  if(!closed)return false;
  const along=(u-X)*sin(r)+(v-Z)*cos(r),across=(u-X)*cos(r)-(v-Z)*sin(r);
  return abs(across)<6.5&&abs(abs(along)-17)<1.7;
 }
 return {update,stop,get closed(){return closed},X,Z};
}
function streetVehicle(model,kind){
 const root=new T.Group(),cycle=kind===1,rick=kind===0;
 const tire=new T.TorusGeometry(.44,.058,6,18),rim=new T.TorusGeometry(.375,.018,6,18);
 const body=model((p)=>{
  const width=rick?.48:0,R=cycle?.355:.26;
  for(const [X,Z] of [[0,-.79],[width,.7],...(rick?[[-width,.7]]:[])]){
   p(X,R,Z,R*2,R*2,R*2,0x171b1f,tire,0,PI/2);
   p(X,R,Z,R*2,R*2,R*2,0xbac1be,rim,0,PI/2);
   p(X,R,Z,.06,.06,R*1.5,0x909699);
   p(X,R,Z,.06,R*1.5,.06,0x909699);
  }
  p(0,.69,-.67,.07,.95,.07,0x757d85,cube,.24);
  p(0,1.13,-.55,.68,.065,.065,0x25282d);
  p(0,.51,0,.08,.09,1.44,0x226b70);
  p(0,.75,.12,.085,.58,.085,0x226b70,cube,.16);
  p(0,.94,.13,.42,.1,.51,0x292324);
  if(rick){
   p(0,.63,.48,1.24,.48,1.51,0x147c53);
   p(0,1.17,1.14,1.2,.6,.13,0x165349);
   for(const s of [-1,1])for(const b of [-.67,1.13])p(s*.58,1.32,b,.04,1.39,.04,0xbebdb6);
   p(0,2, .21,1.35,.17,2.18,0xf7b327);
   p(0,.81,-.7,1.15,.39,.18,0x228453);
  }else if(!cycle){
   p(0,.68,.39,.52,.5,.89,0xb82726,leaf);p(0,.71,-.65,.51,.73,.21,0xdf4732,cube,.23);
  }
  if(!cycle)p(0,1,-.81,.25,.14,.09,0xffefbe,leaf);
  p(0,1.29,.04,.48,.72,.33,cycle?0xec8026:0x376693,leaf,-.15);
  p(0,1.76,-.05,.26,.34,.29,0x9c6445,leaf);
  p(0,1.89,-.05,.29,.15,.31,0x27252a,leaf);
  for(const s of [-1,1]){
   p(s*.21,1.34,-.27,.11,.64,.13,0xb77155,cube,.98);
   p(s*.19,.77,-.09,.14,.58,.18,0x253348,cube,.55);
  }
 });
 root.add(body);scene.add(root);return root;
}
function reflectedLake(){
 const rt=new T.WebGLRenderTarget(512,288),mirror=new T.PerspectiveCamera(),matrix=new T.Matrix4(),aim=new T.Vector3();
 const compile=waterMat.onBeforeCompile,weight={value:0};
 waterMat.onBeforeCompile=s=>{
  compile(s);Object.assign(s.uniforms,{lakeMatrix:{value:matrix},lakeMap:{value:rt.texture},lakeWeight:weight});
  s.fragmentShader='uniform mat4 lakeMatrix;uniform sampler2D lakeMap;uniform float lakeWeight;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec4 rp=lakeMatrix*vec4(lakePos,1.);
   vec2 uv=rp.xy/rp.w*.5+.5+vec2(.003*n,.006*n2);
   if(rp.w>0.&&all(greaterThan(uv,vec2(0.)))&&all(lessThan(uv,vec2(1.))))
    outgoingLight=mix(outgoingLight,texture2D(lakeMap,uv).rgb,lakeWeight);
   #include <opaque_fragment>`);
 };
 let tick=0;
 return quality=>{
  weight.value=0;if(quality===0||hypot(x-60,z+400)>300)return;
  weight.value=.45;if(tick++%[5,3,1][quality])return;
  mirror.copy(cam);cam.getWorldDirection(aim);aim.y*=-1;
  mirror.position.y=.18-cam.position.y;mirror.up.set(0,-1,0);mirror.lookAt(aim.add(mirror.position));mirror.updateMatrixWorld();
  matrix.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
  const prev=renderer.shadowMap.autoUpdate;renderer.shadowMap.autoUpdate=false;
  waterMat.visible=ground.visible=false;renderer.setRenderTarget(rt);renderer.render(scene,mirror);
  renderer.setRenderTarget(null);ground.visible=waterMat.visible=true;renderer.shadowMap.autoUpdate=prev;
 };
}
