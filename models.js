// Profile modelling tools shared by the street, driver and pedestrian rigs.
function makeStreetModels(model){
  const ball=new T.SphereGeometry(.5,12,9);
  const tire=new T.TorusGeometry(.279,.071,10,32);
  tire.rotateY(PI/2);
  const disc=new T.CylinderGeometry(.5,.5,1,32);
  const rubber=0x16191f,steel=0xc3ccd2;
  // Continuous contours sampled along the longitudinal axis.
  function loft(rows,section){
    const pts=[],faces=[],n=section(...rows[0]).length;
    rows.forEach((row,i)=>{
      section(...row).forEach(([x,y],j)=>{
        pts.push(x,y,row[0]);
        if(i){
          const a=(i-1)*n+j,b=(i-1)*n+(j+1)%n;
          faces.push(a,b,b+n,a,b+n,a+n);
        }
      });
    });
    const end=(rows.length-1)*n;
    for(let j=1;j<n-1;j++)faces.push(0,j+1,j,end,end+j,end+j+1);
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pts,3));
    g.setIndex(faces);g.computeVertexNormals();return g;
  }
  const chassisRows=[
    [-2.19,.55,.39,.67],[-2.15,.76,.31,.78],[-2.04,.87,.29,.86],[-1.86,.93,.27,.92],
    [-1.73,.95,.26,.95],[-1.61,.964,.26,.975],[-1.48,.97,.26,.998],[-1.35,.971,.26,1.01],
    [-1.22,.968,.26,1.02],[-1.08,.96,.26,1.025],[-.95,.946,.26,1.03],[-.6,.925,.26,1.035],
    [.2,.92,.26,1.05],[.88,.95,.26,1.095],[.97,.962,.26,1.1],[1.09,.976,.26,1.11],
    [1.22,.985,.26,1.12],[1.35,.99,.26,1.13],[1.48,.988,.26,1.135],[1.61,.978,.26,1.14],
    [1.74,.963,.26,1.14],[1.94,.926,.28,1.12],[2.06,.876,.33,1.08],[2.12,.75,.39,1.04],[2.13,.6,.44,.99]
  ];
  const chassis=loft(chassisRows,(z,w,l,h)=>{
    const gap=abs(abs(z)-1.35);
    const bottom=gap<.39?.36+Math.sqrt(.39**2-gap**2):l;
    return [[-w*.7,l],[w*.7,l],[w*.8,bottom],[w*.96,bottom],[w,bottom+.065],[w,h-.17],[w*.975,h-.08],[w*.91,h-.024],[w*.7,h],[0,h+.016],[-w*.7,h],[-w*.91,h-.024],[-w*.975,h-.08],[-w,h-.17],[-w,bottom+.065],[-w*.96,bottom],[-w*.8,bottom],[-w*.7,l+.01]];
  });
  const cabin=loft([[-1.24,.805,.98,1.035],[-1.14,.855,.975,1.11],[-.64,.863,.985,1.42],[-.44,.86,.99,1.505],[-.2,.857,.995,1.54],[.34,.86,1.01,1.55],[.78,.87,1.035,1.51],[1.02,.873,1.05,1.46],[1.56,.84,1.07,1.205],[1.73,.76,1.08,1.145]],
    (z,w,l,h)=>[[-w,l],[w,l],[w*.99,l+.03],[w*.85,h-.048],[w*.78,h-.008],[0,h+.025],[-w*.78,h-.008],[-w*.85,h-.048],[-w*.99,l+.03]]);
  const roof=loft([[-.54,.58,1.508],[-.39,.69,1.551],[.1,.71,1.59],[.66,.712,1.57],[1.05,.67,1.502],[1.16,.61,1.47]],
    (z,w,h)=>[[-w,h-.048],[w,h-.048],[w,h-.013],[w*.88,h],[0,h+.016],[-w*.88,h],[-w,h-.013]]);
  const wheel=model(b=>{
    b(0,0,0,1.48,1,1,0x14151a,tire);
    b(0,0,0,.52,.228,.52,rubber,disc,0,PI/2);
    b(0,0,0,.46,.235,.46,0x76818c,disc,0,PI/2);
    b(0,0,0,.413,.24,.413,0x20252a,disc,0,PI/2);
    for(let j=0;j<10;j++){
      const a=j*PI/5;
      b(0,.137*cos(a),.137*sin(a),.25,.165,.031,steel,cube,a+.16);
    }
    b(0,0,0,.13,.26,.13,0x8a9099,disc,0,PI/2);
    b(0,0,0,.072,.264,.072,rubber,disc,0,PI/2);
  });
  // A tiny environment texture gives the glass and paint reflected sky and streets.
  const c=document.createElement('canvas');c.width=256;c.height=128;
  const ctx=c.getContext('2d'),grad=ctx.createLinearGradient(0,0,0,128);
  for(const [v,col] of [[0,'#7498c6'],[.44,'#fffbee'],[.52,'#dfc4a4'],[.56,'#484343'],[1,'#151719']])grad.addColorStop(v,col);
  ctx.fillStyle=grad;ctx.fillRect(0,0,256,128);
  for(let j=0;j<45;j++){ctx.fillStyle=j%3?'#534a43':'#ac937a';ctx.fillRect(j*6,50+10*sin(j*37),5,24)}
  const env=new T.CanvasTexture(c);env.mapping=T.EquirectangularReflectionMapping;env.colorSpace=T.SRGBColorSpace;
  const glazing=new T.MeshStandardMaterial({color:0x233854,metalness:.48,roughness:.115,envMap:env,envMapIntensity:1.18});
  function car(paint){
    const root=new T.Group(),shell=new T.Group();
    root.add(shell);
    shell.add(new T.Mesh(chassis,new T.MeshPhysicalMaterial({color:paint,metalness:.36,roughness:.28,clearcoat:.75,envMap:env,envMapIntensity:.65})),new T.Mesh(cabin,glazing),new T.Mesh(roof,glazing));
    shell.add(model(b=>{
      b(0,.425,0,1.59,.27,3.92,rubber);



      b(0,.835,2.112,1.6,.168,.095,0x410f17,ball);
      b(0,.852,2.153,1.24,.032,.019,0xff4231);
      b(0,1.15,1.9,1.68,.065,.32,rubber,ball);

      b(0,.93,2.144,.095,.076,.028,steel,ball);
      for(const s of [-1,1]){
        b(.99*s,1.096,-.69,.29,.124,.19,paint,ball);
        b(.986*s,1.09,-.633,.22,.095,.103,rubber,ball);
        b(.81*s,1.24,.182,.064,.53,.094,rubber,cube,0,s*.27);
        b(.795*s,1.257,-.828,.078,.105,.99,paint,cube,-.58,s*.12);
        b(.8*s,1.264,1.196,.13,.122,1.01,paint,cube,.46,-s*.1);
        b(.856*s,1.043,.11,.041,.038,2.22,steel,cube,-.045);
        b(.935*s,.326,0,.091,.107,1.99,rubber,ball);
        for(const z of [.015,.844])b(.943*s,.88,z,.048,.053,.228,steel,ball);
        b(.61*s,.738,-2.076,.544,.129,.143,0xfff9df,ball);
        b(.645*s,.823,2.069,.52,.163,.168,0xc20d1b,ball);
        b(.618*s,.853,2.135,.39,.041,.027,0xff5634,ball);
        b(.575*s,.382,2.106,.187,.092,.156,steel,ball);
        b(.575*s,.382,2.137,.151,.071,.151,rubber,ball);
      }
    }));
    // Independent bumper assemblies, with seats and dash behind the breakable glass.
    const bumpers=[-1,1].map(sign=>{
      const fascia=model(b=>{
        b(0,0,0,1.81,.31,.22,paint,ball);
        b(0,-.118,sign*.023,1.78,.108,.235,rubber,ball);
        b(0,.008,sign*.086,sign<0?1.24:.71,.205,.085,rubber,ball);
        for(const s of [-1,1]){
          b(s*.81,.006,-sign*.095,.193,.266,.355,paint,ball);
          b(s*.706,.032,sign*.094,.198,.058,.052,sign<0?0xfff2bd:0xda2018,ball);
        }
      });
      fascia.position.set(0,.49,sign*2.109);
      shell.add(fascia);return fascia;
    });
    root.userData.bumpers=bumpers;
    shell.add(model(b=>{
      b(0,1.008,.14,1.56,.067,2.14,0x1f242c);
      for(const s of [-1,1]){
        b(.388*s,1.138,.21,.56,.39,.18,0x282833,ball);
        b(.388*s,1.333,.23,.299,.203,.176,0x1d2028,ball);
      }
    }));
    root.rotation.order='YXZ';
    shell.children.forEach(o=>o.castShadow=o.receiveShadow=true);
    const tyres=[];
    for(const s of [-1,1])for(const k of [-1,1]){
      const tyre=wheel.clone();tyre.position.set(s*.884,.36,k*1.35);root.add(tyre);tyres.push(tyre);
    }
    root.userData.tyres=tyres;root.userData.shell=shell;scene.add(root);return root;
  }
  function hatch(paint){
    const root=new T.Group(),shell=new T.Group();root.add(shell);
    const bodyMat=new T.MeshStandardMaterial({color:paint,roughness:.24,metalness:.22,envMap:env,envMapIntensity:.85});
    const glassMat=new T.MeshStandardMaterial({color:0x1b2f3d,roughness:.09,metalness:.3,envMap:env,envMapIntensity:1.1});
    const hBody=loft([[-1.85,.62,.38,.78],[-1.72,.85,.3,.92],[-1.1,.88,.28,1.02],[.7,.88,.28,1.05],[1.55,.85,.3,.98],[1.78,.72,.38,.86]],
      (z,w,l,h)=>[[-w*.85,l],[w*.85,l],[w,l+.12],[w,h-.12],[w*.85,h],[-w*.85,h],[-w,h-.12],[-w,l+.12]]);
    const hCabin=loft([[-1.02,.78,1.0,1.04],[-.55,.8,1.02,1.46],[.85,.8,1.04,1.48],[1.42,.74,1.0,1.06]],
      (z,w,l,h)=>[[-w,l],[w,l],[w*.86,h],[-w*.86,h]]);
    const m1=new T.Mesh(hBody,bodyMat),m2=new T.Mesh(hCabin,glassMat);
    const spoiler=new T.Mesh(new T.BoxGeometry(1.42,.08,.24),bodyMat);spoiler.position.set(0,1.49,1.25);
    const bumperF=new T.Mesh(new T.BoxGeometry(1.66,.22,.16),new T.MeshStandardMaterial({color:rubber,roughness:.7}));
    bumperF.position.set(0,.42,-1.86);
    const bumperR=bumperF.clone();bumperR.position.z=1.78;
    shell.add(m1,m2,spoiler,bumperF,bumperR);
    shell.children.forEach(o=>o.castShadow=o.receiveShadow=true);
    for(const s of [-1,1])for(const k of [-1,1]){
      const t=wheel.clone();t.scale.setScalar(.92);t.position.set(s*.8,0.34,k*1.18);root.add(t);
    }
    root.rotation.order='YXZ';scene.add(root);return root;
  }
  return {car,hatch,ball};
}
