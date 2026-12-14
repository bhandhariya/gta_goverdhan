// Independent damage state for the driver and each struck traffic car.
function makeImpact(player,say,isTraffic=false){
  const shell=player.userData.shell,paint=shell.children[0].material;
  const pieces=shell.children.slice(0,4).map(o=>{
    o.geometry=o.geometry.clone();
    return {g:o.geometry,rest:o.geometry.attributes.position.array.slice()};
  });
  const parts=crashParts(player);
  const original=paint.color.clone();
  let auto=false;
  function select(n){
    cap=n;
    if(!isTraffic)document.querySelectorAll('[data-cap]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.cap)===n)));
  }
  function cancel(){auto=false}
  function toggle(){
    if(!driving||!health)return;
    audio();auto=!auto;
    say(auto?'BOOST ON  ·  '+cap+' km/h  ·  Space to brake':'BOOST OFF');
  }
  const sparks=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({color:0xffb53a}),28);
  const smoke=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial({color:0x524f4d,transparent:true,opacity:.28,depthWrite:false}),12);
  const temp=new T.Object3D();
  for(const m of [sparks,smoke]){m.frustumCulled=false;m.count=0;scene.add(m)}
  let health=100,cap=100,cooldown=0,shake=0,age=2,elapsed=0,railLock=false;
  if(!isTraffic){
    document.querySelectorAll('[data-cap]').forEach(b=>b.onclick=()=>{select(Number(b.dataset.cap));b.blur()});
    $('boost').onclick=()=>{toggle();$('boost').blur()};
    select(300);
  }
  const debris=Array.from({length:28},(_,i)=>({a:i*2.4,f:1+i%7,up:1+i%5}));
  const hitPoint=new T.Vector3();
  function cycle(){
    select(cap===300?100:cap+100);
    say('BOOST  '+cap+' km/h   ·   Shift + W');
  }
  function repair(){
    cancel();parts.restore();
    health=100;shake=0;cooldown=0;age=2;railLock=false;
    smoke.count=sparks.count=0;paint.color.copy(original);
    for(const {g,rest} of pieces){
      g.attributes.position.array.set(rest);g.attributes.position.needsUpdate=true;g.computeVertexNormals();
    }
    for(const o of shell.children.slice(4))o.visible=true;
    shell.rotation.set(0,0,0);
  }
  function crunch(force){
    if(!ac||muted)return;
    const buf=ac.createBuffer(1,Math.floor(ac.sampleRate*.38),ac.sampleRate);
    const a=buf.getChannelData(0);
    for(let i=0;i<a.length;i++){
      const t=i/ac.sampleRate;
      a[i]=force*((Math.random()*2-1)*.45*Math.exp(-12*t)+.44*sin(410*t-320*t*t)*Math.exp(-10*t));
    }
    const src=ac.createBufferSource();src.buffer=buf;const vol=ac.createGain();vol.gain.value=max(0,1-hypot(player.position.x-x,player.position.z-z)/100);src.connect(vol).connect(master);src.start();
  }
  function hit(speed,side,front,rail=false){
    if(health<=0||(!rail&&cooldown>0)||speed<1.8)return;
    const loss=rail?100:min(100,Math.round(2+speed*speed*.075));
    health=max(0,health-loss);cooldown=.42;age=0;
    const strength=min(1,.08+loss/85);
    shake=.26*strength;
    hitPoint.set(side,.68,front).applyAxisAngle(new T.Vector3(0,1,0),player.rotation.y).add(player.position);
    for(const {g,rest} of pieces){
      const p=g.attributes.position;
      for(let i=0;i<p.count;i++){
        const a=rest[i*3],b=rest[i*3+1],c=rest[i*3+2];
        const d=hypot(a-side,(b-.72)*.75,c-front);
        const amount=strength*max(0,1-d/(rail?3.55:2.05))**1.35;
        if(!amount)continue;
        const crease=sin(a*13+c*9+b*6)*.18;
        p.setXYZ(i,p.getX(i)-side*.68*amount,
          max(.22,p.getY(i)+(crease+(b>1.08?-.55:.16))*amount),
          p.getZ(i)-front*.46*amount);
      }
      p.needsUpdate=true;g.computeVertexNormals();
    }
    cancel();
    if(parts.strike(speed,side,front,rail,health))health=0;

    paint.color.copy(original).multiplyScalar(.46+.54*health/100);
    if(!isTraffic)crunch(strength);
    say(health===0?'CAR WRECKED   ·   R to reset':'IMPACT   −'+loss+'%');
  }
  function trainContact(speed){
    // The six cars follow the same rail tangent as the train render transform.
    const pos=player.position,sa=sin(railAngle),ca=cos(railAngle);
    const dx=pos.x-train.position.x,dz=pos.z-train.position.z;
    const along=dx*sa-dz*ca,across=dx*ca+dz*sa;
    const angle=-player.rotation.y,delta=angle-railAngle;
    const margin=1.55+abs(sin(delta))*2.12+abs(cos(delta))*.96;
    if(abs(across)>margin||along>9.5+2.12||along< -111.62){railLock=false;return}
    if(railLock)return;
    railLock=true;
    const side=across>=0?1:-1;
    const moving=speed>.6;
    const v=driving?velocity:0;
    const sideHit=-side*cos(delta),longHit=side*sin(delta);
    hit(max(abs(v),speed),sideHit,longHit*1.8,moving);
    const push=side*(margin+.6)-across;
    pos.x+=ca*push;pos.z+=sa*push;
    if(driving){x=pos.x;z=pos.z;velocity=0}
  }
  function tick(dt){
    parts.tick(dt);age+=dt;elapsed+=dt;cooldown-=dt;
    shake*=Math.exp(-6*dt);
    sparks.count=0;
    if(age<.72){
      for(const {a,f,up} of debris){
        const y=.68+age*up-7*age*age;
        if(y<.04)continue;
        temp.position.set(hitPoint.x+cos(a)*age*f,y,hitPoint.z+sin(a)*age*f);
        temp.rotation.set(age*f,a,age*15);temp.scale.set(.022,.025,.19*(1-age));
        temp.updateMatrix();sparks.setMatrixAt(sparks.count++,temp.matrix);
      }
      sparks.instanceMatrix.needsUpdate=true;
    }
    smoke.count=health<40?12:0;
    if(smoke.count){
      for(let i=0;i<12;i++){
        const t=(elapsed*.48+i/12)%1;
        temp.position.set(.34*sin(5*t+i),.87+2.65*t,-1.28+.82*t);
        temp.position.applyAxisAngle(new T.Vector3(0,1,0),player.rotation.y).add(player.position);
        temp.scale.setScalar(.08+.44*t);temp.rotation.set(i,t*5,0);temp.updateMatrix();smoke.setMatrixAt(i,temp.matrix);
      }
      smoke.instanceMatrix.needsUpdate=true;
    }
    if(isTraffic)return;
    const boost=driving&&health>0&&(auto||keys.ShiftLeft||keys.ShiftRight);
    $('condition').textContent=health?'CAR  '+health+'%':'WRECKED · K';
    $('condition').style.color=health>40?'#9ce1c5':'#ff9370';
    $('boost').textContent=!health?'WRECKED':auto?'STOP BOOST':boost?'BOOSTING':'⚡ BOOST';
    $('boost').setAttribute('aria-pressed',String(!!boost));
    $('boost').disabled=!health;
    $('boostHint').textContent=!health?'K · Repair here':auto?'Space · Brake':boost?'Shift + W · Active':'Choose km/h · Click BOOST';
    $('carInfo').hidden=!driving;
    if(shake>.002&&driving){cam.position.x+=sin(elapsed*119)*shake;cam.position.y+=cos(elapsed*94)*shake}
  }
  return {cycle,repair,hit,trainContact,tick,toggle,cancel,get auto(){return auto},get damage(){return parts.state},get health(){return health},get cap(){return cap}};
}
