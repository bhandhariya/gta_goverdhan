// Dynamic street actors. Bake the rigid pieces of each model into a single draw.
function createStreet(){
  const rubber=0x1c2027, glass=0x233d50, steel=0xb3c0c5;
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.58,metalness:.11});
  function model(build){
    const pos=[],norm=[],rgb=[];
    function piece(X,Y,Z,w,h,d,color,g=cube,pitch=0,roll=0){
      const m=new T.Matrix4().compose(new T.Vector3(X,Y,Z),new T.Quaternion().setFromEuler(new T.Euler(pitch,0,roll)),new T.Vector3(w,h,d));
      const nm=new T.Matrix3().getNormalMatrix(m),v=new T.Vector3(),c=new T.Color(color);
      const {position:p,normal:n}=g.attributes;
      for(let i=0;i<(g.index?.count??p.count);i++){
        const j=g.index?g.index.getX(i):i;
        pos.push(...v.fromBufferAttribute(p,j).applyMatrix4(m).toArray());
        norm.push(...v.fromBufferAttribute(n,j).applyNormalMatrix(nm).toArray());
        rgb.push(c.r,c.g,c.b);
      }
    }
    build(piece);
    const geo=new T.BufferGeometry();
    for(const [k,a] of [['position',pos],['normal',norm],['color',rgb]])geo.setAttribute(k,new T.Float32BufferAttribute(a,3));
    const obj=new T.Mesh(geo,material);obj.castShadow=obj.receiveShadow=true;return obj;
  }
  const {car,hatch,ball}=makeStreetModels(model);
  const player=car(0xf05a1e);
  const tag=document.createElement('canvas');tag.width=256;tag.height=56;
  const ink=tag.getContext('2d');ink.fillStyle='#fff4cb';ink.fillRect(0,0,256,56);
  ink.fillStyle='#1c2632';ink.font='bold 38px Arial';ink.textAlign='center';ink.fillText('BRAJ  01',128,42);
  const plateMap=new T.CanvasTexture(tag);plateMap.colorSpace=T.SRGBColorSpace;
  const plate=new T.Mesh(new T.PlaneGeometry(.62,.16),new T.MeshBasicMaterial({map:plateMap}));
  plate.position.set(0,.02,.146);player.userData.bumpers[1].add(plate);
  const brake=new T.Mesh(new T.BoxGeometry(1.25,.064,.06),new T.MeshBasicMaterial({color:0xff3424}));
  brake.position.set(0,.853,2.17);player.userData.shell.add(brake);
  const revMat=new T.MeshBasicMaterial({color:0xffffff});
  const revL=new T.Mesh(new T.BoxGeometry(.22,.09,.05),revMat),revR=revL.clone();
  revL.position.set(-.62,.76,2.18);revR.position.set(.62,.76,2.18);
  const indLMat=new T.MeshBasicMaterial({color:0xffa014}),indRMat=new T.MeshBasicMaterial({color:0xffa014});
  const indLF=new T.Mesh(new T.BoxGeometry(.18,.09,.05),indLMat),indLB=indLF.clone();
  const indRF=new T.Mesh(new T.BoxGeometry(.18,.09,.05),indRMat),indRB=indRF.clone();
  indLF.position.set(-.82,.74,-2.16);indLB.position.set(-.82,.76,2.18);
  indRF.position.set(.82,.74,-2.16);indRB.position.set(.82,.76,2.18);
  revL.visible=revR.visible=indLF.visible=indLB.visible=indRF.visible=indRB.visible=false;
  player.userData.shell.add(revL,revR,indLF,indLB,indRF,indRB);
  // Alternate driveable vehicle bodies: Compact Hatchback & E-Rickshaw
  const erickMesh=streetVehicle(model,0);erickMesh.visible=false;
  const hatchMesh=hatch(0x2284a8);hatchMesh.visible=false;
  let vehicleType=0,signal=0,signalYaw=0,highBeam=false;
  const headMat=new T.MeshBasicMaterial({color:0xfff6d4});
  const headL=new T.Mesh(new T.BoxGeometry(.3,.12,.06),headMat),headR=headL.clone();
  headL.position.set(-.64,.74,-2.16);headR.position.set(.64,.74,-2.16);
  const beam=new T.SpotLight(0xfff1cc,0,55,Math.PI/4.5,.45,1.2);
  beam.position.set(0,.85,-2.1);const beamTarget=new T.Object3D();beamTarget.position.set(0,.1,-22);
  player.userData.shell.add(headL,headR,beam,beamTarget);beam.target=beamTarget;
  const paints=[0xf05a1e,0xf4f6f8,0xf5b82e,0x1c6b8c,0x9c2828];let paintIdx=0;
  // Left-hand traffic uses the mapped main street, then turns around outside town centre.
  const route=[[-443,10],[-374,16],[-323,31],[-284,42],[-252,40],[-193,29],[-136,25],[-79,24],[-57,25],[-42,27],[-22,33],[-1,43],[18,52],[24,54],[103,95],[159,123],[207,146],[215,149],[223,137],[252,132],[317,117],[357,113],[393,125],[462,151],[545,185]];
  const lengths=[0];
  for(let i=1;i<route.length;i++)lengths.push(lengths.at(-1)+hypot(route[i][0]-route[i-1][0],route[i][1]-route[i-1][1]));
  const total=lengths.at(-1);
  function sample(d,lane){
    let i=1;while(i<lengths.length-1&&lengths[i]<d)i++;
    const [u,v]=route[i-1],len=lengths[i]-lengths[i-1],a=(route[i][0]-u)/len,b=(route[i][1]-v)/len;
    return [u+a*(d-lengths[i-1])+b*lane,v+b*(d-lengths[i-1])-a*lane,atan2(a,-b)];
  }
  const traffic=Array.from({length:14},(_,i)=>({obj:car([0xf2ece1,0x33849b,0x434858,0xc53c32,0xf4ba32][i%5]),d:(lengths[10]+(i%7)*total/7+(i<7?46:23))%total,dir:i<7?1:-1}));
  for(let i=0;i<6;i++)traffic.push({local:true,obj:streetVehicle(model,i%3),d:(lengths[10]+i*153+14)%total,dir:i%2?-1:1,pace:[5,3.4,6][i%3]});
  // Multi-street AI on secondary/tertiary town lanes
  const sideLanes=network.lanes.filter(a=>['tertiary','residential'].includes(a.type)&&a.p.length>=2&&hypot(a.p[0][0],a.p[0][1])<650);
  for(let i=0;i<Math.min(5,sideLanes.length);i++){
    const pts=sideLanes[(i*7)%sideLanes.length].p;
    let len=0;for(let k=1;k<pts.length;k++)len+=hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]);
    if(len>15)traffic.push({side:pts,sideLen:len,obj:i%2?streetVehicle(model,0):car([0xe8dfc8,0x4c7c94,0xc86438][i%3]),d:len*.3,dir:1,pace:5.5});
  }
  // A stationary car on the optional proving ground, never on the town map.
  for(let i=0;i<4;i++)traffic.push({rail:true,obj:car(i%2?0xe9bf5a:0xf4f1e9),d:32+40*(i%2),dir:i<2?-1:1});
  const target={obj:car(0x168299),test:true};
  target.obj.visible=false;
  traffic.push(target);
  const skin=[0xbd7543,0x925133,0xd89b6a,0x864728],colors=[0x25859c,0xffaa32,0xb9345d,0x447c55,0x604f9c,0xe8d6a8,0xe44e32];
  const people=[];
  const torso=new T.LatheGeometry([[.001,.80],[.185,.81],[.165,.98],[.158,1.09],[.198,1.27],[.209,1.357],[.185,1.405],[.075,1.448],[.001,1.45]].map(([a,b])=>new T.Vector2(a,b)),14);
  const lower=new T.CylinderGeometry(.144,.222,.52,14);
  const sleeve=new T.CylinderGeometry(.058,.072,.245,10);
  const pants=new T.CylinderGeometry(.092,.067,.42,10);
  const shin=new T.CylinderGeometry(.068,.049,.37,10);
  const forearm=new T.CylinderGeometry(.053,.034,.243,10);
  function walker(i){
    const root=new T.Group(),dress=colors[i%7],face=skin[i%4],long=i%3===0;
    const hair=i%4===2?0x432b20:0x221c19,cloth=i%2?0x283657:0x5c4538;
    const accent=[0xfec94e,0xe9e1c6,0x912037,0x26767a][i%4];
    root.add(model(b=>{
      b(0,0,0,1,1,.712,dress,torso);
      b(0,1.46,0,.136,.155,.139,face,cyl);
      b(0,1.62,-.018,.238,.312,.261,face,ball);
      b(0,1.699,-.002,.251,.202,.276,hair,ball);
      b(0,1.627,.057,.242,.23,.164,hair,ball);
      b(0,1.597,-.145,.048,.068,.046,face,ball);
      b(0,1.551,-.131,.07,.011,.012,0x783e31,ball);
      for(const side of [-1,1]){
        b(.114*side,1.607,.001,.041,.082,.051,face,ball);
        b(.047*side,1.633,-.136,.028,.016,.015,0x211712,ball);
        b(.049*side,1.654,-.133,.05,.012,.018,hair,ball);
        b(.19*side,1.345,0,.15,.17,.17,dress,ball);
      }
      if(long){
        b(0,.85,0,1,.97,.78,dress,lower);
        b(0,.612,0,.445,.037,.346,accent,cyl);
        b(.02,1.17,-.134,.145,.556,.044,accent,ball,0,-.44);
        b(0,1.57,.147,.165,.16,.173,hair,ball);
      }else if(i%5===0){
        b(0,1.736,.01,.292,.183,.321,0xef8025,ball);
        b(0,1.4,.01,.295,.108,.268,accent,ball);
      }else{
        b(0,1.415,0,.2,.075,.178,dress,cyl);
        b(0,.89,0,.374,.054,.272,cloth,cyl);
      }
    }));
    const limbs=[];
    for(const side of [-1,1]){
      const leg=model(b=>{
        b(0,-.195,0,1,1,1,cloth,pants);
        b(0,-.39,0,.138,.157,.145,cloth,ball);
      });
      const calf=model(b=>{
        b(0,-.181,0,1,1,1,cloth,shin);
        b(0,-.377,-.047,.137,.115,.265,rubber,ball);
        b(0,-.411,-.047,.139,.046,.269,0xa79072,ball);
      });
      calf.position.y=-.39; leg.add(calf);leg.position.set(side*.095,.831,0);
      const arm=model(b=>{
        b(0,-.111,0,1,1,1,dress,sleeve);
        b(0,-.258,0,.108,.135,.11,face,ball);
        b(0,-.393,-.034,1,1,1,face,forearm,.25);
        b(0,-.545,-.073,.084,.149,.092,face,ball,.25);
      });
      arm.position.set(side*.214,1.352,0);arm.rotation.z=side*.078;
      root.add(leg,arm);limbs.push(leg,arm);
    }
    root.scale.setScalar(.92+.035*(i%5));scene.add(root);return {root,limbs};
  }
  function gait(limbs,phase,amount){
    limbs.forEach((o,i)=>{
      const stride=sin(phase+(i>1?PI:0));
      o.rotation.x=(i%2?-.34:.44)*stride*amount;
      if(i%2===0)o.children[0].rotation.x=-max(0,cos(phase+(i>1?PI:0)))*.77*amount;
    });
  }
  // Pavement patrols plus pedestrians along Daan Ghati, ghat and platform.
  for(let i=0;i<72;i++){
    const [u,v,r]=i<46?sample(lengths[10]+(i%23-11)*10+(i<23?0:4),i<23?4.42:-4.42):
      i<55?[42+(i-46)*4.6,-241+(i%2)*2.1,PI/2]:
      i<64?[-99+(i-59)*5,-2796-(i-59)*8.55,.529]:
      [-26+(i-64)*3.1,26+(i-64)*1.3,0.36];
    people.push({...walker(i),u,v,r,t:i*2.7,speed:.16+.043*(i%5),span:i<46?5:2.5});
  }
  // Idle shopkeeper NPCs at Daan Ghati bazaar counters
  const keepers=[];
  for(const [sx,sz] of shops){
    if(hypot(sx,sz)<115&&keepers.length<6){
      const k=walker(keepers.length+20);
      k.root.position.set(sx,0,sz);k.root.rotation.y=atan2(-sx,-sz);
      keepers.push(k);
    }
  }
  const ring=new T.Mesh(new T.RingGeometry(3.3,3.7,64),new T.MeshBasicMaterial({color:0xffca32,side:T.DoubleSide}));
  ring.rotation.x=-PI/2;
  const beacon=new T.Mesh(new T.ConeGeometry(.67,1.2,5),new T.MeshBasicMaterial({color:0xffd043}));
  beacon.rotation.z=PI;scene.add(ring,beacon);
  const goals=[[18,50],[103,93],[201,141],[252,130],[347,112]];
  let step=-1,done=false,money=0,steer=0,time=0,notice='',until=0;
  function say(text){notice=text;until=time+2.5}
  const impact=makeImpact(player,say);
  const handling=createHandling();
  function park(){
    player.position.set(-15,0,34);player.rotation.y=-2.03;
    player.visible=vehicleType===0;hatchMesh.visible=vehicleType===1;erickMesh.visible=vehicleType===2;
    hatchMesh.position.copy(player.position);hatchMesh.rotation.copy(player.rotation);
    erickMesh.position.copy(player.position);erickMesh.rotation.y=player.rotation.y+PI;
    brake.visible=false;
  }
  function reset(){
    for(const a of traffic){
      a.impact?.repair();a.stopped=false;
      if(a.test){a.obj.visible=checkpoint===4;a.obj.position.set(-1599.34,0,380);a.obj.rotation.y=PI}
    }
    handling.reset();impact.repair();step=-1;done=false;steer=0;park();notice='';until=0}
  function mount(){
    if(driving){
      impact.cancel();
      if(abs(velocity)>1.2){say('पहले कार रोकें  •  SPACE');return}
      for(const side of [1,-1,1.65,-1.65]){
        const u=x+cos(yaw)*1.65*side,v=z+sin(yaw)*1.65*side;
        if(!blocked(u,v)&&!nearActor(u,v)){x=u;z=v;driving=false;velocity=0;handling.reset(false);return}
      }
      say('थोड़ा आगे पार्क करें');return;
    }
    if(hypot(x-player.position.x,z-player.position.z)>6){
      let dist=Infinity,spot;
      for(const [u,v,a,b,l,w] of roads){
        if(w<5)continue;
        const k=max(0,min(l,(x-u)*a+(z-v)*b)),X=u+a*k,Z=v+b*k,D=hypot(x-X,z-Z);
        if(D<dist&&!blocked(X,Z)&&!blocked(X+2*a,Z+2*b)&&!blocked(X-2*a,Z-2*b)){dist=D;spot=[X,Z,atan2(a,-b)]}
      }
      if(!spot||dist>180){say('सड़क के पास जाएँ');return}
      [x,z,yaw]=spot;
    }else{x=player.position.x;z=player.position.z;yaw=-player.rotation.y}
    ride=false;driving=true;velocity=0;steer=0;
  }
  function start(){
    if(step>=0){step=-1;say('Delivery cancelled');return}
    jump(0);step=0;until=0;
  }
  function horn(){
    if(!driving&&!ride){
      const j=people.findIndex(({root:o})=>o.visible && hypot(x-o.position.x,z-o.position.z)<4);
      say(j<0?'किसी पैदल यात्री के पास जाएँ':['राधे राधे! मानसी गंगा उत्तर की ओर है।','स्टेशन जाना है? नक्शा खोलने के लिए M दबाएँ।','बाज़ार में डिलीवरी का काम है। J दबाएँ।'][j%3]);
      return;
    }
    if(!ac||muted)return;
    for(const f of [345,435]){
      const o=ac.createOscillator(),g=ac.createGain();o.type='sawtooth';o.frequency.value=f;
      o.connect(g).connect(master);g.gain.value=.032;g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.48);o.start();o.stop(ac.currentTime+.5)
    }
    for(const p of people){
      if(p.root.visible&&hypot(x-p.root.position.x,z-p.root.position.z)<10)p.t+=.35;
    }
  }
  function cyclePaint(){
    paintIdx=(paintIdx+1)%paints.length;
    const col=paints[paintIdx];
    player.userData.shell.children[0].material.color.setHex(col);
    say(L('Paint updated','रंग बदला गया'));
  }
  function cycleVehicle(){
    vehicleType=(vehicleType+1)%3;
    const namesV=[L('Braj Sedan','ब्रज सेडान'),L('Compact Hatch','कॉम्पैक्ट हैच'),L('E-Rickshaw','ई-रिक्शा')];
    player.visible=vehicleType===0;
    hatchMesh.visible=vehicleType===1;
    erickMesh.visible=vehicleType===2;
    if(vehicleType===2&&cockpit.active)cockpit.toggle();
    say(namesV[vehicleType]);
  }
  function setSignal(s){signal=signal===s?0:s;signalYaw=yaw}
  function toggleBeam(){highBeam=!highBeam;say(highBeam?L('High beam ON','हाई बीम चालू'):L('High beam OFF','हाई बीम बंद'))}
  function recoverRoad(){
    let best=Infinity,spot=null;
    for(const [u,v,a,b,l,w] of roads){
      if(w<4)continue;
      const k=max(0,min(l,(x-u)*a+(z-v)*b)),X=u+a*k,Z=v+b*k,D=hypot(x-X,z-Z);
      if(D<best&&!blocked(X,Z)){best=D;spot=[X,Z,atan2(a,-b)]}
    }
    if(spot){[x,z,yaw]=spot;velocity=0;handling.reset(false);say(L('Recovered to road','सड़क पर वापस'))}
  }
  function nearActor(X,Z){
    return people.some(({root:o})=>o.visible&&hypot(X-o.position.x,Z-o.position.z)<1.21)||
      traffic.some(({obj:o})=>o.visible&&hypot(X-o.position.x,Z-o.position.z)<2.15);
  }
  function drive(dt,turn,gas){
    const {angle,path,brake:braking}=handling.evolve(dt,turn,gas,impact);
    if(vehicleType===2&&abs(velocity)>12.5)velocity=Math.sign(velocity)*12.5;
    brake.visible=braking;
    revL.visible=revR.visible=velocity<-0.2;
    const blink=signal!==0&&sin(time*14)>0;
    if((signal===-1||signal===1)&&abs(yaw-signalYaw)>1.35)signal=0;
    indLF.visible=indLB.visible=(signal===-1||signal===2)&&blink;
    indRF.visible=indRB.visible=(signal===1||signal===2)&&blink;
    steer=turn;
    let collision=false;
    const steps=max(1,Math.ceil(abs(velocity)*dt/.38));
    for(let i=0;i<steps;i++){
      const X=x+sin(path)*velocity*dt/steps,Z=z-cos(path)*velocity*dt/steps;
      if(crossing.stop(X,Z)||noMotor(X,Z)){velocity=0;impact.cancel();break}
      let hit=false, pedestrian=false, relative=abs(velocity), struck=null;
      for(const k of [-1.42,0,1.42]){
        const u=X+k*sin(angle),v=Z-k*cos(angle);
        if(k*Math.sign(velocity)>=0){
          pedestrian=people.some(({root:o})=>o.visible&&hypot(u-o.position.x,v-o.position.z)<1.21);
          if(pedestrian){hit=true;break}
          const other=traffic.find(({obj:o})=>{
            if(!o.visible)return false;
            const dx=u-o.position.x,dz=v-o.position.z,r=o.rotation.y;
            const lateral=dx*cos(r)-dz*sin(r),along=dx*sin(r)+dz*cos(r);
            return hypot(max(0,abs(lateral)-.95),max(0,abs(along)-2.06))<.86;
          });
          if(other){
            const speed=other.stopped||other.test?0:other.pace||7.8;
            relative=hypot(velocity-speed*cos(angle+other.obj.rotation.y),speed*sin(angle+other.obj.rotation.y));
            struck=other;hit=true;break;
          }
        }
        const obstacle=checkpoint===5 ? abs(X-1650)>207||abs(Z)>207 : checkpoint>=3 ? abs(X+1600)>8 || Z< -3035 || Z>660 :
          solidAt(u,1,v,.85)||blocked(u,v);
        if(obstacle){hit=true;break}
      }
      if(hit){
        collision=true;
        if(!pedestrian){
          let side=steer*.7;
          if(struck?.local){struck.wait=8;struck.dir*=-1}else if(struck && relative>=1.8){
            const o=struck.obj,r=o.rotation.y;
            const dx=o.position.x-x,dz=o.position.z-z;
            side=max(-1,min(1,dx*cos(angle)+dz*sin(angle)));
            const across=-dx*cos(r)+dz*sin(r),along=-dx*sin(r)-dz*cos(r);
            struck.impact??=makeImpact(o,()=>{},true);
            struck.impact.hit(relative*.92,max(-1,min(1,across)),max(-2,min(2,along)));
            struck.stopped=true;
            struck.slide=min(10,relative*.34)*Math.sign(velocity||1);
            struck.heading=angle;struck.spin=side*min(2.8,relative*.09);
          }
          impact.hit(relative,side,velocity>=0?-2:2);
          if(struck?.impact && relative>=1.8)say('IMPACT   •   You '+impact.health+'%   /   Other '+struck.impact.health+'%');
          velocity=impact.health && relative>4 ? -Math.sign(velocity)*min(3,relative*.14) : 0;
        }else{impact.cancel();velocity=0;}
        break;
      }
      x=X;z=Z;yaw=angle;
    }
    player.position.x=x;player.position.z=z;player.rotation.y=-yaw;
    hatchMesh.position.copy(player.position);hatchMesh.rotation.copy(player.rotation);
    erickMesh.position.set(x,player.position.y,z);erickMesh.rotation.y=-yaw+PI;
    handling.finish(dt,player,collision);
  }
  function update(dt){
    time+=dt;
    beam.intensity=(driving&&impact.health>0)?(highBeam?6.8:prefs.evening?3.2:0):0;
    beam.distance=highBeam?95:55;
    headMat.color.setHex((prefs.evening||highBeam)?0xfff6d4:0xc8cfd4);
    for(const agent of traffic){
      const {obj,dir}=agent;
      if(agent.stopped){
        const slide=agent.slide*dt;
        const X=obj.position.x+sin(agent.heading)*slide,Z=obj.position.z-cos(agent.heading)*slide;
        if(agent.test||!blocked(X,Z)){obj.position.x=X;obj.position.z=Z}
        obj.rotation.y+=agent.spin*dt;
        agent.slide*=Math.exp(-2.15*dt);agent.spin*=Math.exp(-3*dt);
        obj.visible=hypot(x-obj.position.x,z-obj.position.z)<180;
        agent.impact.tick(dt);
        continue;
      }
      if(agent.test)continue;
      if(agent.side){
        const pts=agent.side;let rem=agent.d,u=pts[0][0],v=pts[0][1],r=0;
        for(let k=1;k<pts.length;k++){
          const sl=hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]);
          if(rem<=sl||k===pts.length-1){
            const t=sl?max(0,min(1,rem/sl)):0;
            u=pts[k-1][0]+(pts[k][0]-pts[k-1][0])*t;v=pts[k-1][1]+(pts[k][1]-pts[k-1][1])*t;
            r=atan2(pts[k][0]-pts[k-1][0],-(pts[k][1]-pts[k-1][1]));break;
          }
          rem-=sl;
        }
        if(hypot(x-u,z-v)>6&&!crossing.stop(u,v)){
          agent.d+=dir*dt*agent.pace;
          if(agent.d>=agent.sideLen||agent.d<=0){agent.dir*=-1;agent.d=max(.1,min(agent.sideLen-.1,agent.d))}
        }
        obj.position.set(u,relief(u,v),v);obj.rotation.y=-r+(dir<0?PI:0);obj.visible=hypot(x-u,z-v)<160;
        continue;
      }
      if(agent.rail){
        const r=.16,head=agent.d+dir*dt*6;
        const queue=traffic.some(b=>b.rail&&b.dir===dir&&dir*(b.d-agent.d)>0&&abs(b.d-agent.d)<7);
        const u=crossing.X+sin(r)*head+dir*2*cos(r),v=crossing.Z+cos(r)*head-dir*2*sin(r);
        if(!queue&&!(crossing.closed&&abs(head)<22&&abs(agent.d)>=22)&&hypot(x-u,z-v)>4)agent.d=head;
        if(abs(agent.d)>105)agent.d=-dir*100;
        obj.position.set(crossing.X+sin(r)*agent.d+dir*2*cos(r),0,crossing.Z+cos(r)*agent.d-dir*2*sin(r));
        obj.rotation.y=r+(dir===1?PI:0);obj.visible=hypot(x-u,z-v)<150;
        continue;
      }
      let [u,v,r]=sample(agent.d,dir*2.12);
      // Separate return carriageway east of the bazaar roundabout.
      if(dir<0 && u>235&&v<149){
        const back=[[235,143],[268,136],[294,130],[318,124],[345,120],[367,122],[380,127],[443,151],[539,188],[578,205]];
        const i=back.findIndex(([X])=>X>=u);
        if(i>0){
          const [a,b]=back[i-1], [c,d]=back[i];
          v=b+(d-b)*(u-a)/(c-a);r=atan2(c-a,b-d);
        }
      }
      if(dir<0&&u>215&&u<=235)v=149+6*sin(PI*(u-215)/20);
      const range=hypot(x-u,z-v);
      const ahead=dir*((x-u)*sin(r)-(z-v)*cos(r));
      const lateral=abs((x-u)*cos(r)+(z-v)*sin(r));
      const forward=(o,len,width)=>{
        const dx=o.position.x-u,dz=o.position.z-v,along=dir*(dx*sin(r)-dz*cos(r));
        return along>0&&along<len&&abs(dx*cos(r)+dz*sin(r))<width;
      };
      const yielding=people.some(p=>p.root.visible&&forward(p.root,7,1.65));
      const queue=traffic.filter(b=>b!==agent&&!b.test&&b.dir===dir&&forward(b.obj,15,1.8));
      const slowAhead=queue.some(b=>b.stopped||(b.local&&!agent.local));
      agent.shift=((agent.shift||0)+(((slowAhead?1:0)-(agent.shift||0))*min(1,dt*2.5)));
      if(agent.shift>0.05)u+=cos(r)*dir*1.45*agent.shift,v-=sin(r)*dir*1.45*agent.shift;
      const halt=noMotor(u,v)||yielding||(ahead>0&&ahead<8&&lateral<2.25)||queue.some(b=>forward(b.obj,6,1.8)&&!b.local)||crossing.stop(u,v);
      agent.wait=halt?(agent.wait||0)+dt:0;
      if(agent.wait>=10||queue.filter(b=>b.wait>0).length>=2){
        agent.dir=-dir;agent.wait=0;
        // Rejoin the opposite lane beyond the queue, outside the player's immediate space.
        agent.d=max(1,min(total-1,agent.d-dir*10));
      }else if(!halt)agent.d+=dir*dt*(agent.pace||7.8);
      if(agent.d>=total||agent.d<=0){agent.dir*=-1;agent.d=max(.1,min(total-.1,agent.d))}
      obj.position.set(u,relief(u,v),v);obj.rotation.y=-r+(dir<0?PI:0);obj.visible=range<180;
    }
    for(const person of people){
      const {root,limbs,u,v,r,span,speed}=person;
      root.visible=hypot(x-u,z-v)<105;if(!root.visible)continue;
      const t=person.t+dt*speed,X=u+sin(r)*sin(t)*span,Z=v-cos(r)*sin(t)*span;
      if(solidAt(X,1,Z,.27)){person.t=PI-person.t;root.visible=false;continue}
      if(root.position.lengthSq()>0&&hypot(x-X,z-Z)<(driving?2.5:.65)&&hypot(x-X,z-Z)<hypot(x-root.position.x,z-root.position.z))continue;
      if(crossing.stop(X,Z))continue;person.t=t;root.position.set(X,relief(X,Z)+(v< -2600?.28:0)+abs(sin(t*22))*.033,Z);
      root.rotation.y=-r+(cos(t)<0?PI:0);
      gait(limbs,t*22,abs(cos(t)));
    }
    for(const k of keepers){
      k.root.visible=hypot(x-k.root.position.x,z-k.root.position.z)<90;
      if(k.root.visible)gait(k.limbs,time*1.5,.12);
    }
    if(step>=0){
      const [u,v]=goals[step];ring.position.set(u,.075,v);beacon.position.set(u,3.4+.32*sin(time*4),v);
      if(driving&&hypot(x-u,z-v)<6&&(step<goals.length-1||abs(velocity)<1)){
        step++;
        if(step===goals.length){step=-1;done=true;money+=500;say('Delivery complete  •  + ₹500')}
      }
    }
    ring.visible=beacon.visible=step>=0;
    $('cash').textContent='₹ '+money;
    $('speed').textContent=driving||ride?Math.round(abs(velocity)*3.6)+' km/h':'ON FOOT';
    $('job').textContent=time<until?notice:step<0?(done?'J   •   Repeat delivery':'J   •   Bazaar delivery   + ₹500'):
      'DELIVERY  '+(step+1)+'/5   •   '+Math.round(hypot(x-goals[step][0],z-goals[step][1]))+' m   '+(step===4?'   SPACE · Stop':'   J · Cancel');
  }
  function overlay(ctx,m){
    if(step>=0){
      ctx.beginPath();ctx.arc(...goals[step],6/m,0,PI*2);ctx.fillStyle='#fff253';ctx.fill();
    }
    if(!driving){ctx.fillStyle='#fb7829';ctx.fillRect(player.position.x-3/m,player.position.z-3/m,6/m,6/m)}
  }
  return {get cash(){return money},set cash(v){money=v;done=v>0},get inJob(){return step>=0},get goal(){return goals[step]},get vehicleType(){return vehicleType},get signal(){return signal},reset,mount,start,horn,cyclePaint,cycleVehicle,setSignal,toggleBeam,recoverRoad,drive,update,overlay,say,player,hatchMesh,erickMesh,walker,gait,impact,traffic,handling};
}
