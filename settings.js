const prefs={hi:false,quality:0,timeOfDay:1,evening:false,volume:.7,zoom:100,hidden:false,perf:false,bindings:{}};
let master,journey,lastSave=0;
const actions=['KeyW','KeyS','KeyA','KeyD','Space','KeyX','KeyF','KeyE','KeyH','KeyJ','KeyM','KeyR','KeyB','KeyC','KeyK','KeyV','KeyP','ShiftLeft'];
const names=['Accelerate','Reverse','Left','Right','Brake','Drift','Car','Bike','Horn','Delivery','Map','Reset','Target speed','Camera','Repair','Mute','Hide HUD','Boost'];
const hindi=['तेज़','पीछे','बाएँ','दाएँ','ब्रेक','ड्रिफ्ट','कार','बाइक','हॉर्न','डिलीवरी','नक्शा','रीसेट','गति सीमा','कैमरा','मरम्मत','आवाज़ बंद','स्क्रीन छुपाएँ','बूस्ट'];
const L=(en,hi)=>prefs.hi?hi:en;
const keyLabel=a=>(prefs.bindings[a]||a).replace('Key','').replace('Left','');
const mapped=k=>actions.find(a=>(prefs.bindings[a]||a)===k)||(actions.includes(k)?'':k);
const saveKey='govardhan.drive.v1';
function checksum(s){let h=0;for(const c of s)h=Math.imul(31,h)+c.charCodeAt(0)|0;return h}
function readSlot(key){
 try{
  const {data,hash}=JSON.parse(localStorage.getItem(key));
  if(hash!==checksum(data))return null;
  const s=JSON.parse(data);
  if(![s.x,s.z,s.yaw,s.cash,s.checkpoint].every(Number.isFinite)||!Number.isInteger(s.checkpoint)||s.checkpoint<0||s.checkpoint>5||!s.prefs)return null;
  return s;
 }catch{return null}
}
function saveGame(){
 try{
  const data=JSON.stringify({x,z,yaw,checkpoint,ride,driving,cash:city.cash,visited:[...visited],prefs,muted});
  if(readSlot(saveKey))localStorage.setItem(saveKey+'.backup',localStorage.getItem(saveKey));
  localStorage.setItem(saveKey,JSON.stringify({data,hash:checksum(data)}));
  return true;
 }catch{$('saveStatus').textContent=L('Storage unavailable','सेव नहीं हो पाया');return false}
}
function resume(){
 const s=readSlot(saveKey)||readSlot(saveKey+'.backup');if(!s)return;
 Object.assign(prefs,s.prefs);muted=s.muted;visited=new Set(s.visited);jump(s.checkpoint);
 x=s.x;z=s.z;yaw=s.yaw;ride=s.ride;driving=s.driving;city.cash=s.cash;
 if(driving){city.player.position.set(x,0,z);city.player.rotation.y=-yaw}
}
function applyPrefs(){
 const tod=prefs.timeOfDay??(prefs.evening?2:1);
 prefs.evening=tod===2;
 const sunCols=[0xffd6a0,0xffeedb,0xff995d],sunInts=[1.85,2.25,1.32],hemiInts=[1.35,1.65,.83],fogCols=[0xf2dcc0,0xead6b9,0xe49777];
 const skyPal=[[0x6aa6db,0xb8dcf0,0xf8e2c2],[0x4b8fd4,0x9fd0ea,0xf4dfc2],[0x272544,0x935377,0xffb065]][tod];
 sun.color.setHex(sunCols[tod]);sun.intensity=sunInts[tod];hemi.intensity=hemiInts[tod];
 scene.fog.color.setHex(fogCols[tod]);
 scene.fog.density=[.005,.0037,.0032][prefs.quality];
 ['topColor','midColor','botColor'].forEach((k,i)=>skyMat.uniforms[k].value.setHex(skyPal[i]));
 if(typeof lampGlowMat!=='undefined')lampGlowMat.emissiveIntensity=prefs.evening?1.8:0;
 renderer.shadowMap.enabled=prefs.quality>0;resize();
 document.documentElement.lang=L('en','hi');
 document.body.classList.toggle('photo',prefs.hidden);
 document.body.style.setProperty('--scale',prefs.zoom/100);
 document.querySelectorAll('[data-hi]').forEach(el=>el.textContent=L(el.dataset.en,el.dataset.hi));
 const buttons=document.querySelectorAll('aside button');
 buttons.forEach((b,i)=>b.textContent=(i+1)+' '+L(['Daan Ghati','Ghat','GDO','Track','Crash','Drift'][i],['दानघाटी','घाट','स्टेशन','ट्रैक','टक्कर','ड्रिफ्ट'][i]));
 $('find').placeholder=L('Search places · Hindi / English','जगह खोजें · हिंदी / अंग्रेज़ी');
 $('keysList').replaceChildren();
 actions.forEach((a,i)=>{
  const b=document.createElement('button');b.textContent=L(names[i],hindi[i])+' · '+keyLabel(a);
  b.onclick=()=>{binding=a;b.textContent=L('Press a key…','कुंजी दबाएँ…');b.focus()};$('keysList').append(b);
 });
 document.querySelector('footer').textContent=actions.filter((_,i)=>[0,1,2,3,4,5,6,7,9,10,11,17].includes(i)).map(a=>keyLabel(a)+' '+L(names,hindi)[actions.indexOf(a)]).join('   ·   ');
 journey.list();if(master)master.gain.value=muted?0:prefs.volume;
}
let binding=null;
function closePanel(){
 $('panel').close();if(master)master.gain.value=muted?0:prefs.volume;binding=null;prev=performance.now();keys={};saveGame();$('game').focus();
}
function panelOpen(){
 if($('panel').open)return closePanel();
 keys={};if(master)master.gain.value=0;city.impact.cancel();drag=false;$('panel').showModal();journey.list();
}
function initSettings(){
 journey=makeJourney();resume();
 for(const id of ['hi','timeOfDay','quality','zoom','volume','hidden','mute','perfMode']){
  const el=$(id),v=id==='mute'?muted:id==='perfMode'?prefs.perf:prefs[id];
  if(typeof v==='boolean')el.checked=v;else el.value=v;
  el.oninput=()=>{
   if(id==='mute')muted=el.checked;else if(id==='perfMode')prefs.perf=el.checked;else prefs[id]=el.type==='checkbox'?el.checked:Number(el.value);
   if(id==='timeOfDay')prefs.evening=prefs.timeOfDay===2;
   applyPrefs();saveGame();
  };
 }
 $('menu').onclick=panelOpen;$('close').onclick=closePanel;$('find').oninput=journey.list;
 $('panel').oncancel=e=>{e.preventDefault();closePanel()};
 $('cancelTrip').onclick=()=>{journey.cancel();if(city.inJob)city.start();closePanel()};
 $('retry').onclick=()=>{if(journey.activity>=0)journey.start(journey.activity);else{if(city.inJob)city.start();city.start();closePanel()}};
 $('saveNow').onclick=()=>{if(saveGame())$('saveStatus').textContent=L('Saved','सेव हुआ')};
 $('resetSave').onclick=()=>{try{localStorage.removeItem(saveKey);localStorage.removeItem(saveKey+'.backup');visited.clear();city.cash=0;jump(0);$('saveStatus').textContent=L('Save cleared','सेव हटाया गया')}catch{}};
 $('exportSave').onclick=()=>{
  saveGame();
  const raw=localStorage.getItem(saveKey);if(!raw)return;
  const blob=new Blob([raw],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='govardhan-save.json';a.click();
 };
 $('importSave').onclick=()=>$('importFile').click();
 $('importFile').onchange=async e=>{
  const file=e.target.files?.[0];if(!file)return;
  try{
   const txt=await file.text(),parsed=JSON.parse(txt);
   if(!parsed?.data||typeof parsed.hash!=='number')throw 0;
   localStorage.setItem(saveKey,txt);resume();applyPrefs();$('saveStatus').textContent=L('Imported','इम्पोर्ट हुआ');
  }catch{$('saveStatus').textContent=L('Invalid save file','अमान्य फ़ाइल')}
 };
 $('helpClose').onclick=()=>$('helpDlg').close();
 $('defaults').onclick=()=>{prefs.bindings={};applyPrefs();saveGame()};
 document.querySelectorAll('[data-trip]').forEach(b=>b.onclick=()=>journey.start(+b.dataset.trip));
 addEventListener('pagehide',saveGame);
 addEventListener('keydown',e=>{
  if($('panel').open){
   if(binding&&e.code!=='Escape'){
    e.preventDefault();
    if(actions.includes(e.code)){
     const old=mapped(e.code),prior=prefs.bindings[binding]||binding;
     prefs.bindings[old]=prior;prefs.bindings[binding]=e.code;binding=null;applyPrefs();saveGame();
    }else $('saveStatus').textContent=L('Choose a listed key','सूची की कुंजी चुनें');
   }
   e.stopImmediatePropagation();
  }else if(e.code==='Escape'){e.preventDefault();panelOpen();e.stopImmediatePropagation()}
 },true);
 applyPrefs();
}
const HUD_HI={
 'BOOST ON':'बूस्ट चालू','BOOST OFF':'बूस्ट बंद','STOP BOOST':'बूस्ट रोकें','BOOSTING':'बूस्ट चालू','BOOST':'बूस्ट',
 'WRECKED':'क्षतिग्रस्त','CAR':'कार','ON FOOT':'पैदल','Bazaar delivery':'बाज़ार डिलीवरी','Repeat delivery':'दोबारा डिलीवरी',
 'Delivery complete':'डिलीवरी पूरी','Delivery cancelled':'डिलीवरी रद्द','DELIVERY':'डिलीवरी','Cancel':'रद्द','Stop':'रुकें',
 'REPAIRED':'मरम्मत पूरी','DRIFT':'ड्रिफ्ट','HANDBRAKE':'हैंडब्रेक','BEST':'सर्वश्रेष्ठ','SKID':'फिसलन','IMPACT':'टक्कर',
 'You':'आप','Other':'दूसरा','km/h':'किमी/घं','to reset':'रीसेट','to brake':'ब्रेक'
};
const HUD_RX=new RegExp(Object.keys(HUD_HI).sort((a,b)=>b.length-a.length).join('|'),'g');
function translateHud(){
 const camButton=$('camera');
 camButton.textContent=keyLabel('KeyC')+' · '+(cockpit.active?L('Chase','बाहर'):L('Cockpit','अंदर'));
 $('repair').textContent=keyLabel('KeyK')+' · '+L('Repair','मरम्मत');
 $('paint').textContent='U · '+L('Paint','रंग');
 $('vehBtn').textContent='G · '+L('Vehicle','वाहन');
 $('photoSnap').textContent=L('Save PNG','फ़ोटो सेव');
 $('perf').hidden=!prefs.perf;
 const labels=journey.places;
 if(checkpoint<3){
  const i=spots.findIndex(([a,b])=>hypot(x-a,z-b)<100);
  $('place').textContent=i<0?L('Govardhan','गोवर्धन'):labels[i][prefs.hi?3:2];
 }else $('place').textContent=L(['Speed test','Crash test','Drift arena'],['गति परीक्षण','टक्कर परीक्षण','ड्रिफ्ट मैदान'])[checkpoint-3];
 $('hud').textContent=(driving?L('Car','कार'):ride?L('Bike','बाइक'):L('Walk','पैदल'))+' · '+visited.size+'/3 · '+(muted?L('Muted','आवाज़ बंद'):L('Sound on','आवाज़ चालू'));
 if(checkpoint<3)$('tip').textContent=checkpoint===2?L('GDO · Platform','गोवर्धन · प्लेटफ़ॉर्म'):L('Esc · Places, activities & settings · F1 Help','Esc · स्थान, गतिविधियाँ और सेटिंग · F1 मदद');
 else $('tip').textContent=L('Choose speed · BOOST · Brake ','गति चुनें · बूस्ट · ब्रेक ')+keyLabel('Space');
 $('boostHint').textContent=city.impact.health?keyLabel('ShiftLeft')+' + '+keyLabel('KeyW')+' · '+L('Boost','बूस्ट'):keyLabel('KeyK')+' · '+L('Repair','मरम्मत');
 if(!prefs.hi)return;
 for(const id of ['job','condition','speed','boost','drift']){
  const el=$(id),str=el.textContent.replace(HUD_RX,m=>HUD_HI[m]);
  if(str!==el.textContent)el.textContent=str;
 }
}
