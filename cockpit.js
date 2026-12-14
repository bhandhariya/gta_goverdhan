function createCockpit(){
  let selected=false,active=false,interior;
  function toggle(){
    if(!driving)return;
    selected=!selected; orbit=0;
  }
  function repair(){
    if(!driving)return;
    if(city.impact.health===100){city.say('CAR 100%');return}
    velocity=0;city.handling.reset(false);city.impact.repair();
    city.say('REPAIRED   •   100%');
  }
  $('camera').onclick=e=>{toggle();e.currentTarget.blur()};
  $('repair').onclick=e=>{repair();e.currentTarget.blur()};
  function position(h){
    if(!driving||city.impact.damage.flipped)selected=false;
    if(active!==selected){
      active=selected;
      city.player.visible=!active&&city.vehicleType===0;
      city.hatchMesh.visible=!active&&city.vehicleType===1;
      city.erickMesh.visible=!active&&city.vehicleType===2;
      document.body.classList.toggle('inside',active);
      $('camera').textContent=active?'C · Chase':'C · Cockpit';
    }
    if(!active)return;
    city.player.visible=city.hatchMesh.visible=city.erickMesh.visible=false;
    // Right-hand driver eye, looking along the chassis rather than its velocity.
    const a=yaw+Math.max(-.65,Math.min(.65,orbit));
    cam.position.set(x+.38*cos(yaw),h+1.28,z+.38*sin(yaw));
    cam.lookAt(cam.position.x+sin(a),cam.position.y-.072,cam.position.z-cos(a));
    cam.rotateZ(city.player.userData.shell.rotation.z*.45);
  }
  function draw(){
    if(!active)return;
    interior??=buildInterior();
    interior(Math.round(Math.abs(velocity)*3.6),city.handling.steer);
  }
  return {toggle,repair,position,draw,get active(){return active}};
}

function buildInterior(){
  const room=new T.Scene(),eye=new T.OrthographicCamera(-800,800,450,-450,1,1800);
  eye.position.z=900;
  room.add(new T.HemisphereLight(0xffffff,0x888899,1.5));
  const sun=new T.DirectionalLight(0xfff6df,2.1);sun.position.set(-4,7,3);room.add(sun);
  function layer(w,h,y,z){
    const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
    map.generateMipmaps=false;map.minFilter=T.LinearFilter;
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,toneMapped:false,depthWrite:false}));
    mesh.renderOrder=z;mesh.position.set(0,450-y,z);room.add(mesh);
    return {g:canvas.getContext('2d'),map,mesh};
  }
  const dash=layer(2560,900,450,0),g=dash.g;g.translate(1280,0);
  function gradient(y,h,...colors){
    const f=g.createLinearGradient(0,y,0,y+h);
    colors.forEach((v,i)=>f.addColorStop(i/(colors.length-1),v));return f;
  }
  function shape(path,color){g.fillStyle=color;g.fill(new Path2D(path))}
  function rect(x,y,w,h,r,color){g.fillStyle=color;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
  for(const side of [-1,1]){
    g.save();g.scale(side,1);
    shape('M1280 0 H790 L625 550 H1280Z',gradient(0,540,'#21252a','#45474c','#131619'));
    shape('M790 0 L625 550 H641 L810 0Z','#090d12');
    shape('M810 0 L641 550 H653 L831 0Z','#616467');
    g.restore();
  }
  shape('M-1280 0 H1280 V80 Q0 -12 -1280 80Z',gradient(0,65,'#08090a','#393c41'));
  // Painted bonnet, cowl and stitched dashboard.
  shape('M-1100 640 Q-450 471 360 523 L1200 640Z',gradient(510,50,'#ffaf72','#ed5511','#5f240e'));
  shape('M-1280 552 Q-350 503 1280 570 V900 H-1280Z',gradient(524,170,'#69737c','#282f38','#0a0d12','#353941'));
  rect(-1280,655,2560,245,0,gradient(655,245,'#13191f','#373c41','#101317'));
  rect(-1280,659,2560,9,0,gradient(659,9,'#666','#fefefe','#51565e'));
  rect(-1280,669,2560,3,0,'#ff7326');
  for(let i=-1280;i<1280;i+=11)rect(i,699,7,1,0,'#a17d63');
  for(const x of [-515,423]){
    rect(x-155,575,310,75,15,'#777f85');rect(x-152,578,304,69,13,'#080c10');
    for(let j=0;j<5;j++)rect(x-145,584+j*12,290,6,2,gradient(584+j*12,6,'#5b6067','#161b1f'));
    rect(x-21,605,42,13,4,gradient(605,13,'#fff','#71777f','#111'));
  }
  rect(-635,712,345,221,22,'#090d12');rect(-624,722,323,195,15,gradient(722,190,'#243745','#08141d'));
  g.fillStyle='#ffab56';g.font='bold 16px Segoe UI';g.fillText('G O V E R D H A N',-600,758);
  g.fillStyle='white';g.font='bold 28px Segoe UI';g.fillText('Street Drive',-600,802);
  g.font='16px Segoe UI';g.fillStyle='#a6bdce';g.fillText('DRIVE MODE     /     SPORT',-600,844);
  shape('M-340 900 L-302 608 Q-281 502 0 505 Q281 502 302 608 L340 900Z',gradient(505,160,'#686d73','#171b21','#040608'));
  rect(-272,564,544,270,98,'#070c11');
  const gauges=layer(520,226,680,10),d=gauges.g;
  function dial(x,value,limit,step,label){
    d.save();d.translate(x,129);d.scale(.86,.86);
    function arc(r,a,b,color,width){d.strokeStyle=color;d.lineWidth=width;d.beginPath();d.arc(0,0,r,a,b);d.stroke()}
    const start=2.34,end=7.08,angle=start+(end-start)*value/limit;
    arc(95,0,Math.PI*2,'#757e87',4);arc(91,start,end,'#2b3c48',6);
    arc(91,start,angle,'#62ebe0',5);arc(91,6.25,end,'#f04e31',5);
    for(let i=0;i<=limit;i+=step/5){
      const a=start+(end-start)*i/limit,major=Math.abs(i/step-Math.round(i/step))<.001;
      arc(82,a-.009,a+.009,'#f8ffff',major?12:5);
      if(major){d.font='bold 15px Arial';d.fillStyle='white';d.fillText(Math.round(i),63*cos(a),63*sin(a)+5)}
    }
    d.fillStyle='#99b0bf';d.font='bold 13px Arial';d.fillText(label,0,39);
    d.rotate(angle);d.fillStyle='#ff662e';d.beginPath();d.moveTo(-12,-4);d.lineTo(80,0);d.lineTo(-12,4);d.fill();
    arc(7,0,Math.PI*2,'#c8d3d5',6);d.restore();
  }
  const wheel=new T.Group();room.add(wheel);wheel.position.set(0,-398,100);
  const leather=new T.MeshStandardMaterial({color:0x202328,roughness:.61});
  const metal=new T.MeshStandardMaterial({color:0xbcc6cc,metalness:.32,roughness:.38});
  function part(geo,mat,x,y,z){
    const obj=new T.Mesh(geo,mat);obj.position.set(x,y,z);wheel.add(obj);return obj;
  }
  part(new T.TorusGeometry(307,27,20,96),leather,0,0,0);
  part(new T.TorusGeometry(286,1.6,6,90),new T.MeshBasicMaterial({color:0xcb6937}),0,0,17);
  const stripe=part(new T.TorusGeometry(307,27.5,20,6,.065),new T.MeshStandardMaterial({color:0xff6c17}),0,0,0);
  stripe.rotation.z=Math.PI/2-.0325;
  for(const a of [0,Math.PI,-Math.PI/2]){
    const arm=new T.Group();wheel.add(arm);arm.rotation.z=a;
    for(const [w,h,y,z,m] of [[242,60,0,0,leather],[236,8,-24,28,metal],[62,30,2,30,metal],[57,26,2,33,leather]]){
      const o=part(new T.BoxGeometry(w,h,6),m,182,y,z);arm.add(o);
    }
    for(let j=-1;j<=1;j++)arm.add(part(new T.BoxGeometry(9,2,2),metal,182+j*16,3,38));
  }
  function hub(r,z,mat){
    const o=part(new T.CylinderGeometry(r,r+5,17,64),mat,0,0,z);o.rotation.x=Math.PI/2;o.scale.z=.79;
  }
  hub(106,31,metal);hub(101,35,leather);hub(28,47,metal);hub(23,49,leather);
  // 3D rearview mirror, side mirrors, A-pillars, wipers, console & indicator stalk
  const mirror=new T.Mesh(new T.BoxGeometry(220,44,18),new T.MeshStandardMaterial({color:0x1b222a,roughness:.4}));
  mirror.position.set(0,390,90);room.add(mirror);
  const mirrorGlass=new T.Mesh(new T.PlaneGeometry(204,34),new T.MeshBasicMaterial({color:0x7aa4be}));
  mirrorGlass.position.set(0,0,10);mirror.add(mirrorGlass);
  for(const s of [-1,1]){
    const sm=new T.Mesh(new T.BoxGeometry(118,68,20),leather);
    sm.position.set(s*740,-45,85);room.add(sm);
    const sg=new T.Mesh(new T.PlaneGeometry(102,54),new T.MeshBasicMaterial({color:0x6e98b2}));
    sg.position.set(0,0,11);sm.add(sg);
    const pillar=new T.Mesh(new T.BoxGeometry(36,620,24),leather);
    pillar.position.set(s*715,175,70);pillar.rotation.z=s*.28;room.add(pillar);
    const wiper=new T.Mesh(new T.BoxGeometry(260,8,6),metal);
    wiper.position.set(s*240-120,-82,75);wiper.rotation.z=.09;room.add(wiper);
  }
  const consoleBox=new T.Mesh(new T.BoxGeometry(210,160,120),leather);
  consoleBox.position.set(0,-380,40);room.add(consoleBox);
  const shifter=new T.Mesh(new T.CylinderGeometry(16,12,72,12),metal);
  shifter.position.set(0,-285,65);shifter.rotation.x=.22;room.add(shifter);
  const stalk=new T.Mesh(new T.BoxGeometry(110,14,14),leather);
  stalk.position.set(-145,-355,60);room.add(stalk);
  for(const sign of [-1,1])part(new T.BoxGeometry(22,5,2),metal,sign*8,0,60).rotation.z=sign*.65;
  let last='';
  return (speed,steer)=>{
    const half=450*cam.aspect;
    if(eye.right!==half){eye.right=half;eye.left=-half;eye.updateProjectionMatrix()}
    dash.mesh.scale.x=Math.max(1,half/1280);
    wheel.rotation.z=-steer*1.18;
    const sig=city.signal||0;
    stalk.rotation.z=sig===-1?.22:sig===1?-.22:0;
    const gear=velocity<-.1?'R':speed?'D'+Math.min(6,1+Math.floor(speed/51)):'N';
    const key=[gear,speed,city.impact.health,sig,keys.Space?1:0].join("/");
    if(last!==key){
      last=key;d.clearRect(0,0,520,226);d.textAlign='center';
      if(sig){d.fillStyle='#ffa61a';d.beginPath();d.arc(sig===-1?45:475,26,8,0,Math.PI*2);d.fill()}
      if(keys.Space||keys.KeyX){d.fillStyle='#ff3b2e';d.beginPath();d.arc(260,24,7,0,Math.PI*2);d.fill()}
      dial(120,Math.min(8,.85+(speed%51)*.115+speed*.005),8,1,'×1000 rpm');
      dial(400,speed,320,40,'km/h');
      d.fillStyle='#ff9844';d.font='bold 24px Arial';d.fillText(gear,260,62);
      d.fillStyle='white';d.font='bold 53px Arial';d.fillText(speed,260,121);
      d.font='bold 14px Arial';d.fillStyle='#acbdc6';d.fillText('km/h',260,143);
      d.fillStyle=city.impact.health>40?'#64dccc':'#ff6540';d.fillText('CAR  '+city.impact.health+'%',260,169);
      gauges.map.needsUpdate=true;
    }
    renderer.autoClear=false;renderer.clearDepth();renderer.render(room,eye);renderer.autoClear=true;
  };
}
