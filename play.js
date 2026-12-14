const T = THREE, $ = id => document.getElementById(id);
const scene = new T.Scene();
const cam = new T.PerspectiveCamera(62, 1, 0.15, 750);
const renderer = new T.WebGLRenderer({ canvas: $('game'), antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;

function minPixelRatio(){return Math.min(1,[1280,1920,2560][prefs.quality]/innerWidth,[720,1080,1440][prefs.quality]/innerHeight)}
function resize() {
  // Bound the internal render area even on high-DPI monitors.
  renderer.setPixelRatio(minPixelRatio());
  renderer.setSize(innerWidth, innerHeight);
  cam.aspect = innerWidth / innerHeight;
  cam.updateProjectionMatrix();
}
onresize = resize;
resize();

const { sin, cos, atan2, hypot, PI, abs, min, max, floor } = Math;

// Clear daylight sky dome + warm North Indian horizon haze
const skyGeo = new T.SphereGeometry(680, 24, 16);
const skyMat = new T.ShaderMaterial({
  side: T.BackSide,
  depthWrite: false,
  uniforms: {
    topColor: { value: new T.Color(0x4b8fd4) },
    midColor: { value: new T.Color(0x9fd0ea) },
    botColor: { value: new T.Color(0xf4dfc2) }
  },
  vertexShader: `varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `uniform vec3 topColor,midColor,botColor; varying vec3 vPos;
    void main(){
      float h = normalize(vPos).y;
      vec3 col = mix(botColor, midColor, smoothstep(-0.04, 0.22, h));
      col = mix(col, topColor, smoothstep(0.18, 0.78, h));
      vec3 dir = normalize(vPos);
      float glow = max(0.,dot(dir,normalize(vec3(-.6,.39,-.7))));
      col += vec3(.44,.32,.17)*pow(glow,18.) + vec3(.8,.7,.5)*pow(glow,950.);
      gl_FragColor = vec4(col, 1.0);
      #include <colorspace_fragment>
    }`
});
const skyDome = new T.Mesh(skyGeo, skyMat);
skyDome.frustumCulled = false;
skyDome.renderOrder = -10;
scene.background = new T.Color(0xdbe8ee);
scene.add(skyDome);
scene.fog = new T.FogExp2(0xead6b9, 0.0032);

const hemi = new T.HemisphereLight(0xfff9ec, 0xf0c299, 1.65);
scene.add(hemi);
const sun = new T.DirectionalLight(0xffeedb, 2.15);
sun.position.set(-45, 78, 52);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.near = 5;
sun.shadow.camera.far = 220;
const S_CAM = 72;
sun.shadow.camera.left = -S_CAM;
sun.shadow.camera.right = S_CAM;
sun.shadow.camera.top = S_CAM;
sun.shadow.camera.bottom = -S_CAM;
sun.shadow.bias = -0.0006;
scene.add(sun, sun.target);

let seed = 716;
function rand() { seed = seed * 16807 % 2147483647; return seed / 2147483647; }

// Procedural PBR textures (low VRAM, zero external fetches)
function makeTex(size, draw, repX = 1, repY = 1) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  draw(ctx, size);
  const tex = new T.CanvasTexture(c);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.repeat.set(repX, repY);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

const texAsphalt = makeTex(256, (ctx, s) => {
  ctx.fillStyle = '#4a4c50';
  ctx.fillRect(0, 0, s, s);
  for (let i = 0; i < 4200; i++) {
    const v = 55 + floor(rand() * 42);
    ctx.fillStyle = `rgb(${v},${v},${v + 2})`;
    ctx.fillRect(rand() * s, rand() * s, 2, 2);
  }
  ctx.fillStyle = 'rgba(195,172,135,0.16)';
  ctx.fillRect(0, 0, 22, s);
  ctx.fillRect(s - 22, 0, 22, s);
}, 1, 1);

const texCobble = makeTex(256, (ctx, s) => {
  ctx.fillStyle = '#a7957f';
  ctx.fillRect(0, 0, s, s);
  const rows = 8, cols = 6, rh = s / rows, cw = s / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const shade = 148 + floor(rand() * 34);
      ctx.fillStyle = `rgb(${shade + 14},${shade + 2},${shade - 12})`;
      ctx.fillRect(c * cw + off + 2, r * rh + 2, cw - 4, rh - 4);
    }
  }
}, 1, 1);

const texSandstone = makeTex(256, (ctx, s) => {
  ctx.fillStyle = '#d99e6b';
  ctx.fillRect(0, 0, s, s);
  const rows = 8, rh = s / rows;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * 32;
    const cols = 4, cw = s / cols;
    for (let c = -1; c <= cols; c++) {
      const v = floor(rand() * 22);
      ctx.fillStyle = `rgb(${210 + v},${148 + v},${98 + floor(v * 0.7)})`;
      ctx.fillRect(c * cw + off + 1.5, r * rh + 1.5, cw - 3, rh - 3);
    }
  }
}, 2, 2);

const texPlaster = makeTex(256, (ctx, s) => {
  ctx.fillStyle = '#ebe1cf';
  ctx.fillRect(0, 0, s, s);
  for (let i = 0; i < 2400; i++) {
    const v = 212 + floor(rand() * 32);
    ctx.fillStyle = `rgba(${v},${v - 8},${v - 18},0.35)`;
    ctx.fillRect(rand() * s, rand() * s, 3, 3);
  }
}, 1, 1);

const texGround = makeTex(256, (ctx, s) => {
  ctx.fillStyle = '#bfa979';
  ctx.fillRect(0, 0, s, s);
  for (let i = 0; i < 3200; i++) {
    const v = 155 + floor(rand() * 48);
    ctx.fillStyle = `rgb(${v},${v - 18},${v - 48})`;
    ctx.fillRect(rand() * s, rand() * s, 2 + rand() * 3, 2 + rand() * 3);
  }
}, 120, 120);

const texWater = makeTex(256, (ctx, s) => {
  ctx.fillStyle = '#257985';
  ctx.fillRect(0, 0, s, s);
  for (let i = 0; i < 260; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(130,215,224,0.18)' : 'rgba(18,75,85,0.22)';
    ctx.fillRect(rand() * s, rand() * s, 18 + rand() * 32, 2);
  }
}, 10, 10);

const cube = new T.BoxGeometry();
const leaf = new T.DodecahedronGeometry(0.5);
const cone = new T.CylinderGeometry(0.07, 0.5, 1, 12);
const cyl = new T.CylinderGeometry(0.5, 0.5, 1, 16);

const matMap = {
  lit: new T.MeshStandardMaterial({ roughness: 0.86, metalness: 0.04 }),
  stone: new T.MeshStandardMaterial({ map: texSandstone, roughness: 0.82, metalness: 0.05 }),
  plaster: new T.MeshStandardMaterial({ map: texPlaster, roughness: 0.9, metalness: 0.02 }),
  road: new T.MeshStandardMaterial({ map: texAsphalt, roughness: 0.92, metalness: 0.03 }),
  cobble: new T.MeshStandardMaterial({ map: texCobble, roughness: 0.9, metalness: 0.02 }),
  metal: new T.MeshStandardMaterial({ roughness: 0.42, metalness: 0.65 }),
  foliage: new T.MeshStandardMaterial({ roughness: 0.88, metalness: 0.0 })
};

// Use one GPU texture per material. Embedded JPEGs keep file:// play offline.
const photoMaps={};
for(const [key,src] of Object.entries(surfaces)){
  const tex=new T.TextureLoader().load(src);
  tex.colorSpace=T.SRGBColorSpace;
  tex.wrapS=tex.wrapT=T.RepeatWrapping;
  tex.anisotropy=2;
  photoMaps[key]=tex;
}
function wallSurface(map,metres,brightness){
  const m=new T.MeshStandardMaterial({map,roughness:.94});
  m.customProgramCacheKey=()=>map.uuid;
  m.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      vec3 wall=(instanceMatrix*vec4(position,1.)).xyz;
      vec3 dimensions=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
      vec3 localPoint=position*dimensions;
      vMapUv=vec2(abs(normal.x)>.5?localPoint.z:localPoint.x,abs(normal.y)>.5?localPoint.z:wall.y)/${metres.toFixed(2)};`);
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      diffuseColor.rgb*=${brightness.toFixed(2)};`);
  };
  return m;
}
matMap.limewash=wallSurface(photoMaps.painted_plaster_wall,3.8,2.4);
matMap.brick=wallSurface(photoMaps.brick_wall_001,1.95,1.65);
matMap.masonry=wallSurface(photoMaps.sandstone_blocks_05,3.6,1.48);
// World-scaled asphalt, repairs and aggregate. A separate seed preserves the map.
const sceneSeed=seed;
const asphalt=makeTex(512,(c,n)=>{
  const pixels=c.createImageData(n,n);
  for(let i=0;i<n*n;i++){
    const u=i%n,v=floor(i/n),grain=rand()*24-12;
    const tone=85+grain+1.2*sin(.049*u+.8*sin(.085*v))+1.2*cos(.073*v)+2*sin(.62*(u+v));
    pixels.data.set([tone,tone+1,tone+2,255],4*i);
  }
  c.putImageData(pixels,0,0);
  for(let i=0;i<17;i++){
    const a=rand()*n,b=rand()*n;
    c.fillStyle='rgba(39,39,36,.15)';
    c.fillRect(a,b,5+rand()*52,5+rand()*40);
    c.beginPath();c.moveTo(a,b);
    for(let j=1;j<14;j++) c.lineTo(a+j*2+rand()*5,b+j*3+rand()*4);
    c.strokeStyle='rgba(26,26,26,.51)';c.lineWidth=.9;c.stroke();
  }
});
seed=sceneSeed;
matMap.road.map=asphalt;
matMap.road.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`
    #include <uv_vertex>
    vMapUv=(instanceMatrix*vec4(position,1.)).xz*.14;`);
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    float grain=texture2D(map,vMapUv*3.73).r;
    diffuseColor.rgb*=.83+grain*1.9;`);
};
texGround.repeat.set(1070,1150);
// Index solid scenery by its actual rotated footprint. Sample the whole camera
// boom with clearance for the near plane, including projecting shop awnings.
const cells = new Map();
const cellKey = (i,j) => i * 65536 + j;
function indexSolid(x,y,z,w,h,d,r) {
  const reach = hypot(w,d)/2 + .6;
  const item = {x,z, low:y-h/2, high:y+h/2, c:cos(r), s:sin(r), w:w/2, d:d/2};
  for(let i=floor((x-reach)/8); i<=floor((x+reach)/8); i++)
    for(let j=floor((z-reach)/8); j<=floor((z+reach)/8); j++){
      const k=cellKey(i,j);
      if(!cells.has(k)) cells.set(k,[]);
      cells.get(k).push(item);
    }
}
function solidAt(X,Y,Z,pad){
  const list=cells.get(cellKey(floor(X/8),floor(Z/8)));
  return list?.some(o=>{
    if(Y<o.low-pad || Y>o.high+pad) return false;
    const dx=X-o.x,dz=Z-o.z;
    return abs(dx*o.c-dz*o.s)<o.w+pad && abs(dx*o.s+dz*o.c)<o.d+pad;
  }) || false;
}
const batches = new Map();
const helper = new T.Object3D();

function part(x, y, z, w, h, d, c, r = 0, g = cube, parent = null, matKey = 'lit') {
  if (parent) {
    const o = new T.Mesh(g, new T.MeshStandardMaterial({
      color: c,
      roughness: matKey === 'metal' ? 0.4 : 0.84,
      metalness: matKey === 'metal' ? 0.6 : 0.04
    }));
    o.position.set(x, y, z);
    o.scale.set(w, h, d);
    o.rotation.y = r;
    o.castShadow = o.receiveShadow = true;
    parent.add(o);
    return o;
  }
  if (y+h/2>.85 && y-h/2<4.2 && (g===cube || g===cyl) && w>.1 && d>.1)
    indexSolid(x,y,z,w,h,d,r);
  if(d>20&&d<3500&&w<20&&abs(x)<1150){
    const n=Math.ceil(d/12);
    for(let j=0;j<n;j++){
      const u=d*((j+.5)/n-.5);
      part(x+sin(r)*u,y,z+cos(r)*u,w,h,d/n+.03,c,r,g,parent,matKey);
    }
    return;
  }
  helper.position.set(x, y+relief(x,z), z);
  helper.rotation.set(0, r, 0);
  if(d>=2&&d<20&&h<.3){
    const dx=sin(r)*d/2,dz=cos(r)*d/2;
    helper.rotateX(-Math.atan((relief(x+dx,z+dz)-relief(x-dx,z-dz))/d));
    helper.rotateZ(Math.atan((relief(x+1*cos(r),z-sin(r))-relief(x-cos(r),z+sin(r)))/2));
  }
  helper.scale.set(w, h, d);
  helper.updateMatrix();
  const key = matKey + '|' + g.uuid + (abs(x)>1100?'|test':z<-1400?'|north':z<-600?'|mid':'|core');
  if (!batches.has(key)) batches.set(key, { g, m: matMap[matKey], items: [] });
  batches.get(key).items.push([helper.matrix.clone(), c]);
}

function flush() {
  for (const { g, m, items } of batches.values()) {
    const mesh = new T.InstancedMesh(g, m, items.length);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    items.forEach(([tr, c], i) => {
      mesh.setMatrixAt(i, tr);
      mesh.setColorAt(i, new T.Color(c));
    });
    mesh.computeBoundingSphere(); scene.add(mesh);
  }
  batches.clear();
}

const labelCache = new Map();
const lampGlowMat = new T.MeshStandardMaterial({ color: 0xfff0c8, emissive: 0xffaa38, emissiveIntensity: 0, roughness: 0.3 });

function label(txt, x, y, z, w, r, bg = '#8f2e14', border = '#ffe29a', sub = '') {
  const key = `${txt}|${bg}|${border}|${sub}`;
  let entry = labelCache.get(key);
  if (!entry) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = sub ? 128 : 100;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = border;
    ctx.lineWidth = 6;
    ctx.strokeRect(5, 5, canvas.width - 10, canvas.height - 10);
    ctx.fillStyle = bg === '#fec542' ? '#171514' : '#fff8e2';
    ctx.font = 'bold 52px "Nirmala UI", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(txt, 256, sub ? 62 : 69, 476);
    if (sub) {
      ctx.fillStyle = bg === '#fec542' ? '#171514' : '#ffd98a';
      ctx.font = 'bold 26px "Segoe UI", sans-serif';
      ctx.fillText(sub, 256, 104, 470);
    }
    const tex = new T.CanvasTexture(canvas);
    tex.colorSpace = T.SRGBColorSpace;
    entry = {
      mat: new T.MeshStandardMaterial({ map: tex, roughness: 0.6, side: T.DoubleSide }),
      aspect: canvas.height / 512
    };
    labelCache.set(key, entry);
  }
  const o = new T.Mesh(new T.PlaneGeometry(w, w * entry.aspect), entry.mat);
  o.position.set(x, y, z);
  o.rotation.y = r;
  scene.add(o);
  return o;
}

const blocks = [], roads = [];
function inside(x, z, p) {
  let hit = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [a, b] = p[i], [c, d] = p[j];
    if ((b > z) !== (d > z) && x < (c - a) * (z - b) / (d - b) + a) hit = !hit;
  }
  return hit;
}

function polygon(p, h, c, y = 0, mat = null) {
  const sh = new T.Shape(p.map(([x, z]) => new T.Vector2(x, -z)));
  const g = new T.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false });
  const m = mat || new T.MeshStandardMaterial({ color: c, map: photoMaps.painted_plaster_wall, roughness: 0.88, metalness: 0.03 });
  if(!mat){
    const uv=g.attributes.uv,pt=g.attributes.position;
    for(let i=0;i<uv.count;i+=3){
      const useX=abs(pt.getX(i)-pt.getX(i+1))+abs(pt.getX(i)-pt.getX(i+2))>abs(pt.getY(i)-pt.getY(i+1))+abs(pt.getY(i)-pt.getY(i+2));
      for(let j=i;j<i+3;j++)uv.setXY(j,(useX?pt.getX(j):pt.getY(j))/4,pt.getZ(j)/4);
    }
    m.color.multiplyScalar(2.35);
  }
  const o = new T.Mesh(g, m);
  o.rotation.x = -PI / 2;
  o.position.y = y+relief(p[0][0],p[0][1]);
  o.castShadow = true;
  o.receiveShadow = true;
  scene.add(o);
  return o;
}

// Ground plane with procedural earthy texture
const ground = new T.Mesh(
  new T.PlaneGeometry(5800, 6200,290,310),
  new T.MeshStandardMaterial({ map: texGround, roughness: 0.96, metalness: 0.0 })
);
ground.rotation.x = -PI / 2;
ground.position.set(0, -0.08, -1200);
const groundPoints=ground.geometry.attributes.position;
for(let i=0;i<groundPoints.count;i++)groundPoints.setZ(i,relief(groundPoints.getX(i),-1200-groundPoints.getY(i)));
ground.geometry.computeVertexNormals();
ground.receiveShadow = true;
scene.add(ground);

// Water bodies (Manasi Ganga & Kunds)
const waterMat = new T.MeshStandardMaterial({
  map: texWater,
  color: 0xbceef2, emissive: 0x146272, emissiveIntensity: .67,
  roughness: 0.18,
  metalness: 0.03
});
// Fine reflected wave bands fade with view distance to avoid shimmer.
const waterTime = {value:0};
waterMat.onBeforeCompile = shader => {
  shader.uniforms.waveTime = waterTime;
  shader.vertexShader = 'varying vec3 lakePos;\n'+shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\n lakePos=(modelMatrix*vec4(position,1.)).xyz;');
  shader.fragmentShader = 'uniform float waveTime; varying vec3 lakePos;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec2 q = lakePos.xz;
    float d = length(cameraPosition-lakePos);
    float n = sin(q.y*4.2+sin(q.x*1.2+waveTime)+waveTime*1.2);
    float n2 = sin(q.y*9.7+sin(q.x*2.1-waveTime)*1.8-waveTime);
    float glint = smoothstep(1.1,1.95,n+n2);
    outgoingLight = mix(vec3(.024,.22,.225),vec3(.31,.55,.62),smoothstep(8.,150.,d))
      + (1.-smoothstep(28.,105.,d))*(vec3(.5,.62,.59)*glint + vec3(.018,.035,.04)*n);
    #include <opaque_fragment>`);
};
for (const p of town.water) polygon(p, 0.11, 0x349eaa, -0.02, waterMat);
for (const p of town.platforms) polygon(p, 0.28, 0xd6b490);

function segments(p, cb) {
  for (let i = 1; i < p.length; i++) {
    const [x, z] = p[i - 1], [u, v] = p[i], l = hypot(u - x, v - z);
    if (l > 0.1) cb(x, z, (u - x) / l, (v - z) / l, l, atan2(u - x, v - z));
  }
}

// Test curb samples against all intersecting road centerlines, including later ways.
const junctions=[];
for(const [line,width] of town.roads) segments(line,(u,v,a,b,l)=>{
  if(hypot(u,v)<550)junctions.push({u,v,a,b,l,width});
});
function crossesRoad(X,Z,A,B){
  return junctions.some(({u,v,a,b,l,width})=>{
    if(abs(a*A+b*B)>.95)return false;
    const t=max(0,min(l,(X-u)*a+(Z-v)*b));
    return (X-u-a*t)**2+(Z-v-b*t)**2<(width/2+.95)**2;
  });
}
// Roads with asphalt/cobble surfaces, stone curbs & lane markings
for (const [p, w] of town.roads) segments(p, (x, z, a, b, l, r) => {
  roads.push([x, z, a, b, l, w]);
  const X = x + a * l / 2, Z = z + b * l / 2;
  const isPaved = w >= 5;
  part(X, -0.055, Z, w + 1.8, 0.09, l + 1.2, 0xcab394, r, cube, null, 'cobble');
  part(X, -0.02, Z, w, 0.05, l + 0.6, isPaved ? 0xffffff : 0xccb89e, r, cube, null, isPaved ? 'road' : 'cobble');
  if (w >= 8) {
    for (let i = 2; i < l; i += 7) part(x + a * i, 0.014, z + b * i, 0.14, 0.02, 2.7, 0xffe49e, r);
    if (hypot(X,Z)<420 && l>7) {
      for(const side of [-1,1]){
        const offset=side*(w/2-.38);

        for(let n=1;n<l;n+=2.2){
          const edge=side*(w/2+.16);
          if(crossesRoad(x+a*n+b*edge,z+b*n-a*edge,a,b))continue;
          part(x+a*n+b*offset,.018,z+b*n-a*offset,.088,.012,2.19,0xd5c7a6,r);
          part(x+a*n+b*edge,.073,z+b*n-a*edge,.35,.142,2.16,
            floor(n/2.2)%2?0x565756:0xd7b683,r);
        }
        for(let n=8;n<l-2;n+=17){
          const gutter=side*(w/2-.18);
          part(x+a*n+b*gutter,.021,z+b*n-a*gutter,.29,.022,.77,0x373631,r);
          for(let k=-3;k<=3;k++)part(x+a*(n+k*.105)+b*gutter,.036,z+b*(n+k*.105)-a*gutter,.28,.015,.027,0x88847c,r);
        }
      }
    }
  }
});

function onRoad(x, z, extra = 0) {
  return roads.some(([u, v, a, b, l, w]) => {
    const d = max(0, min(l, (x - u) * a + (z - v) * b));
    return (x - u - a * d) ** 2 + (z - v - b * d) ** 2 < (w / 2 + extra) ** 2;
  });
}

// Rail corridor
for (const p of town.rail) segments(p, (x, z, a, b, l, r) => {
  part(x + a * l / 2, 0.024, z + b * l / 2, 3.2, 0.06, l, 0x655d57, r);
  for (const s of [-0.84, 0.84]) part(x + a * l / 2 + s * b, 0.12, z + b * l / 2 - s * a, 0.12, 0.12, l, 0xb6b9b9, r, cube, null, 'metal');
  for (let i = 0; i < l; i += 1.3) part(x + a * i, 0.062, z + b * i, 2.5, 0.06, 0.24, 0x493e34, r);
});

const colors = [0xe8b980, 0xf2d1a8, 0xc88462, 0xd99b82, 0x9fc2bc, 0xebe0be];
for (const [p] of town.buildings) {
  if (p.length > 3 && !p.some(([a, b]) => hypot(a - 60, b + 244) < 32 || hypot(a + 100, b + 2790) < 45)) {
    polygon(p, 4.5 + rand() * 7.5, colors[floor(rand() * 6)]);
    blocks.push(p);
  }
}

// Braj temple Shikhara builder
function tower(x, z, h, scale = 1) {
  for (let i = 0; i < 7; i++) {
    const w = (4.6 - i * 0.56) * scale;
    part(x, h + i * 0.62 * scale, z, w, 0.68 * scale, w, i % 2 ? 0xffcf88 : 0xe99858, 0, cyl, null, 'stone');
  }
  part(x, h + 4.8 * scale, z, 1.9 * scale, 2.6 * scale, 1.9 * scale, 0xe0823e, 0, cone, null, 'stone');
  part(x, h + 6.4 * scale, z, 0.7 * scale, 0.45 * scale, 0.7 * scale, 0xf5be4c, 0, cyl, null, 'metal');
  part(x, h + 7.2 * scale, z, 0.11, 2.6 * scale, 0.11, 0x763f28, 0, cyl, null, 'metal');
  part(x + 0.75 * scale, h + 8.1 * scale, z, 1.5 * scale, 0.82 * scale, 0.08, 0xf24e14);
}

// ============================================================================
// Daan Ghati study, OSM polygon 673308052. Facade dimensions pending survey.
// ============================================================================
if (town.danGhati && town.danGhati.length > 3) {
  const dg = town.danGhati;
  // Sandstone plinth & courtyard floor (exact OSM footprint)
  polygon(dg, 0.46, 0xebd1ad, 0, new T.MeshStandardMaterial({ map: texSandstone, color: 0xf1d6b0, roughness: 0.78 }));

  // Front road-facing edge: [-32.42, 21.57] -> [4.68, 36.99]
  const fx1 = -32.42, fz1 = 21.57, fx2 = 4.68, fz2 = 36.99;
  const fmx = (fx1 + fx2) / 2, fmz = (fz1 + fz2) / 2;
  const fang = atan2(fz2 - fz1, fx2 - fx1);
  // Outward normal toward MDR143W (+z, -x direction)
  const fnx = -sin(fang), fnz = cos(fang);
  const fRot = -fang;

  // Front entry steps leading from MDR143W up onto the temple plinth
  for (let s = 0; s < 4; s++) {
    part(fmx + fnx * (1.8 - s * 0.55), 0.06 + s * 0.11, fmz + fnz * (1.8 - s * 0.55), 11.5, 0.14, 0.65, 0xe8c498, fRot, cube, null, 'stone');
  }

  // Grand Torana Entrance Gate aligned with the real road edge
  const gateX = fmx - fnx * 0.6, gateZ = fmz - fnz * 0.6;
  const gCos = cos(fRot), gSin = sin(fRot);
  const gLocal = (u, y, v, W, H, D, C, g = cube, m = 'stone') =>
    part(gateX + gCos * u + gSin * v, y, gateZ - gSin * u + gCos * v, W, H, D, C, fRot, g, null, m);

  // Flanking front boundary wall with sandstone coping
  for (const side of [-1, 1]) {
    gLocal(side * 12.2, 2.2, 0, 14.5, 3.6, 0.75, 0xf2c897);
    gLocal(side * 12.2, 4.1, 0, 14.8, 0.35, 0.95, 0xd88e58);
    // Decorative wall arches
    for (let u = 7; u <= 17; u += 3.2) gLocal(side * u, 2.1, 0.4, 1.8, 2.3, 0.12, 0x9b4628);
  }
  // Torana Gate Pillars & Archway
  for (const s of [-1, 1]) {
    gLocal(s * 4.2, 3.2, 0, 1.45, 5.6, 1.45, 0xe3995f);
    gLocal(s * 4.2, 6.1, 0, 1.85, 0.45, 1.85, 0xf8d79e);
    // Corner Chhatri domes atop gate pillars
    for (const dx of [-0.55, 0.55]) for (const dz of [-0.55, 0.55]) {
      gLocal(s * 4.2 + dx, 7.1, dz, 0.24, 1.7, 0.24, 0xf5cc8d, cyl);
    }
    gLocal(s * 4.2, 8.2, 0, 1.7, 0.9, 1.7, 0xe88f4c, cone);
    gLocal(s * 4.2, 8.9, 0, 0.35, 0.35, 0.35, 0xf5c542, cyl, 'metal');
  }
  // Carved arches and concentric sandstone trim.
  for (const side of [-1,1]){
    for(let u=7;u<=17;u+=3.2) {
      for(let j=0;j<=14;j++){
        const a=PI*j/14;
        gLocal(side*u+cos(a)*.91,2.45+sin(a)*1.16,.51,.24,.26,.28,0xffdda0,leaf);
      }
      for(const dx of [-1,1]) gLocal(side*u+dx*.96,1.52,.52,.17,1.94,.24,0xffd7a4,cyl);
    }
    for(let y=1;y<5.1;y+=.6) gLocal(side*4.2,y,0,1.58,.09,1.58,0xffde9b);
    gLocal(side*12.2,.66,.46,14.55,.44,.34,0xb45b38);
  }
  for(let j=0;j<=72;j++){
    const u=j/10-3.6;
    gLocal(u,4.68-.48*abs(sin(u*PI/2.4)),1,.15,.17,.15,j%5?0xff8909:0xfcd238,leaf);
  }
  // Gate lintel & upper cornice
  gLocal(0, 5.6, 0, 10.4, 1.4, 1.5, 0xe3995f);
  gLocal(0, 6.5, 0, 11.0, 0.45, 1.9, 0xf7d79d);
  // Reference DG-01: pierced parapet, arcade and overhanging rock relief.
  for(let i=-24;i<=24;i++)gLocal(i*.21,6.93,.78,.12,.57,.2,0xf4ce99);
  gLocal(0,7.25,.78,10.8,.15,.28,0xffdcaa);
  for(let j=0;j<6;j++)for(let i=-9+j;i<=9-j;i++){
    const t=sin(i*34+j*12);
    gLocal(i*.51,9.1+j*.34+t*.09,-.2+j*.17,1.09,.88,2.1+t*.36,t>.1?0x866042:0xb48757,leaf);
  }
  for(let i=-3;i<=3;i++){
    gLocal(i*.87,7.9,.22,.61,1.32,.45,[0x9c4633,0xe4ac38,0x3d786b,0x417ca5][abs(i)],cone);
    gLocal(i*.87,8.58,.22,.35,.4,.36,0xbd8858,leaf);
  }
  // Marigold garland & brass bell at gate
  for (let u = -3.0; u <= 3.0; u += 0.6) {
    gLocal(u, 4.65 - abs(u) * 0.08, 0.72, 0.34, 0.34, 0.34, abs(floor(u * 2)) % 2 ? 0xff8c1a : 0xffcc1a, leaf, 'foliage');
  }
  gLocal(0, 4.15, 0.2, 0.45, 0.65, 0.45, 0xd8a832, cone, 'metal');

  // Hindi & English Gate Signboard
  label('श्री दानघाटी मंदिर', gateX + gSin * 0.85, 5.65, gateZ + gCos * 0.85, 8.2, fRot, '#8b2912', '#ffe091', 'SHRI DAAN GHATI MANDIR');

  // Perimeter temple compound walls along the rest of the OSM polygon
  for (let i = 0; i < dg.length - 1; i++) {
    const [x1, z1] = dg[i], [x2, z2] = dg[i + 1];
    // Skip front road-facing edge (handled by Torana gate)
    const forward = hypot(x1-fx1,z1-fz1)<1 && hypot(x2-fx2,z2-fz2)<1;
    const reverse = hypot(x2-fx1,z2-fz1)<1 && hypot(x1-fx2,z1-fz2)<1;
    if (forward || reverse) continue;
    const len = hypot(x2 - x1, z2 - z1);
    const rot = atan2(x2 - x1, z2 - z1);
    part((x1 + x2) / 2, 2.2, (z1 + z2) / 2, 0.7, 3.7, len, 0xedd1aa, rot, cube, null, 'plaster');
    part((x1 + x2) / 2, 4.15, (z1 + z2) / 2, 0.9, 0.3, len + 0.2, 0xd98f58, rot, cube, null, 'stone');
  }

  // Inner Sanctum (Garbhagriha), Mandapa Colonnade & Main Shikhara
  const cx = -3.2, cz = -2.5;
  part(cx, 0.7, cz, 16, 0.5, 16, 0xf2d9b6, fRot, cube, null, 'stone');
  part(cx, 3.6, cz, 14.5, 5.2, 14.5, 0xe89b62, fRot, cube, null, 'stone');
  part(cx, 6.4, cz, 15.6, 0.55, 15.6, 0xffdba1, fRot, cube, null, 'stone');
  // Open front colonnade pillars & Giriraj Shila sanctum
  for (let u = -5.5; u <= 5.5; u += 2.75) {
    part(cx + gCos * u + gSin * 7.6, 3.3, cz - gSin * u + gCos * 7.6, 0.52, 4.8, 0.52, 0xf7d49c, fRot, cyl, null, 'stone');
  }
  part(cx + gSin * 6.8, 2.4, cz + gCos * 6.8, 5.8, 3.8, 0.4, 0x5c2916, fRot);
  // Sacred Giriraj Shila inside sanctum
  part(cx + gSin * 3.8, 1.55, cz + gCos * 3.8, 2.2, 1.4, 1.8, 0x3b3532, fRot, leaf, null, 'stone');
  part(cx + gSin * 4.1, 2.1, cz + gCos * 4.1, 1.3, 0.4, 0.4, 0xff9d1a, fRot, leaf, null, 'foliage');

  // Main Shikhara & secondary mandapa domes
  tower(cx, cz, 6.7, 1.35);
  tower(cx + gCos * 8, cz - gSin * 8, 5.2, 0.85);
  tower(cx - gCos * 8, cz + gSin * 8, 5.2, 0.85);

  // Collision on inner sanctum & side walls (allows walking up to the gate & courtyard)
  blocks.push([
    [cx - 8, cz - 8], [cx + 8, cz - 8], [cx + 8, cz + 8], [cx - 8, cz + 8]
  ]);
}

// ============================================================================
// REAL NEARBY LANDMARKS FROM OSM: Harideva Mandir & Water Tower
// ============================================================================
if (town.harideva && town.harideva.length > 3) {
  polygon(town.harideva, 6.2, 0xe8a06b, 0, new T.MeshStandardMaterial({ map: texSandstone, color: 0xe8a06b, roughness: 0.8 }));
  blocks.push(town.harideva);
  const hx = town.harideva.reduce((s, p) => s + p[0], 0) / town.harideva.length;
  const hz = town.harideva.reduce((s, p) => s + p[1], 0) / town.harideva.length;
  tower(hx, hz, 6.2, 1.05);
  label('हरिदेव जी मंदिर', hx, 4.6, hz + 11, 8, 0, '#7e2a14', '#ffe091', 'HARIDEVA MANDIR');
}

if (town.waterTower) {
  const [wx, wz] = town.waterTower;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * PI * 2;
    part(wx + cos(a) * 3.2, 7.5, wz + sin(a) * 3.2, 0.65, 15, 0.65, 0xc9c3b8, 0, cyl, null, 'plaster');
  }
  part(wx, 16.5, wz, 9.2, 4.2, 9.2, 0xd8d2c7, 0, cyl, null, 'plaster');
  part(wx, 19.0, wz, 9.8, 0.7, 9.8, 0x3b7892, 0, cyl, null, 'plaster');
  blocks.push([[wx - 4.5, wz - 4.5], [wx + 4.5, wz - 4.5], [wx + 4.5, wz + 4.5], [wx - 4.5, wz + 4.5]]);
}

function tree(x, z) {
  const h = 3.2 + rand() * 3.2;
  part(x, h * 0.5, z, 0.44, h, 0.44, 0x6f4e37, 0, cyl, null, 'lit');
  for (let i = -1; i < 2; i++) {
    const Y=h+.6+rand()*1.8,Z=z+(rand()-.5)*1.6,spin=rand();
    for(let j=0;j<(hypot(x,z)<260?9:1);j++){
      const a=j*2.4+spin,spread=j?1.16:0,size=j?1.84:3.34;
      part(x+i*1.25+spread*cos(a),Y+sin(3.3*a)*.72,Z+spread*sin(a),size,size*.94,size,[0x598138,0x467235,0x70963b][j%3],a,leaf,null,'foliage');
    }
  }
  part(x, 0.02, z, 2.2, 0.04, 2.2, 0x8d805c, 0, cyl);
}

// ============================================================================
// REALISTIC BAZAAR BUILDINGS, SHOPS & OVERHEAD WIRES AROUND DAAN GHATI
// ============================================================================
const shops = [];
const shopNames = [
  'ब्रज मिष्ठान भंडार',
  'राधे लस्सी एवं पेड़ा',
  'गिरिराज पूजा सामग्री',
  'गोवर्धन चाय घर',
  'श्रीजी प्रसाद भंडार',
  'ब्रज वस्त्रालय'
];
const awningColors = [0x146e73, 0xb83c24, 0xd47e1c, 0x265985, 0x8d2d45];
let poleCount = 0;

for (const [x, z, a, b, l, w] of roads) {
  if (w < 4 || abs(x) > 650 || z > 500 || z < -3090) continue;

  // Overhead electric poles, streetlamps & dual wire spans along MDR143W near Daan Ghati
  if (w >= 8 && hypot(x, z) < 240) {
    for (let i = 8; i < l; i += 24) {
      const side = (poleCount++ % 2) ? 1 : -1;
      const px = x + a * i + b * side * (w / 2 + 0.75);
      const pz = z + b * i - a * side * (w / 2 + 0.75);
      if (hypot(px + 14, pz - 32) < 16) continue;
      const poleAng = atan2(a, b);
      part(px, 3.4, pz, 0.22, 6.8, 0.22, 0x5c6064, 0, cyl, null, 'metal');
      part(px, 6.4, pz, 1.5, 0.1, 0.1, 0x45494d, poleAng, cube, null, 'metal');
      // Streetlamp arm & glowing bulb head
      part(px - b * side * 0.55, 5.8, pz + a * side * 0.55, 0.1, 0.1, 1.2, 0x45494d, atan2(-b * side, a * side), cube, null, 'metal');
      const bulb = new T.Mesh(new T.BoxGeometry(0.45, 0.16, 0.26), lampGlowMat);
      bulb.position.set(px - b * side * 1.05, 5.72, pz + a * side * 1.05);
      bulb.rotation.y = atan2(-b * side, a * side);
      scene.add(bulb);
      // Dual sagging wire spans along road
      if (i + 24 < l) {
        const nx = x + a * (i + 24) + b * side * (w / 2 + 0.75);
        const nz = z + b * (i + 24) - a * side * (w / 2 + 0.75);
        const span = hypot(nx - px, nz - pz), spanRot = atan2(nx - px, nz - pz);
        part((px + nx) / 2, 6.15, (pz + nz) / 2, 0.04, 0.04, span, 0x222222, spanRot);
        part((px + nx) / 2, 5.85, (pz + nz) / 2, 0.035, 0.035, span, 0x2a2a2a, spanRot);
      }
    }
  }

  for (let i = 5; i < l; i += 9.5) {
    for (const side of [-1, 1]) {
      const X = x + a * i + b * side * (w / 2 + 5.8);
      const Z = z + b * i - a * side * (w / 2 + 5.8);
      if (
        (town.danGhati && inside(X, Z, town.danGhati)) ||
        hypot(X - 4, Z + 2) < 38 ||
        hypot(X - 60, Z + 245) < 34 ||
        (Z < -700 && rand() < 0.8) ||
        onRoad(X, Z, 4.1) ||
        town.water.some(p => inside(X, Z, p)) ||
        blocks.some(p => inside(X, Z, p)) ||
        shops.some(([u, v]) => hypot(X - u, Z - v) < 8.6) ||
        (abs(X + 116 + (Z + 2796) * 0.585) < 32 && Z < -2250)
      ) continue;

      if (rand() < 0.18) { tree(X, Z); continue; }

      const r = atan2(-b * side, a * side);
      const floors = rand() < 0.35 ? 3 : 2;
      const h = 3.6 + floors * 3.1;
      const c = colors[floor(rand() * 6)];
      if (hypot(X+19,Z-41)<13) continue;
      shops.push([X, Z]);

      const local = (u, y, v, W, H, D, C, g = cube, m = 'plaster') =>
        part(X + cos(r) * u + sin(r) * v, y, Z - sin(r) * u + cos(r) * v, W, H, D, C, r, g, null, m);

      const detailed=hypot(X,Z)<230, variant=abs(floor(X*13+Z*7))%5;
      if (detailed) {
        // Limewash trim, corner piers, rain pipes and balcony plants.
        local(0,.215,4.35,8.35,.31,1.63,0xbba084,cube,'stone');
        local(0,.09,5.29,8.42,.17,.45,0x9a846f);
        for(const s of [-1,1]){
          local(s*3.86,h/2,3.72,.32,h,.34,0xf0d6ab);
          local(s*3.84,1.6,3.94,.18,3.2,.16,0x784929);
          local(s*3.58,1.64,4.98,.059,2.93,.059,0x463a2c,cyl);
          for(let f=0;f<3;f++){
            const y=1.4+f*3.1;
            local(s*4.118,y,0,.04,.16,7.28,0xdfc59b);
            for(const v of [-1.7,1.7]){
              local(s*4.123,y+.3,v,.06,1.44,1.08,0x40555c);
              local(s*4.17,y+.3,v,.09,1.48,.058,0xdecfa2);
              local(s*4.21,y+1.12,v,.39,.13,1.38,0xf1d8b5);
            }
          }
        }
        local(3.23,h/2,3.73,.114,h,.114,0x9c9585,cyl);
        for(let n=-4;n<=4;n++){
          local(n*.68,1.24,3.96,.35,.26,.34,[0xe58223,0xc34a21,0xb1a637][(n+4)%3],leaf);
          local(n*.68,1.38,3.95,.18,.18,.18,0xe4a334,leaf);
        }
        for(let n=0;n<7;n++)local(0,2.25+n*.095,3.704,6.45,.027,.04,0x464b48);
      }
      // Main building body + rooftop parapet + water tank
      local(0,h/2,0,8.2,h,7.2,variant===0?0xfff4e4:variant===3?0xffe3c9:c,cube,
        variant===0?'brick':variant===3?'masonry':'limewash');
      local(0,h+.45,0,8.3,.9,7.3,c,cube,'limewash');
      local(0, h + 0.15, 3.7, 8.5, 0.24, 0.9, 0xf2d2a0, cube, 'stone');
      if (rand() < 0.65) local(2.1, h + 1.1, -1.6, 1.1, 1.3, 1.1, rand() < 0.5 ? 0x1e2226 : 0xe4e2dc, cyl);

      // Ground-floor shopfront: dark interior recess, rolled shutter top, counter & awning
      local(0, 1.45, 3.55, 6.4, 2.8, 0.2, 0x26292c);
      local(0, 2.55, 3.62, 6.4, 0.65, 0.14, 0x7e858c, cube, 'metal'); // rolled shutter box
      local(0, 0.55, 3.85, 5.8, 0.95, 0.75, 0x9b643b); // shop counter
      // Display sweets / garlands / brass pots on counter
      if (hypot(X, Z) < 190) {
        for (let u = -2.0; u <= 2.0; u += 1.0) {
          local(u, 1.12, 3.9, 0.55, 0.2, 0.45, u === 0 ? 0xff9c24 : 0xe8b84b, cube, 'metal');
        }
      }
      if(detailed){
        for(let k=0;k<12;k++)local(-2.18,1.2+.11*k,3.78,1.79,.097,.15,k%3?0x687578:0x4f595b,cube,'metal');
        for(let k=0;k<8;k++)local(3.44+.17*sin(k),.23+.32*k,3.65,.29+.2*cos(k),.27,.04,0x997053,cube,'masonry');
      }
      // Cloth awning / chhajja
      const awning=awningColors[floor(rand()*awningColors.length)];
      local(0,2.93,4.35,7.6,.12,1.75,awning);
      if(detailed)for(let j=-9;j<=9;j++){
        const color=j%2===0?awning:0xffedc9;
        local(j*.4,2.79,5.2,.398,.28,.07,color);
        local(j*.4,2.96,4.35,.398,.087,1.75,color);
      }

      // Upper floor windows, chhajja ledges & balcony railings
      for (let f = 1; f <= floors; f++) {
        const y = 1.6 + f * 3.1;
        local(0, y - 1.0, 4.05, 7.9, 0.18, 1.1, 0xf5d6a6, cube, 'stone'); // balcony slab
        local(0,y-.19,4.55,7.8,.074,.08,0x4b4741,cube,'metal');
        if(detailed){
          local(0,y-.75,4.55,7.8,.042,.06,0x48443e);
          for(let j=-11;j<=11;j++)local(j*.35,y-.56,4.55,.036,.76,.04,0x45453f);
          const u=(variant-2)*1.36;
          local(u,y-.71,4.21,.39,.39,.39,0xb95128,cyl);
          local(u,y-.37,4.21,.62,.54,.64,0x52743b,leaf);
          if(variant%2===0){
            local(-3.15,y+.42,3.82,.94,.65,.4,0xe2dfcf);
            local(-3.15,y+.42,4.027,.53,.037,.53,0x524e4a,cyl);
            for(let j=-3;j<=3;j++)local(-3.15,y+.42+j*.069,4.04,.68,.024,.024,0x717575);
          }
        }
        for (const u of [-2.2, 0, 2.2]) {
          local(u, y + 0.1, 3.62, 1.15, 1.5, 0.12, 0x33474f);
          if(detailed){
            const frame=variant===1?0x694430:0xf1dbb5;
            for(let j=-1;j<=1;j++)local(u+j*.566,y+.1,3.71,.053,1.55,.07,frame);
            local(u,y+.4,3.71,1.18,.046,.073,frame);
            local(u,y-.64,3.75,1.31,.112,.22,frame);
          }
          local(u, y + 0.95, 3.82, 1.4, 0.14, 0.55, 0xe8c798, cube, 'stone');
        }
      }

      // Bilingual/Hindi fictional shop signboard near town center
      if (hypot(X, Z) < 175) {
        label(shopNames[floor(rand() * shopNames.length)], X + sin(r) * 4.68, 3.62, Z + cos(r) * 4.68, 5.1, r, ['#125b5e','#853019','#304463','#802348','#624322'][variant], '#ffdf94');
      }
    }
  }
}

// Directional road signboards near Daan Ghati
label('परिक्रमा मार्ग →', -29, 2.8, 34, 4.4, 0.35, '#195d32', '#ffffff', 'मानसी गंगा 250 m ↑');

// Manasi Ganga Ghats + Evening Diya Clusters & Floating Marigolds
for (let i = 0; i < 10; i++) {
  part(60, 0.05 + i * 0.12, -259 + i * 1.45, 42, 0.2, 1.5, 0xe1aa77, 0, cube, null, 'stone');
}
for (let d = -16; d <= 16; d += 8) {
  const diya = new T.Mesh(new T.CylinderGeometry(0.16, 0.1, 0.09, 8), lampGlowMat);
  diya.position.set(60 + d, 0.2, -259.6);
  scene.add(diya);
}
for (const x of [44, 76]) {
  for (const i of [-2, 2]) part(x + i, 3, -246, 0.5, 4, 0.5, 0xfad69c, 0, cyl, null, 'stone');
  tower(x, -246, 5, 0.9);
}
label('मानसी गंगा', 53, 2.9, -246, 5.8, 0, '#8f2e14', '#ffe29a', 'MANASI GANGA GHAT');

for(const side of [-1,1]){
  const u=60+side*10;
  for(const dx of [-1.6,1.6])for(const dz of [-1.6,1.6]){
    part(u+dx,2.6,-252+dz,.38,4,.38,0xf7c791,0,cyl,null,'stone');
    part(u+dx,1,-252+dz,.72,.6,.72,0xb7724c);
  }
  part(u,4.6,-252,4.9,.38,4.9,0xd38652);
  part(u,4.93,-252,4.35,.32,4.35,0xffd29a);
  part(u,5.6,-252,4.2,1.5,4.2,0xe69257,0,cone);
  part(u,6.57,-252,.38,.67,.38,0xffbd34,0,leaf);
}
for(const X of [51,55])part(X,1.8,-246.15,.12,2,.12,0x653f2e);
// Realistic Giriraj Parvat rocky ridge & scrub foliage
const rockColors = [0x6e5c4c, 0x826f5d, 0x5c4c3f, 0x94806c];
for (let i = 0; i < 190; i++) {
  const a = rand() * PI * 2;
  if (sin(a) > 0.24) continue;
  const rx = 95 + cos(a) * (178 + rand() * 24), rz = -425 + sin(a) * (185 + rand() * 22);
  const rh = 7 + rand() * 14, rw = 11 + rand() * 12;
  part(rx, rh * 0.45, rz, rw, rh, rw * 0.85, rockColors[i % 4], a, leaf, null, 'stone');
  if (i % 3 === 0) part(rx + (rand() - 0.5) * 6, rh * 0.85, rz + (rand() - 0.5) * 6, 4.5, 4.2, 4.5, [0x4c7438, 0x62863c][i % 2], rand(), leaf, null, 'foliage');
}
for (let i = 0; i < 170; i++) {
  const d = rand() * 500;
  tree(-100 - d + rand() * 100, 90 + d * 1.1 + rand() * 55);
}

// Daan Ghati bazaar street props (flower/prasad thela cart & queue railing off-road)
part(-25.5, 0.45, 29.2, 1.9, 0.16, 1.1, 0x8a5832, 0.36);
for (const wx of [-0.7, 0.7]) part(-25.5 + wx * cos(0.36), 0.25, 29.2 - wx * sin(0.36), 0.48, 0.1, 0.48, 0x22252a, 0.36, cyl, null, 'metal');
for (let u = -0.6; u <= 0.6; u += 0.4) part(-25.5 + u * cos(0.36), 0.68, 29.2 - u * sin(0.36), 0.34, 0.28, 0.34, u < 0 ? 0xff941a : 0xffd028, 0, leaf, null, 'foliage');

// Respectful roadside Braj cattle (resting off-centerline)
for (const [cx, cz, cr, cc] of [[-33, 27, 0.4, 0xf2ede2], [28, 62, 1.9, 0x8c5c3e], [44, -236, 0.2, 0xe8dfd0], [-65, 21, -0.5, 0xf2ede2]]) {
  part(cx, 0.55, cz, 0.65, 0.65, 1.35, cc, cr);
  part(cx + sin(cr) * 0.75, 0.78, cz + cos(cr) * 0.75, 0.34, 0.38, 0.42, cc, cr);
  for (const s of [-0.12, 0.12]) part(cx + sin(cr) * 0.78 + cos(cr) * s, 1.04, cz + cos(cr) * 0.78 - sin(cr) * s, 0.05, 0.18, 0.05, 0xd8c8a8, cr, cone);
}

// GDO Railway Station + platform benches + signal post
blocks.push([[-76, -2816], [-58, -2816], [-58, -2776], [-76, -2776]]);
part(-67, 3, -2796, 18, 6, 40, 0xe2bb79, 0, cube, null, 'plaster');
part(-67, 6, -2796, 21, 0.5, 42, 0xa74931, 0, cube, null, 'stone');
label('गोवर्धन   GOVERDHAN', -76.2, 4, -2796, 14, -PI / 2, '#aa6500', '#ffffff', 'GDO · NORTH CENTRAL RAILWAY');
for (let i = -5; i <= 5; i++) {
  const x = -98 + i * 8, z = -2796 - i * 13.68;
  part(x, 2, z, 0.23, 4, 0.23, 0x545150, 0, cyl, null, 'metal');
  part(x, 4, z, 6, 0.25, 16, 0x3a7794, -0.529);
  if (i % 2 === 0) part(x + 1.2, 0.65, z - 0.7, 1.8, 0.45, 0.6, 0x8f5630, -0.529); // platform bench
}
// Railway signal mast at station end + Foot-Overbridge (FOB)
part(-56, 3.2, -2922, 0.26, 6.4, 0.26, 0x70757a, 0, cyl, null, 'metal');
part(-56, 5.6, -2922, 0.55, 1.25, 0.4, 0x1b1e22, -0.53, cube, null, 'metal');
part(-56, 5.85, -2922.15, 0.24, 0.24, 0.12, 0x24d65a, -0.53, leaf);
// GDO Foot-Overbridge spanning tracks
part(-92, 5.6, -2805, 22, 0.35, 3.2, 0x7a858d, -0.529, cube, null, 'metal');
for (const s of [-1, 1]) {
  part(-92 + s * 9.5 * cos(0.529), 2.8, -2805 + s * 9.5 * sin(0.529), 0.5, 5.6, 0.5, 0x565e64, -0.529, cube, null, 'metal');
}

label('गोवर्धन', -95, 2.15, -2797, 5.8, -.53, '#fec542', '#241903', 'GOVERDHAN  •  GDO');
for (let side of [-1,1]) part(-95+side*2.3,1.55,-2797+side*1.35,.14,3.1,.14,0x33363d);
for(let i=-5;i<=5;i++){
  const u=-98+i*8,v=-2796-i*13.68;
  part(u,3.8,v,6.3,.16,.2,0xb5cbd0,-.529);
  part(u,3.79,v,1.8,.16,1,0xffedc3,-.529);
  part(u,3.94,v,6.2,.18,15.98,0x70a6ba,-.529);
}
// Dedicated practice pad, beyond the playable town boundary.
part(1650,-.025,0,420,.065,420,0xffffff,0,cube,null,'road');
for(const radius of [25,53,100,166]){
  const ring=new T.Mesh(new T.RingGeometry(radius-.13,radius+.13,160),new T.MeshBasicMaterial({color:0xe6c67b,side:T.DoubleSide}));
  ring.rotation.x=-PI/2;ring.position.set(1650,.022,0);scene.add(ring);
  for(let i=0;i<24;i++){
    const a=PI*2*i/24,px=1650+radius*cos(a),pz=radius*sin(a);
    part(px,.07,pz,.52,.12,.52,0x393535);
    part(px,.4,pz,.4,.65,.4,0xff6219,0,cone);
    part(px,.42,pz,.245,.108,.245,0xfff4d5,0,cyl);
  }
}
for(const side of [-1,1]){
  for(let i=-207;i<=207;i+=6){
    const color=i%4===1?0xe65030:0xf1e7c9;
    part(1650+i,.58,side*210,6,1.2,1,color);
    part(1650+side*210,.58,i,1,1.2,6,color);
  }
}
for(let i=-10;i<=10;i++){
  part(1650+i*.76,.025,115,.76,.02,.78,i%2?0xf6f0df:0x262729);
  part(1650+i*.76,.025,115.78,.76,.02,.78,i%2?0x262729:0xf6f0df);
}
// Standalone proving ground, well outside the playable OSM sector.
part(-1600,-.025,-1188,18,.065,3700,0xffffff,0,cube,null,'road');
for(const side of [-1,1]){
  part(-1600+9.5*side,.52,-1188,.55,1.04,3700,0xa4a6a3);
  part(-1600+8*side,.025,-1188,.19,.018,3699,0xffe196);
  for(let i=0;i<3700;i+=10){
    part(-1600+side*3,.023,660-i,.15,.016,4,0xeae6d5);
    part(-1600+side*9.38,1.08,660-i,.4,.15,1,0xe78223);
  }
}
for(const Z of [-3038,663])part(-1600,1.2,Z,19,2.4,.65,0xc3552a);
const humps=[[-79,24,-1.57],[103,95,1.095]];
for(const [u,v,r] of humps)for(let j=-5;j<=5;j++)
 part(u+cos(r)*j,.048,v-sin(r)*j,.98,.095,1.15,j%2?0xf8cf4a:0x2a2928,r);
flush();
const crossing=setupCrossing(),reflectLake=reflectedLake();

// Train, Hero & Bike
const train = new T.Group(), bike = new T.Group();
scene.add(train, bike);
const railAngle = atan2(475.7, 813.36);
train.rotation.y = PI - railAngle;
for (let i = 0; i < 6; i++) {
  const k = -i * 20;
  const box = (x, y, z, w, h, d, c) => part(x, y, k + z, w, h, d, c, 0, cube, train);
  box(0, 2.35, 0, 3.1, 3.35, 19, i ? 0x165da0 : 0xbc4e28);
  box(0, 4.09, 0, 3.2, 0.24, 19, 0xd5d6c7);
  box(0, 2.7, 0, 3.14, 1.25, 19, 0xd2ebec);
  box(0, 0.62, 0, 2.4, 0.8, 16, 0x292e33);
  for (let j = -8; j <= 8; j += 2) box(0, 2.7, j, 3.18, 0.86, 1.42, 0x1d3545);
  box(0,1.79,0,3.16,.13,19,0xfdd899);
  box(0,3.76,0,3.16,.12,19,0xe6dcd2);
  for(const s of [-1,1]){
    box(0,1.98,s*8.26,3.2,2.62,1.24,i?0x244378:0x903519);
    box(0,2.66,s*8.26,3.22,.83,.72,0x263e4d);
    box(0,.51,s*6.6,2.88,.72,3.25,0x192433);
  }
  box(0, 2.8, 9.52, 2.7, 1, 0.1, 0x193448);
}

function body(x, y, z, w, h, d, c, g = cube, p = hero) { return part(x, y, z, w, h, d, c, 0, g, p); }
for (const s of [-1, 1]) body(0, 0.32, s * 0.76, 0.61, 0.18, 0.61, 0x252629, cyl, bike).rotation.z = PI / 2;
body(0, 0.62, 0, 0.54, 0.42, 1.63, 0xb93829, cube, bike);
body(0, 0.88, 0.2, 0.54, 0.15, 1.2, 0x312e2b, cube, bike);
body(0, 0.96, -0.77, 0.54, 0.57, 0.29, 0xe54b29, cube, bike);
body(0, 1, -0.94, 0.32, 0.23, 0.06, 0xffdd90, cube, bike);


let x, z, yaw, ride = false, velocity = 0, keys = {}, big = false, drag = false, clock = 0, muted = false, ac, motor, motorHarm, windGain, railSound, visited = new Set(), checkpoint = 0;

// Spawn 0: On MDR143W facing Shri Daan Ghati Mandir Torana Gate
const spots = [
  [-19, 41, 0.36, 'श्री दानघाटी मंदिर'],
  [60, -239, 0, 'मानसी गंगा'],
  [-100, -2782, -0.48, 'गोवर्धन स्टेशन']
];
let cameraZoom=1;
$('game').addEventListener('wheel',e=>{
  e.preventDefault();
  cameraZoom=max(.56,min(1.45,cameraZoom+e.deltaY*.00085));
},{passive:false});
let driving=false, orbit=0;
const city=createStreet(), cockpit=createCockpit();
const {root:hero,limbs}=city.walker(7);
hero.scale.setScalar(1);
const bag=new T.SphereGeometry(.5,14,10);
body(0,1.136,.163,.326,.441,.201,0x613f32,bag);
body(0,1.045,.235,.265,.181,.11,0xa76c43,bag);
function jump(i) {
  journey?.cancel(); driving=false;
  checkpoint=i; city.reset(); orbit=0; cameraZoom=1;
  if (i === 2) { clock = 0; last = -1; }

  [x, z, yaw] = i>=3 ? [-1600,600,0] : spots[i];
  velocity = 0;
  ride = false;
  keys = {};
  if(i===0){x=-15;z=34;yaw=2.03;driving=true}
  if(i>=3){x=i===5?1650:-1600;z=i===5?134:600;yaw=0;driving=true}
  if(driving){city.player.position.set(x,0,z);city.player.rotation.y=-yaw}
}
jump(0);

function audio() {
  if (ac) return;
  ac = new AudioContext();master=ac.createGain();master.gain.value=muted?0:prefs.volume;master.connect(ac.destination);
  function tone(f, type = 'triangle') {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type;
    o.frequency.value = f;
    g.gain.value = 0;
    o.connect(g).connect(master);
    o.start();
    return [o, g.gain];
  }
  motor = tone(55, 'triangle');
  motorHarm = tone(110, 'sawtooth');
  railSound = tone(85, 'triangle');
  // Subtle speed-dependent tyre/wind noise
  const nBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
  const nData = nBuf.getChannelData(0);
  for (let i = 0; i < nData.length; i++) nData[i] = Math.random() * 2 - 1;
  const nSrc = ac.createBufferSource(); nSrc.buffer = nBuf; nSrc.loop = true;
  const nFilter = ac.createBiquadFilter(); nFilter.type = 'bandpass'; nFilter.frequency.value = 320;
  windGain = ac.createGain(); windGain.gain.value = 0;
  nSrc.connect(nFilter).connect(windGain).connect(master); nSrc.start();
}

$('paint').onclick = () => { if (driving) city.cyclePaint(); $('paint').blur(); };
$('vehBtn').onclick = () => { if (driving) city.cycleVehicle(); $('vehBtn').blur(); };
let freeCam = { active: false, x: 0, y: 4, z: 0, yaw: 0, pitch: 0 };
const togglePhotoMode = () => {
  prefs.hidden = !prefs.hidden;
  $('hidden').checked = prefs.hidden;
  freeCam.active = prefs.hidden;
  if (freeCam.active) {
    freeCam.x = cam.position.x; freeCam.y = cam.position.y; freeCam.z = cam.position.z;
    freeCam.yaw = yaw; freeCam.pitch = -0.12;
  }
  applyPrefs();
};
let photoFilterIdx = 0, photoFovOverride = null, sunAngleOverride = null;
const photoFilters = ['', 'warm', 'vintage'], photoLabels = ['Normal', 'Warm Braj', 'Vintage'];
$('photoFilter').onclick = () => {
  document.body.classList.remove('warm', 'vintage');
  photoFilterIdx = (photoFilterIdx + 1) % 3;
  if (photoFilters[photoFilterIdx]) document.body.classList.add(photoFilters[photoFilterIdx]);
  $('photoFilter').textContent = 'Filter: ' + photoLabels[photoFilterIdx];
  $('photoFilter').blur();
};
$('photoVig').onclick = () => {
  const on = document.body.classList.toggle('vig');
  $('photoVig').textContent = 'Vignette: ' + (on ? 'On' : 'Off');
  $('photoVig').blur();
};
$('photoFov').oninput = e => { photoFovOverride = Number(e.target.value); };
$('photoSun').oninput = e => { sunAngleOverride = Number(e.target.value) * PI / 180; };
$('photoSnap').onclick = () => {
  renderer.render(scene, cam);
  const a = document.createElement('a');
  a.download = 'govardhan-photo.png';
  a.href = renderer.domElement.toDataURL('image/png');
  a.click();
  $('photoSnap').blur();
};

onkeydown = e => {
  audio();
  const code=mapped(e.code);keys[code] = true;
  if (e.repeat) return;
  if (e.code === 'F1') { e.preventDefault(); $('helpDlg').open ? $('helpDlg').close() : $('helpDlg').showModal(); return; }
  if (e.code === 'F3') { e.preventDefault(); prefs.perf = !prefs.perf; $('perfMode').checked = prefs.perf; applyPrefs(); saveGame(); return; }
  if (code === 'Space') { e.preventDefault(); city.impact.cancel(); }
  if (code === 'KeyC') cockpit.toggle();
  if (code === 'KeyK') cockpit.repair();
  if (code === 'KeyU' && driving) city.cyclePaint();
  if (code === 'KeyG' && driving) city.cycleVehicle();
  if (code === 'KeyQ' && driving) city.setSignal(-1);
  if (code === 'KeyZ' && driving) city.setSignal(1);
  if (code === 'KeyT' && driving) city.setSignal(2);
  if (code === 'KeyL' && driving) city.toggleBeam();
  if (e.code === 'Backspace') { e.preventDefault(); city.recoverRoad(); }
  if (code === 'KeyP') togglePhotoMode();
  if (code === 'KeyF' && checkpoint<3) city.mount();
  if (code === 'KeyX' && driving) city.impact.cancel();
  if (code === 'KeyB' && driving) city.impact.cycle();
  if (code === 'KeyJ') city.start();
  if (code === 'KeyH') city.horn();
  if (code === 'KeyE' && !driving) { ride = !ride; velocity = 0; }
  if (code === 'KeyR') jump(checkpoint);
  if (code === 'KeyM') { big = !big; $('radar').classList.toggle('big', big); }
  if (code === 'KeyV'){muted=!muted;$('mute').checked=muted;applyPrefs();saveGame()}
  if (['1', '2', '3', '4', '5', '6'].includes(e.key)) jump(+e.key - 1);
};
onkeyup = e => keys[mapped(e.code)] = false;
onblur = () => { city.impact.cancel(); keys = {}; drag = false; ac?.suspend(); };
onfocus = () => ac?.resume();
$('game').onpointerdown = () => { audio(); drag = true; };
onpointerup = () => drag = false;
onpointermove = e => { if(!drag)return; if(freeCam.active){freeCam.yaw+=e.movementX*.005;freeCam.pitch=max(-1.2,min(1.2,freeCam.pitch-e.movementY*.005));return} if(driving)orbit+=e.movementX*.006;else yaw+=e.movementX*.006; };
document.querySelectorAll('#touchPad button').forEach(b => {
  const k = b.dataset.k;
  b.addEventListener('pointerdown', e => { e.preventDefault(); audio(); keys[k] = true; });
  b.addEventListener('pointerup', () => keys[k] = false);
  b.addEventListener('pointercancel', () => keys[k] = false);
  b.addEventListener('pointerleave', () => keys[k] = false);
});

function blocked(X, Z) {
  return abs(X) > 950 || Z < -3280 || Z > 760 ||
    town.water.some(p => inside(X, Z, p)) ||
    solidAt(X,1.1,Z,.28) || blocks.some(p => inside(X,Z,p));
}

const ctx = $('map').getContext('2d');
function radar() {
  const n = big ? min(innerHeight - 100, innerWidth - 40) : 185;
  const m = big ? n / 4400 : 0.64;
  $('map').width = $('map').height = n;
  ctx.translate(n / 2, n / 2);
  ctx.scale(m, m);
  ctx.translate(big ? 0 : -x, big ? 1280 : -z);
  function draw(p, c, w) {
    ctx.beginPath();
    for (const [a, b] of p) ctx.lineTo(a, b);
    ctx.fillStyle = ctx.strokeStyle = c;
    if (w) { ctx.lineWidth = w; ctx.stroke(); } else ctx.fill();
  }
  for (const p of town.water) draw(p, '#3288a0');
  for (const [p, w] of town.roads) draw(p, '#9dafa6', max(w, 1 / m));
  for (const p of town.rail) draw(p, '#f5a76e', 2 / m);
  for (const [i, [u, v]] of journey.places.entries()) {
    ctx.fillStyle = '#ffd777';
    ctx.font = 'bold ' + 16 / m + 'px Arial';
    ctx.fillText(i + 1, u, v);if(big){ctx.font='bold '+11/m+'px Segoe UI';ctx.fillText(journey.places[i][prefs.hi?3:2],u+12/m,v+5/m)}
  }
  if(checkpoint===5){
    ctx.strokeStyle='#d9ba72';ctx.lineWidth=1.5/m;
    for(const radius of [25,53,100,166]){
      ctx.beginPath();ctx.arc(1650,0,radius,0,PI*2);ctx.stroke();
    }
    ctx.strokeRect(1440,-210,420,420);
  }else if(checkpoint>=3)draw([[-1600,660],[-1600,-3038]],'#c6cbca',18);
  city.overlay(ctx,m);journey.overlay(ctx,m);
  ctx.translate(x, z);
  ctx.rotate(yaw);
  ctx.scale(1 / m, 1 / m);
  draw([[0, -11], [7, 8], [0, 5], [-7, 8]], '#fff');
}

let suspY = 0, suspVel = 0;
let prev = performance.now(), last = -1;
const frameTimes = [];
initSettings();
function frame(now) {
  const rawDt = now - prev;
  const dt = min(0.053, rawDt / 1000);
  prev = now;
  if (prefs.perf) {
    frameTimes.push(rawDt);
    if (frameTimes.length > 120) frameTimes.shift();
  }
  if($('panel').open){requestAnimationFrame(frame);return}
  if(now-lastSave>8000){saveGame();lastSave=now}
  clock += dt;
  const t = (clock + 51) % 96;
  const dist = t < 56 ? -970 * (1 - t / 56) ** 2 : t < 64 ? 0 : 560 * ((t - 64) / 32) ** 2;
  crossing.update(dist,dt);
  const key = (a, b) => Number(!!(keys[a] || keys[b]));
  city.update(dt);
  if(!freeCam.active){
  if(driving){
    city.drive(dt,key('KeyD','ArrowRight')-key('KeyA','ArrowLeft'),key('KeyW','ArrowUp')-key('KeyS','ArrowDown'));
  }else{
    yaw += (key('KeyD', 'ArrowRight') - key('KeyA', 'ArrowLeft')) * dt * (ride ? min(1.92,5/(1+abs(velocity)*.35)) : 2.35);
  const move = key('KeyW', 'ArrowUp') - key('KeyS', 'ArrowDown');
  velocity += ((ride ? (move < 0 ? 6 : 19) : keys.ShiftLeft ? 8 : 4) * move - velocity) * min(1, dt * (ride ? 3 : 14));
  if(ride&&keys.Space)velocity=Math.sign(velocity)*max(0,abs(velocity)-dt*22);
  if((ride&&noMotor(x+sin(yaw)*velocity*dt,z-cos(yaw)*velocity*dt))||crossing.stop(x+sin(yaw)*velocity*dt,z-cos(yaw)*velocity*dt))velocity=0;
  const dx = sin(yaw) * velocity * dt, dz = -cos(yaw) * velocity * dt;
  if ((dx||dz)&&!blocked(x + dx, z)) x += dx;
  if ((dx||dz)&&!blocked(x, z + dz)) z += dz;

  }
  }
  let height = town.platforms.some(p => inside(x, z, p)) ? 0.29 : 0;
  if (town.danGhati && inside(x, z, town.danGhati)) height = 0.46;
  if (x > 39 && x < 81 && z < -237 && z > -260) height = min((z + 260) * 0.08, max(0, (-237 - z) * 0.16));

  let rise=0;
  for(const [u,v,r] of humps){
    const a=(x-u)*cos(r)-(z-v)*sin(r),b=(x-u)*sin(r)+(z-v)*cos(r);
    if(abs(a)<5.5&&abs(b)<1.8)rise=.055*(1+cos(b*PI/1.8));
  }
  height+=relief(x,z)+rise;
  if(driving&&!city.impact.damage.flipped){
    const targetY = relief(x, z) + rise;
    suspVel += ((targetY - suspY) * 110 - suspVel * 14) * dt;
    suspY += suspVel * dt;
    city.player.position.y = city.hatchMesh.position.y = city.erickMesh.position.y = suspY;
    city.player.userData.shell.rotation.x += rise * 0.48 * sin(clock * 14);
  }
  hero.position.set(x, height + (ride ? 0.19 : 0), z);
  bike.position.set(x, height, z);

  hero.rotation.y = bike.rotation.y = -yaw;
  bike.visible = ride;
  bike.rotation.z=ride?(key('KeyA','ArrowLeft')-key('KeyD','ArrowRight'))*min(.32,abs(velocity)*.03):0;
  bike.rotation.x=ride?rise*.7+(keys.Space&&velocity>1?-.08:0):0;
  city.gait(limbs,clock*10,min(1,abs(velocity)*.22));
  if(ride)limbs.forEach((o,i)=>{
    o.rotation.x=i%2?1.13:1.08;
    if(i%2===0)o.children[0].rotation.x=-1.47;
  });

  // Follow player with directional shadow frustum for crisp local shadows
  sun.target.position.set(x, 0, z);
  if (prefs.hidden && sunAngleOverride !== null) {
    sun.position.set(x - cos(sunAngleOverride) * 85, sin(sunAngleOverride) * 85, z + 45);
  } else {
    sun.position.set(x - 45, prefs.evening?23:78, z + 52);
  }


  train.position.set(-103 + sin(railAngle) * dist, 0, -2818 - cos(railAngle) * dist);

  const trainSpeed=t<56?34.642857*(1-t/56):t<64?0:35*(t-64)/32;
  city.impact.trainContact(trainSpeed);
  if (ac) {
    master.gain.setTargetAtTime(muted?0:prefs.volume,ac.currentTime,.02);
    const isErick = driving && city.vehicleType === 2;
    motor[0].frequency.value = isErick ? 160 + abs(velocity) * 14 : (driving?40:52) + abs(velocity) * (driving?2.6:4);
    motor[1].setTargetAtTime(((driving && city.impact.health) || ride) && !muted ? (isErick ? 0.018 : 0.042) : 0, ac.currentTime, 0.05);
    motorHarm[0].frequency.value = motor[0].frequency.value * (isErick ? 1.5 : 2);
    motorHarm[1].setTargetAtTime(((driving && city.impact.health) || ride) && !muted ? (isErick ? 0.008 : 0.011) : 0, ac.currentTime, 0.05);
    if (windGain) windGain.gain.setTargetAtTime(((driving || ride) && !muted) ? min(0.035, abs(velocity) * 0.0009) : 0, ac.currentTime, 0.06);
    let near = Infinity;
    for (let i = 0; i < 6; i++) near = min(near, hypot(x - train.position.x + sin(railAngle) * 20 * i, z - train.position.z - cos(railAngle) * 20 * i));
    const clack = 0.75 + 0.25 * max(0, sin(clock * 14));
    railSound[1].setTargetAtTime(muted || dist === 0 || near >= 100 ? 0 : max(0, 1 - near / 100) * 0.06 * clack, ac.currentTime, 0.04);
    railSound[0].frequency.value = 68 + sin(clock * 29) * 10;
  }

  if(!driving) orbit=0;
  if(!drag && abs(velocity)>1) orbit*=Math.exp(-dt*5);
  city.handling.display(dt);
  const slide=driving?city.handling.slip:0;
  const speedFov=prefs.hidden&&photoFovOverride?photoFovOverride:cockpit.active?74:62+(driving?min(10,abs(velocity)*.14):0);
  if(abs(cam.fov-speedFov)>.025){cam.fov+=(speedFov-cam.fov)*(1-Math.exp(-dt*4));cam.updateProjectionMatrix()}
  const viewYaw=yaw+orbit-slide*.78;
  const desired = cameraZoom*(driving ? 8.6+abs(slide)*1.7 : ride ? 6.4 : 5.7);
  let range = desired;
  for (let d=.1; d<=desired+.15; d+=.15) {
    const X=x-sin(viewYaw)*d, Z=z+cos(viewYaw)*d;
    const Y=height+1.65+(driving?2.65:ride?1.6:1.1)*cameraZoom*d/desired;
    if(solidAt(X,Y,Z,.38) || blocks.some(p=>inside(X,Z,p))){
      range=max(0,d-.22);
      break;
    }
  }
  hero.visible=!driving && range>1.05;
  const carVis = !driving || range > 2.5;
  city.player.visible = carVis && city.vehicleType === 0;
  city.hatchMesh.visible = carVis && city.vehicleType === 1;
  city.erickMesh.visible = carVis && city.vehicleType === 2;

  bike.visible=ride && range>1.05;
  if (freeCam.active) {
    const fSpd = (keys.ShiftLeft ? 28 : 12) * dt;
    const fFwd = key('KeyW', 'ArrowUp') - key('KeyS', 'ArrowDown');
    const fStr = key('KeyD', 'ArrowRight') - key('KeyA', 'ArrowLeft');
    const fUp = (keys.KeyE ? 1 : 0) - (keys.KeyQ ? 1 : 0);
    freeCam.x += (sin(freeCam.yaw) * fFwd + cos(freeCam.yaw) * fStr) * fSpd;
    freeCam.z += (-cos(freeCam.yaw) * fFwd + sin(freeCam.yaw) * fStr) * fSpd;
    freeCam.y = max(0.5, freeCam.y + fUp * fSpd);
    cam.position.set(freeCam.x, freeCam.y, freeCam.z);
    cam.lookAt(freeCam.x + sin(freeCam.yaw) * cos(freeCam.pitch), freeCam.y + sin(freeCam.pitch), freeCam.z - cos(freeCam.yaw) * cos(freeCam.pitch));
  } else {
    cam.position.set(x-sin(viewYaw)*range,height+1.65+(driving?2.65:ride?1.6:1.1)*cameraZoom*range/desired,z+cos(viewYaw)*range);
    const aim=driving?max(.35,5*cameraZoom-2.7*min(1,abs(orbit))):5;
    cam.lookAt(x+sin(viewYaw)*aim,height+(driving?1.05:checkpoint===0 && hypot(x+19,z-41)<17?2.45:1.43),z-cos(viewYaw)*aim);
  }
  cockpit.position(height);
  city.impact.tick(dt);
  skyDome.position.copy(cam.position);
  waterTime.value=clock;

  if (clock - last > 0.125 || last>clock) {
    last = clock;
    if (prefs.perf && frameTimes.length) {
      const sorted = [...frameTimes].sort((a, b) => a - b);
      const p95 = sorted[min(sorted.length - 1, floor(sorted.length * 0.95))];
      const avg = frameTimes.reduce((s, v) => s + v, 0) / frameTimes.length;
      $('perf').textContent = `${Math.round(1000 / Math.max(1, avg))} FPS · p95 ${p95.toFixed(1)} ms · ${renderer.info.render.calls} draws`;
    }
    radar();
    const ds = spots.map(([a, b]) => hypot(x - a, z - b));
    const idx = ds.indexOf(min(...ds));
    if (ds[idx] < 24) visited.add(idx);
    $('place').textContent = checkpoint===5?'Drift arena':checkpoint===4?'Crash test':checkpoint===3?'Speed test':ds[idx] < 100 ? spots[idx][3] : 'गोवर्धन';
    $('hud').textContent = (driving ? 'Car' : ride ? 'Bike' : 'Walk') + '   •   ' + visited.size + '/3 places   •   ' + (muted ? 'Muted' : 'Sound on');
    $('tip').textContent = checkpoint===5 ? 'W  Accelerate   ·   A / D  Turn   ·   X  Handbrake   ·   R  Reset' : checkpoint===4 ? 'CRASH TEST  ·  Click BOOST  ·  R to retry' : checkpoint===3 ? 'TEST TRACK   ·   Select speed + BOOST   ·   1 Town' : idx === 2 && ds[idx] < 100
      ? 'GDO  ·  ' + (t < 56 ? 'Train arriving' : t < 64 ? 'At platform' : 'Train departing')
      : visited.size === 3
        ? '✓ तीनों जगहें देख लीं • Free roam'
        : 'Explore  /  ' + spots.map((p, i) => visited.has(i) ? '' : p[3] + ' ' + Math.round(ds[i]) + ' m').filter(Boolean).join('   ·   ');
  }
  journey.tick();translateHud();reflectLake(prefs.quality);
  renderer.render(scene, cam);
  cockpit.draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
