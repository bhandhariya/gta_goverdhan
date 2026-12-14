// Slip angle = body heading minus direction of travel. Integrate the travel
// direction independently so steering cannot instantly rotate the velocity.
function createHandling(){
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const approach=(from,to,k,dt)=>from+(to-from)*(1-Math.exp(-k*dt));
  let steering=0, slip=0, yawRate=0, spin=0, intensity=0, hand=false;
  let score=0,best=0,comboTime=0,bankTime=0,roll=0,pitch=0,previous=0;
  let squeal;
  const tracks=createTyreEffects();
  function reset(clear=true){
    steering=slip=yawRate=spin=intensity=roll=pitch=previous=0;
    score=comboTime=bankTime=0; hand=false;
    tracks.breakLine();
    if(clear)tracks.clear();
    if(squeal)squeal.gain.setTargetAtTime(0,ac.currentTime,.03);
  }
  function evolve(dt,turn,gas,impact){
    hand=!!keys.KeyX && impact.health>0;
    const brake=!!keys.Space;
    if(brake||hand||gas<0)impact.cancel();
    if(impact.auto)gas=1;
    const boost=!hand&&(impact.auto||keys.ShiftLeft||keys.ShiftRight);
    const power=.45+.55*impact.health/100;
    const limit=(boost?impact.cap:100)*power/3.6;
    const slow=decel=>Math.sign(velocity)*Math.max(0,Math.abs(velocity)-dt*decel);
    if(!impact.health){velocity=0;reset(false);return {angle:yaw,path:yaw,brake:false}}
    if(brake)velocity=slow(17);
    else if(hand)velocity=slow(gas>0?3.4:6.8);
    else if(!gas)velocity=slow(1.15+.0016*velocity*velocity);
    else if(gas>0 && velocity>limit)velocity=Math.max(limit,velocity-5*dt);
    else{
      const force=gas*velocity<0?13:boost?18*power:(8-2.6*clamp(Math.abs(velocity)/28,0,1))*power;
      velocity=clamp(velocity+gas*force*dt,-8,limit);
    }
    // Grip-limited bicycle steering with progressive high-speed steering ratio.
    const steps=Math.ceil(dt*120)||1,h=dt/steps;
    let angle=yaw;
    for(let i=0;i<steps;i++){
      const speed=Math.abs(velocity);
      steering=approach(steering,turn,turn?7.8:11,h);
      const lock=.535/(1+.0042*speed*speed);
      const demand=velocity*Math.tan(steering*lock)/2.7;
      const grip=hand?5.6:brake?6.8:10.7;
      const limitRate=grip/Math.max(2,speed);
      const overload=clamp((Math.abs(demand)*speed-grip)/18,0,1);
      const fade=clamp((speed-3)/7,0,1);
      const counter=slip*demand<0;
      const goal=fade*Math.sign(demand)*(hand?1.07*Math.abs(steering):
        .035*Math.abs(steering)+.44*overload*clamp((speed-8)/14,0,1));
      const oldSlip=slip;
      const response=counter?5:hand?3.1:Math.abs(goal)>Math.abs(slip)?2.65:3.85;
      slip=approach(slip,goal,response,h);
      const pathTurn=clamp(demand+oldSlip*1.8,-limitRate,limitRate);
      yawRate=approach(yawRate,pathTurn,hand?5:9,h);
      angle+=yawRate*h+slip-oldSlip;
      spin=steering*lock;
      velocity=slow((.012*speed*speed+.8)*Math.sin(slip)**2/steps);
      roll=approach(roll,clamp(yawRate*velocity,-12,12)*.0058,6,h);
    }
    const accel=(velocity-previous)/Math.max(.001,dt);
    previous=velocity;
    pitch=approach(pitch,clamp(accel,-16,12)*.0028,6,dt);
    const speed=Math.abs(velocity);
    const skid=Math.max((Math.abs(slip)-.085)*1.9,hand?.77:0,brake&&speed>14?.38:0);
    intensity=clamp(skid,0,1)*clamp((speed-3)/6,0,1);
    return {angle,path:angle-slip,brake:hand||brake||gas*velocity<0};
  }
  function finish(dt,car,hit){
    if(hit){reset(false)}
    const moving=Math.abs(velocity);
    car.userData.shell.rotation.x=pitch;
    car.userData.shell.rotation.z=roll;
    for(const w of car.userData.tyres){
      const front=w.position.z<0;
      if(front||!hand)w.rotation.x-=velocity*dt/.345;
      w.rotation.y=front?-spin:0;
    }
    tracks.emit(dt,intensity);
    bankTime=Math.max(0,bankTime-dt);
    if(Math.abs(slip)>.18&&moving>6&&!hit){
      score+=Math.abs(slip)*moving*dt*9;comboTime=.65;
    }else if(score>0 && (comboTime-=dt)<=0){
      best=Math.max(best,Math.round(score));score=0;bankTime=2.5;
    }
  }
  function display(dt){
    if(!driving){intensity=0;tracks.breakLine()}
    tracks.animate(dt);
    if(ac&&!squeal){
      const noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);
      const data=noise.getChannelData(0);
      for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
      const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain();
      src.buffer=noise;src.loop=true;filter.type='bandpass';filter.Q.value=5;
      gain.gain.value=0;src.connect(filter).connect(gain).connect(ac.destination);src.start();
      squeal={gain:gain.gain,freq:filter.frequency};
    }
    if(squeal){
      squeal.gain.setTargetAtTime(muted?0:.29*intensity,ac.currentTime,.055);
      squeal.freq.setTargetAtTime(760+intensity*510+Math.abs(velocity)*5,ac.currentTime,.055);
    }
    const node=$('drift');
    node.hidden=!driving||(!hand&&intensity<.1&&!score&&bankTime<=0);
    if(!node.hidden)node.textContent=(score?'DRIFT  +'+Math.floor(score):hand?'HANDBRAKE':intensity>.1?'SKID':'BEST  '+best)+'   /   '+Math.round(Math.abs(slip)*180/Math.PI)+'°';
  }
  return {reset,evolve,finish,display,get steer(){return steering},get slip(){return slip},get score(){return score},get best(){return best},get effects(){return tracks.stats()}};
}

function createTyreEffects(){
  // Bounded ring of ground strips. Adjacent segments share contact edges.
  const count=900,marks=new T.BufferGeometry(),positions=new T.BufferAttribute(new Float32Array(count*18),3);
  const shade=new T.BufferAttribute(new Float32Array(count*18),3);
  const prev=[null,null];
  marks.setAttribute('position',positions);marks.setAttribute('color',shade);
  marks.setDrawRange(0,0);
  const rubber=new T.Mesh(marks,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.76,depthWrite:false}));
  rubber.frustumCulled=false;scene.add(rubber);
  let index=0,size=0,next=0,cool=0;
  const n=74,clouds=Array.from({length:n},()=>({life:0})),geo=new T.BufferGeometry();
  const points=new T.BufferAttribute(new Float32Array(n*3),3),ages=new T.BufferAttribute(new Float32Array(n),1);
  geo.setAttribute('position',points);geo.setAttribute('life',ages);
  const mist=new T.Points(geo,new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{pixels:{value:600}},
    vertexShader:`
    attribute float life;
    uniform float pixels;
    varying float opacity;
    void main(){
      vec4 mv=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*mv;
      gl_PointSize=clamp(pixels*(1.12+2.45*(1.-life))/max(1.,-mv.z),1.,210.);
      opacity=life*.43;
    }`,
    fragmentShader:`
    varying float opacity;
    void main(){
      vec2 d=gl_PointCoord-.5;
      float a=1.-smoothstep(.03,.50,length(d));
      gl_FragColor=vec4(.82,.84,.86,opacity*a);
      #include <colorspace_fragment>
    }`
  }));
  mist.frustumCulled=false;mist.renderOrder=4;scene.add(mist);
  function breakLine(){prev[0]=prev[1]=null}
  function clear(){index=size=next=cool=0;marks.setDrawRange(0,0);clouds.forEach(p=>p.life=0);breakLine()}
  function emit(dt,amount){
    if(amount<.09){breakLine();return}
    cool-=dt;
    const c=Math.cos(yaw),s=Math.sin(yaw);
    for(let i=0;i<2;i++){
      const dx=i?.884:-.884,px=x+c*dx-s*1.35,pz=z+s*dx+c*1.35;
      const edge=[px-c*.126,pz-s*.126,px+c*.126,pz+s*.126],old=prev[i];
      if(old&&Math.hypot(edge[0]-old[0],edge[1]-old[1])>.065){
        const y=.044;
        positions.array.set([old[0],y,old[1],old[2],y,old[3],edge[0],y,edge[1],
          edge[0],y,edge[1],old[2],y,old[3],edge[2],y,edge[3]],index*18);
        shade.array.fill(.005+.029*(1-amount),index*18,index*18+18);
        index=(index+1)%count;size=Math.min(count,size+1);
        marks.setDrawRange(0,size*6);positions.needsUpdate=shade.needsUpdate=true;
        prev[i]=edge;
      }else if(!old)prev[i]=edge;
      if(cool<=0){
        const p=clouds[next++%n];
        Object.assign(p,{x:px,y:.17,z:pz,life:1,amount,dx:(Math.random()-.5)*1.2-s*.85,dz:(Math.random()-.5)*1.2+c*.85});
      }
    }
    if(cool<=0)cool=.024+.038*(1-amount);
  }
  function animate(dt){
    mist.material.uniforms.pixels.value=renderer.domElement.height*.84;
    let active=false;
    clouds.forEach((p,i)=>{
      if(p.life>0){
        p.life=Math.max(0,p.life-dt/(.74+.65*p.amount));
        p.y+=dt*(.48+p.amount*.57);p.x+=dt*p.dx;p.z+=dt*p.dz;
        points.setXYZ(i,p.x,p.y,p.z);active=true;
      }
      ages.setX(i,p.life*(p.amount||0));
    });
    mist.visible=active;
    if(active)points.needsUpdate=ages.needsUpdate=true;
  }
  return {emit,animate,clear,breakLine,stats:()=>({marks:size,smoke:clouds.filter(p=>p.life>0).length})};
}
