// Breakable components are local to each vehicle. Allocate only on first impact.
function crashParts(car){
  const shell=car.userData.shell,glass=shell.children[1],panels=car.userData.bumpers;
  const intact=glass.geometry.index.array.slice(), loose=[];
  const original=panels.map(o=>o.position.clone());
  const shards=new T.InstancedMesh(new T.TetrahedronGeometry(1),
    new T.MeshStandardMaterial({color:0x9de3fc,roughness:.15,metalness:.45,transparent:true,opacity:.83}),48);
  shards.frustumCulled=false;shards.count=0;scene.add(shards);
  const origin=new T.Vector3(), tmp=new T.Object3D();
  let glassAge=4,flip=0,direction=1,broken=0,spin=0,hop=0;
  function restore(){
    for(const [i,o] of panels.entries()){
      shell.add(o);o.position.copy(original[i]);o.rotation.set(0,0,0);
    }
    loose.length=0;shards.count=0;glassAge=4;flip=broken=spin=hop=0;
    glass.geometry.index.array.set(intact);
    glass.geometry.index.needsUpdate=true;
    glass.geometry.setDrawRange(0,intact.length);
    car.rotation.z=car.rotation.x=0;car.position.y=0;
  }
  function drop(index,force){
    const o=panels[index];
    if(o.parent!==shell)return;
    scene.attach(o);
    const sign=index===0?-1:1;
    const kick=new T.Vector3(direction*(2+force*2),1.65+force*2,sign*(1.4+force*1.2));
    kick.applyAxisAngle(new T.Vector3(0,1,0),car.rotation.y);
    loose.push({o,kick,age:0,spin:direction*(4+force*3)});
  }
  function shatter(side,front,hard){
    // Cull only the impacted window faces; never mutate traffic's shared mesh.
    const idx=glass.geometry.index.array,p=glass.geometry.attributes.position,kept=[];
    const rendered=min(idx.length,glass.geometry.drawRange.count);
    for(let n=0;n<rendered;n+=3){
      const a=idx[n],b=idx[n+1],c=idx[n+2];
      const x=(p.getX(a)+p.getX(b)+p.getX(c))/3,z=(p.getZ(a)+p.getZ(b)+p.getZ(c))/3;
      const cut=hard || (abs(front)>1 ? z*Math.sign(front)>.48 : x*Math.sign(side)>.42);
      if(!cut)kept.push(a,b,c);
    }
    if(kept.length===rendered)return;
    idx.fill(0);idx.set(kept);glass.geometry.index.needsUpdate=true;
    glass.geometry.setDrawRange(0,kept.length);
    origin.set(side*.78,1.28,front*.51);car.localToWorld(origin);glassAge=0;
    if(ac&&!muted){
      const data=ac.createBuffer(1,Math.floor(ac.sampleRate*.53),ac.sampleRate);
      const a=data.getChannelData(0);
      for(let i=0;i<a.length;i++){
        const t=i/ac.sampleRate;
        a[i]=.12*Math.exp(-6*t)*(sin(9320*t)+sin(16790*t)+Math.random()-.5)*abs(sin(t*59));
      }
      const src=ac.createBufferSource();src.buffer=data;const vol=ac.createGain();vol.gain.value=max(0,1-hypot(car.position.x-x,car.position.z-z)/100);src.connect(vol).connect(master);src.start();
    }
  }
  function strike(speed,side,front,rail,health){
    direction=side>0?-1:1;
    const force=min(1,speed/33);
    if(speed>=10||rail)drop(front>0?1:0,force);
    if(speed>=15||rail||health<55)shatter(side,front,rail||speed>=31);
    if(!flip&&(rail||speed>=46||(abs(side)>.58&&speed>=31))){
      flip=1;spin=4.4+min(2.5,speed*.032);hop=3.6+min(1.7,speed*.022);
      drop(front>0?0:1,force);
    }
    broken=panels.filter(o=>o.parent!==shell).length;
    return !!flip;
  }
  function tick(dt){
    if(flip){
      flip+=dt;
      const t=flip-1;
      // Keep wheels and roof above the ground as the centre of mass arcs.
      const angularTime=min(1,t*spin/(PI*1.52));
      const a=PI*(1-(1-angularTime)**1.52);
      const bounce=t>1?sin((t-1)*16)*Math.exp(-5*(t-1))*.19:0;
      car.rotation.z=direction*(a+bounce);
      const support=abs(sin(a+bounce))*.985+max(0,-cos(a+bounce))*1.57;
      car.position.y=support+max(0,hop*t-4.905*t*t);
    }
    for(const piece of loose){
      if(piece.age>2.4)continue;
      const {o,kick}=piece;
      piece.age+=dt;kick.y-=9.81*dt;o.position.addScaledVector(kick,dt);
      o.rotation.x+=piece.spin*dt;o.rotation.y+=piece.spin*.48*dt;
      if(o.position.y<.16){
        o.position.y=.16;kick.y=abs(kick.y)*.28;kick.x*=.73;kick.z*=.73;piece.spin*=.57;
      }
    }
    if(glassAge<1.5){
      glassAge+=dt;shards.count=0;
      for(let i=0;i<48;i++){
        const t=glassAge,a=i*2.4,vel=1+i%7;
        const y=origin.y+(i%9*.52)*t-4.905*t*t;
        if(y<.032)continue;
        tmp.position.set(origin.x+cos(a)*vel*t,y,origin.z+sin(a)*vel*t);
        tmp.scale.set(.034,.014,.055+.013*(i%5));tmp.rotation.set(9*t,a,12*t);
        tmp.updateMatrix();shards.setMatrixAt(shards.count++,tmp.matrix);
      }
      shards.instanceMatrix.needsUpdate=true;
    }
  }
  return {restore,strike,tick,get state(){return {bumpers:broken,glass:glass.geometry.drawRange.count<intact.length,flipped:!!flip}}};
}
