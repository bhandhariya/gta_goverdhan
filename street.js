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
  const wheel=model(b=>{
    b(0,0,0,.69,.26,.69,rubber,cyl,0,PI/2);
    b(0,0,0,.46,.275,.46,steel,cyl,0,PI/2);
    for(let i=0;i<5;i++)b(0,.13*cos(i*PI*.4),.13*sin(i*PI*.4),.29,.09,.09,rubber);
  });
  function car(paint){
    const root=new T.Group();
    const shell=model(b=>{
      b(0,.48,0,1.87,.4,4.23,rubber);
      b(0,.78,0,1.91,.62,4.13,paint);
      b(0,1.08,-1.51,1.83,.11,1.03,paint,cube,.055);
      b(0,1.31,.22,1.69,.57,2.08,glass);
      b(0,1.33,-.97,1.67,.073,.89,glass,cube,-.74);
      b(0,1.32,1.41,1.67,.076,.91,glass,cube,.74);
      b(0,1.64,.22,1.72,.12,1.91,rubber);
      b(0,1.7,1.24,1.76,.07,.39,rubber);
      b(0,1.1,1.85,1.87,.13,.41,paint);
      b(0,.8,2.074,1.84,.18,.04,rubber);
      b(0,.57,2.095,.55,.16,.041,0xffebc5);
      b(0,.65,-2.074,1.14,.38,.034,rubber);
      for(const s of [-1,1]){
        b(.99*s,1.16,-.76,.26,.13,.23,rubber);
        b(.85*s,1.31,.2,.05,.61,.12,rubber);
        b(.86*s,1.32,1.22,.1,.73,.14,paint,cube,-.37);
        b(.87*s,1.31,-.86,.09,.75,.11,paint,cube,.38);
        b(.96*s,.94,.08,.04,.06,.22,steel);
        b(.96*s,.94,1.09,.04,.06,.22,steel);
        b(.97*s,.45,0,.08,.14,2.2,rubber);
        b(.71*s,.92,-2.085,.45,.14,.04,0xfff6c8);
        b(.74*s,.78,2.113,.39,.15,.05,0xff2613);
        b(.71*s,.36,2.12,.2,.1,.13,steel);
        b(.55*s,1.179,-1.45,.15,.027,.78,rubber,cube,.058);
      }
    });
    root.add(shell);
    const tyres=[];
    for(const s of [-1,1])for(const k of [-1,1]){
      const tyre=wheel.clone();tyre.position.set(s*.914,.36,k*1.35);root.add(tyre);tyres.push(tyre)
    }
    root.userData.tyres=tyres;root.userData.shell=shell;scene.add(root);return root;
  }
  const player=car(0xf05a1e);
  const brake=new T.Mesh(new T.BoxGeometry(1.25,.064,.06),new T.MeshBasicMaterial({color:0xff3424}));
  brake.position.set(0,1.61,1.435);player.add(brake);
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
  const skin=[0xbd7543,0x925133,0xd89b6a,0x864728],colors=[0x25859c,0xffaa32,0xb9345d,0x447c55,0x604f9c,0xe8d6a8,0xe44e32];
  const people=[];
  function walker(i){
    const root=new T.Group(),dress=colors[i%7],face=skin[i%4],long=i%3===0;
    root.add(model(b=>{
      b(0,1.11,0,.44,.67,.29,dress);
      b(0,1.55,0,.34,.41,.33,face,leaf);
      b(0,1.69,.02,.37,.22,.37,i%5===0?0xf17e22:0x2a2321,leaf);
      b(0,1.36,0,.46,.09,.32,long?0xffda79:0xffeed9);
      if(long){b(0,.76,0,.51,.46,.35,dress);b(.1,1.17,-.16,.13,.46,.04,0xffda79,cube,0,.38)}
    }));
    const limbs=[];
    for(const side of [-1,1]){
      const leg=model(b=>{b(0,-.37,0,.16,.74,.19,i%2?0x334359:0x5c4538);b(0,-.74,-.05,.18,.12,.29,rubber)});
      leg.position.set(side*.115,.81,0);
      const arm=model(b=>{b(0,-.14,0,.14,.31,.2,dress);b(0,-.45,0,.12,.35,.15,face)});
      arm.position.set(side*.29,1.36,0);root.add(leg,arm);limbs.push(leg,arm);
    }
    root.scale.setScalar(.9+.04*(i%5));scene.add(root);return {root,limbs};
  }
  // Pavement patrols plus pedestrians along the ghat and platform.
  for(let i=0;i<64;i++){
    const [u,v,r]=i<46?sample(lengths[10]+(i%23-11)*10+(i<23?0:4),i<23?4.42:-4.42):
      i<55?[42+(i-46)*4.6,-241+(i%2)*2.1,PI/2]:[-99+(i-59)*5,-2796-(i-59)*8.55,.529];
    people.push({...walker(i),u,v,r,t:i*2.7,speed:.16+.043*(i%5),span:i<46?5:3});
  }
  const ring=new T.Mesh(new T.RingGeometry(3.3,3.7,64),new T.MeshBasicMaterial({color:0xffca32,side:T.DoubleSide}));
  ring.rotation.x=-PI/2;
  const beacon=new T.Mesh(new T.ConeGeometry(.67,1.2,5),new T.MeshBasicMaterial({color:0xffd043}));
  beacon.rotation.z=PI;scene.add(ring,beacon);
  const goals=[[18,50],[103,93],[201,141],[252,130],[347,112]];
  let step=-1,done=false,money=0,steer=0,time=0,notice='',until=0;
  function say(text){notice=text;until=time+2.5}
  function park(){player.position.set(-15,0,34);player.rotation.y=-2.03;player.visible=true}
  function reset(){step=-1;done=false;steer=0;park();notice='';until=0}
  function mount(){
    if(driving){
      if(abs(velocity)>1.2){say('पहले कार रोकें  •  SPACE');return}
      for(const side of [1,-1]){
        const u=x+cos(yaw)*1.65*side,v=z+sin(yaw)*1.65*side;
        if(!blocked(u,v)){x=u;z=v;driving=false;velocity=0;return}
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
    if(!ac||muted)return;
    for(const f of [345,435]){
      const o=ac.createOscillator(),g=ac.createGain();o.type='sawtooth';o.frequency.value=f;
      o.connect(g).connect(ac.destination);g.gain.value=.032;g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.48);o.start();o.stop(ac.currentTime+.5)
    }
  }
  function nearActor(X,Z){
    return people.some(({root:o})=>o.visible&&hypot(X-o.position.x,Z-o.position.z)<1.21)||
      traffic.some(({obj:o})=>o.visible&&hypot(X-o.position.x,Z-o.position.z)<2.15);
  }
  function drive(dt,turn,gas){
    const braking=keys.Space||gas*velocity<0;
    brake.visible=!!braking;steer+=(turn-steer)*min(1,dt*7);
    if(keys.Space||!gas) velocity=Math.sign(velocity)*max(0,abs(velocity)-dt*(keys.Space?18:2.8));
    else velocity=max(-8,min(30,velocity+gas*dt*(braking?15:8)));
    const rotation=steer*dt*max(-1,min(1,velocity/4))*1.65/(1+abs(velocity)*.034);
    const angle=yaw+rotation;
    const steps=max(1,Math.ceil(abs(velocity)*dt/.38));
    for(let i=0;i<steps;i++){
      const X=x+sin(angle)*velocity*dt/steps,Z=z-cos(angle)*velocity*dt/steps;
      let hit=false;
      for(const k of [-1.42,0,1.42]){
        const u=X+k*sin(angle),v=Z-k*cos(angle);
        if(nearActor(u,v)||solidAt(u,1,v,.85)||blocked(u,v)){hit=true;break}
      }
      if(hit){velocity=0;break}
      x=X;z=Z;yaw=angle;
    }
    player.position.set(x,0,z);player.rotation.y=-yaw;
    player.userData.shell.rotation.z=steer*velocity*.0018;
    for(const w of player.userData.tyres){w.rotation.x-=velocity*dt/.345;w.rotation.y=w.position.z<0?-steer*.4:0}
  }
  function update(dt){
    time+=dt;
    for(const agent of traffic){
      const {obj,dir}=agent;
      const [u,v,r]=sample(agent.d,dir*2.12);
      const range=hypot(x-u,z-v);
      const ahead=dir*((x-u)*sin(r)-(z-v)*cos(r));
      const lateral=abs((x-u)*cos(r)+(z-v)*sin(r));
      if(!(ahead>0&&ahead<8&&lateral<2.25))agent.d+=dir*dt*7.8;
      if(agent.d>=total||agent.d<=0){agent.dir*=-1;agent.d=max(.1,min(total-.1,agent.d))}
      obj.position.set(u,0,v);obj.rotation.y=-r+(dir<0?PI:0);obj.visible=range<180;
    }
    for(const person of people){
      const {root,limbs,u,v,r,span,speed}=person;
      root.visible=hypot(x-u,z-v)<105;if(!root.visible)continue;
      const t=person.t+dt*speed,X=u+sin(r)*sin(t)*span,Z=v-cos(r)*sin(t)*span;
      if(solidAt(X,1,Z,.27)){person.t=PI-person.t;continue}
      if(hypot(x-X,z-Z)<(driving?2.5:.65)&&hypot(x-X,z-Z)<hypot(x-root.position.x,z-root.position.z))continue;
      person.t=t;root.position.set(X,(v< -2600?.28:0)+abs(sin(t*22))*.033,Z);
      root.rotation.y=-r+(cos(t)<0?PI:0);
      limbs.forEach((o,i)=>o.rotation.x=sin(t*22)*abs(cos(t))*.51*[1,-1,-1,1][i]);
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
      ctx.beginPath();ctx.moveTo(x,z);for(const [a,b] of goals.slice(step))ctx.lineTo(a,b);
      ctx.strokeStyle='#ffe043';ctx.lineWidth=3/m;ctx.stroke();
      ctx.beginPath();ctx.arc(...goals[step],6/m,0,PI*2);ctx.fillStyle='#fff253';ctx.fill();
    }
    if(!driving){ctx.fillStyle='#fb7829';ctx.fillRect(player.position.x-3/m,player.position.z-3/m,6/m,6/m)}
  }
  return {reset,mount,start,horn,drive,update,overlay,player};
}
