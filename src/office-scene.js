import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Authored architectural model. Textures are generated locally; no remote assets.
export function buildOffice() {
  const model=new T.Group(), groups={}, materials=[], textures=[];
  for(const key of ['it','digital','ac','electrical','fitout']) {groups[key]=new T.Group(); model.add(groups[key]);}
  let seed=4317; const random=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646;};
  function texture(kind) {
    const c=document.createElement('canvas');c.width=c.height=512;const ctx=c.getContext('2d');
    ctx.fillStyle=kind==='wood'?'#b19470':kind==='fabric'?'#999b8c':'#cbc6bb';ctx.fillRect(0,0,512,512);
    if(kind==='wood') {
      for(let i=0;i<1200;i++){const y=random()*512;ctx.strokeStyle=`rgba(${random()>.5?'66,44,23':'231,213,177'},${.02+random()*.09})`;ctx.lineWidth=.3+random()*1.1;ctx.beginPath();ctx.moveTo(0,y);ctx.bezierCurveTo(160,y+random()*12-6,350,y+random()*12-6,512,y);ctx.stroke();}
    } else {
      for(let i=0;i<24000;i++){const v=Math.floor(70+random()*160);ctx.fillStyle=`rgba(${v},${v},${v},.1)`;ctx.fillRect(random()*512,random()*512,kind==='fabric'?1:2,1);}
    }
    const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4;textures.push(tex);return tex;
  }
  const woodMap=texture('wood'), fabricMap=texture('fabric'), stoneMap=texture('stone');
  function mat(color,roughness=.5,metalness=0,map=null){const m=new T.MeshStandardMaterial({color,roughness,metalness,map});materials.push(m);return m;}
  const stone=mat(0xd9d7cf,.75,0,stoneMap), plaster=mat(0xc5c2b9,.85,0,stoneMap);
  const wood=mat(0xc7ad85,.55,0,woodMap), woodDark=mat(0x7e6345,.52,0,woodMap);
  const graphite=mat(0x242927,.45,.25), black=mat(0x111716,.6), aluminium=mat(0x9da9aa,.27,.82);
  const brass=mat(0x918373,.32,.75), copper=mat(0xb17b4d,.31,.72), white=mat(0xd9dedb,.5,.1);
  const fabric=mat(0x83927f,.96,0,fabricMap), velvet=mat(0x654347,.94,0,fabricMap), leaf=mat(0x344f32,.75);
  const carpet=mat(0x85857a,1,0,fabricMap), soil=mat(0x302c23,1);
  const glass=new T.MeshPhysicalMaterial({color:0xc5dfd8,roughness:.08,metalness:0,transparent:true,opacity:.15,transmission:.35,thickness:.025,ior:1.45,depthWrite:false,side:T.DoubleSide});materials.push(glass);
  const glow=mat(0xffedd0,.3);glow.emissive.setHex(0xffdfaa);glow.emissiveIntensity=1.1;
  const led=mat(0xa5cc91,.3);led.emissive.setHex(0x6ca759);led.emissiveIntensity=.8;
  const mesh=(geometry,material,x,y,z,parent)=>{const o=new T.Mesh(geometry,material);o.position.set(x,y,z);o.castShadow=!material.transparent;o.receiveShadow=true;parent.add(o);return o;};
  function box(w,h,d,x,y,z,m,g=groups.fitout){return mesh(new RoundedBoxGeometry(w,h,d,1,Math.min(w,h,d,.2)*.18),m,x,y,z,g);}
  function cyl(r,h,x,y,z,m,g=groups.fitout,top=r){return mesh(new T.CylinderGeometry(top,r,h,20),m,x,y,z,g);}
  function rod(a,b,r,m,g=groups.fitout){const from=new T.Vector3(...a),to=new T.Vector3(...b),o=cyl(r,from.distanceTo(to),0,0,0,m,g);o.position.copy(from).add(to).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),to.sub(from).normalize());return o;}
  function tube(points,r,m,g){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),20,r,8,false),m,0,0,0,g);}
  function ring(r,thickness,x,y,z,m,g){return mesh(new T.TorusGeometry(r,thickness,6,28),m,x,y,z,g);}
  // Stone architectural plinth and staggered oak flooring, with a service riser at rear.
  box(6.55,.22,4.8,0,-.11,0,stone,model);
  box(6.35,.035,4.59,0,.02,0,woodDark);
  const floors=[wood,mat(0xbda17c,.6,0,woodMap),mat(0xd0b58e,.6,0,woodMap)];
  for(let row=0;row<12;row++)for(let col=0;col<4;col++){const o=box(1.55,.025,.367,-2.34+col*1.56,.05,-2.03+row*.37,floors[(row+col)%3]);o.rotation.y=(row+col)%2?Math.PI:0;}
  box(6.25,2.75,.10,0,1.44,-2.25,plaster);
  box(.10,2.75,1.1,-3.1,1.44,-1.75,plaster);
  // Dark framed meeting-room glazing, clear front opening and visible glass door handle.
  const glazing=[];
  glazing.push(box(.025,2.55,2.8,.25,1.36,-.7,glass));
  glazing.push(box(.025,2.55,2.8,3.08,1.36,-.7,glass));
  for(const x of [.25,3.08])for(const z of [-2.11,-.7,.70])box(.036,2.65,.036,x,1.40,z,graphite);
  for(const x of [.25,3.08])box(.04,.045,2.86,x,2.72,-.7,graphite);
  box(2.85,.045,.04,1.66,2.72,.70,graphite);
  glazing.push(box(1.3,2.55,.025,.95,1.36,.70,glass));
  rod([1.48,1.05,.73],[1.48,1.38,.73],.016,aluminium);
  box(2.5,.012,2.1,1.65,.079,-.7,carpet);
  // Timber acoustic wall and wall-mounted conference display.
  for(let i=0;i<25;i++)box(.065,2.55,.06,.42+i*.103,1.37,-2.16,woodDark);
  box(1.30,.77,.075,1.64,1.72,-2.08,graphite);
  function display(kind){const c=document.createElement('canvas');c.width=512;c.height=320;const ctx=c.getContext('2d');ctx.fillStyle='#e7e7dd';ctx.fillRect(0,0,512,320);ctx.fillStyle='#24382f';ctx.fillRect(0,0,512,38);ctx.font='bold 17px sans-serif';ctx.fillStyle='#edf3e7';ctx.fillText(kind==='conference'?'Connected workspace':'AUXONIUM',22,25);
    if(kind==='conference'){for(let i=0;i<4;i++){ctx.fillStyle=['#8d9a85','#ad9d89','#71877e','#9eaaa0'][i];ctx.fillRect(16+i%2*246,55+Math.floor(i/2)*130,234,116);ctx.fillStyle='#dce3d2';ctx.beginPath();ctx.arc(132+i%2*246,90+Math.floor(i/2)*130,20,0,Math.PI*2);ctx.fill();ctx.fillRect(98+i%2*246,114+Math.floor(i/2)*130,68,37);}}else{ctx.fillStyle='#c5d0ba';ctx.fillRect(18,55,476,150);ctx.fillStyle='#233a2d';ctx.font='bold 34px sans-serif';ctx.fillText('Built around you.',36,110);ctx.fillStyle='#690924';ctx.fillRect(36,145,122,27);for(let i=0;i<3;i++){ctx.fillStyle='#c9c5b8';ctx.fillRect(18+i*162,224,150,78);}}
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;textures.push(t);const m=new T.MeshBasicMaterial({map:t});materials.push(m);return m;}
  box(1.23,.69,.008,1.64,1.72,-2.035,display('conference'),groups.digital);
  box(1.75,.075,.88,1.66,.83,-.73,wood);
  for(const x of [1.03,2.28]){box(.075,.7,.64,x,.44,-.73,graphite);}
  // Ergonomic office chairs: upholstery, arms, gas lift, five-star base and castors.
  function chair(x,z,angle=0,g=groups.fitout){const p=new T.Group();p.position.set(x,0,z);p.rotation.y=angle;g.add(p);
    box(.47,.105,.45,0,.55,0,fabric,p);const back=box(.45,.48,.075,0,.84,-.19,fabric,p);back.rotation.x=-.10;
    cyl(.035,.31,0,.34,0,aluminium,p);for(const side of [-1,1]){rod([side*.25,.57,-.07],[side*.25,.73,-.07],.018,graphite,p);box(.06,.04,.28,side*.25,.73,.015,graphite,p);}
    for(let i=0;i<5;i++){const a=i*Math.PI*.4,dx=Math.sin(a)*.26,dz=Math.cos(a)*.26;rod([0,.20,0],[dx,.12,dz],.025,aluminium,p);const wheel=cyl(.045,.045,dx,.09,dz,black,p);wheel.rotation.z=Math.PI/2;}}
  for(const x of [1.1,2.18]){chair(x,-1.43,0);chair(x,-.03,Math.PI);}
  // Contemporary lounge: three individual cushions, tapered legs and a stone coffee table.
  box(1.66,.22,.70,1.7,.33,1.58,velvet);
  for(let i=0;i<3;i++){box(.49,.14,.55,1.19+i*.51,.51,1.54,velvet);const cushion=box(.48,.43,.15,1.19+i*.51,.75,1.85,velvet);cushion.rotation.x=-.08;}
  for(const x of [.85,2.55])box(.16,.43,.76,x,.48,1.58,velvet);
  for(const x of [1,2.4])for(const z of [1.32,1.87])cyl(.025,.17,x,.15,z,brass);
  cyl(.38,.065,.35,.5,1.56,stone);cyl(.15,.38,.35,.27,1.56,graphite);
  box(.18,.025,.13,.36,.55,1.56,woodDark);cyl(.04,.10,.18,.59,1.5,white);
  // Detailed workstation and a proper task chair, accessories and desktop keyboard.
  const digital=groups.digital;
  box(1.82,.065,.78,-1.52,.80,.85,wood,digital);
  for(const x of [-2.27,-.77]){box(.055,.70,.055,x,.42,.6,graphite,digital);box(.055,.70,.055,x,.42,1.1,graphite,digital);box(.08,.04,.67,x,.09,.85,graphite,digital);}
  box(.68,.48,.56,-2.03,.44,.83,white,digital);for(let i=0;i<3;i++){box(.63,.01,.015,-2.03,.28+i*.15,1.12,graphite,digital);box(.18,.015,.015,-2.03,.34+i*.15,1.14,aluminium,digital);}
  box(.10,.25,.07,-1.54,.95,.64,aluminium,digital);box(.38,.025,.24,-1.54,.85,.68,aluminium,digital);
  box(.97,.60,.055,-1.54,1.31,.64,graphite,digital);box(.91,.53,.008,-1.54,1.31,.672,display('website'),digital);
  box(.57,.025,.20,-1.53,.85,1.02,graphite,digital);
  for(let row=0;row<4;row++)for(let col=0;col<11;col++)box(.035,.008,.025,-1.76+col*.046,.867,.96+row*.039,white,digital);
  box(.25,.008,.26,-1.02,.84,1.00,carpet,digital);box(.08,.035,.12,-1.02,.866,1.0,white,digital);
  const phone=box(.19,.35,.025,-.8,1.02,.83,graphite,digital);phone.rotation.x=-.12;box(.16,.28,.008,-.8,1.03,.849,display('website'),digital);
  cyl(.055,.12,-2.22,.9,.72,white,digital);ring(.035,.01,-2.15,.9,.72,white,digital);
  box(.22,.025,.3,-2.13,.85,1.0,velvet,digital);chair(-1.46,1.63,Math.PI,digital);
  // Server cabinet: dark rack rails, vented appliances, switch ports and patch leads.
  const it=groups.it;
  box(.90,2.08,.78,-2.48,1.14,-1.6,black,it);
  for(const x of [-2.87,-2.09])box(.035,1.94,.035,x,1.14,-1.18,aluminium,it);
  for(let i=0;i<8;i++){const y=.31+i*.225;box(.72,.185,.08,-2.48,y,-1.175,graphite,it);for(let j=0;j<6;j++)box(.05,.023,.015,-2.74+j*.07,y+.02,-1.128,i>5?aluminium:black,it);box(.025,.025,.012,-2.18,y,-1.126,led,it);box(.08,.025,.012,-2.34,y-.04,-1.126,aluminium,it);}
  for(let i=0;i<6;i++)tube([[-2.74+i*.07,1.9,-1.12],[-2.77+i*.08,1.64,-1.00],[-2.70+i*.07,1.44,-1.12]],.009,i%2?white:brass,it);
  box(.045,1.9,.045,-2.88,1.14,-1.1,graphite,it);box(.045,1.9,.045,-2.08,1.14,-1.1,graphite,it);
  // Ceiling cable tray, routed to the cabinet rather than floating equipment.
  box(1.95,.05,.20,-1.62,2.65,-1.58,aluminium,it);
  for(let i=0;i<12;i++)box(.03,.045,.22,-2.5+i*.15,2.7,-1.58,graphite,it);
  tube([[-2.5,2.22,-1.6],[-2.5,2.65,-1.6],[-.8,2.72,-1.6]],.025,black,it);
  // Open ceiling, visible hangers, banded ductwork, connected outlets and condenser riser.
  const ac=groups.ac;const overhead=new T.Group();ac.add(overhead);
  box(6.25,.14,.12,0,2.94,-2.18,plaster);
  for(const x of [-3.03,3.03])box(.10,.14,4.4,x,2.94,0,plaster);
  const duct=cyl(.13,4.6,-.1,2.73,-.70,aluminium,overhead);duct.rotation.z=Math.PI/2;
  for(let i=0;i<9;i++){const band=ring(.135,.009,-2.2+i*.52,2.73,-.70,brass,overhead);band.rotation.y=Math.PI/2;}
  for(const x of [-1.4,1.5]){
    tube([[x,2.73,-.70],[x,2.73,-.25],[x,2.60,.14]],.09,aluminium,overhead);
    box(.65,.12,.44,x,2.53,.18,white,overhead);for(let j=0;j<6;j++)box(.49,.012,.02,x,2.46,.02+j*.058,graphite,overhead);
    for(const dx of [-.22,.22])rod([x+dx,2.61,.18],[x+dx,2.96,.18],.008,brass,overhead);
  }
  const fans=[];box(1.3,.62,.49,1.95,3.27,-2.13,white,ac);
  for(const x of [1.6,2.28]){
    box(.06,.12,.48,x,2.92,-2.13,graphite,ac);
    ring(.22,.018,x,3.27,-1.87,graphite,ac);
    const fan=new T.Group();fan.position.set(x,3.27,-1.86);ac.add(fan);fans.push(fan);
    for(let i=0;i<5;i++){const b=box(.31,.035,.012,0,0,0,graphite,fan);b.rotation.z=i*Math.PI/5;}
    for(const rr of [.08,.13,.18])ring(rr,.004,x,3.27,-1.84,aluminium,ac);
  }
  for(let i=0;i<2;i++)tube([[2.61,3.1,-2.15],[2.8+i*.06,3.02,-2.15],[2.8+i*.06,2.65,-1.6],[2.1,2.73,-.7]],.02,i?copper:black,ac);
  // Enclosed electrical distribution board with breaker rows and small safe cover window.
  const electrical=groups.electrical;
  box(.61,1.02,.14,2.63,1.39,-2.08,white,electrical);
  box(.50,.87,.02,2.63,1.39,-1.995,graphite,electrical);
  for(let row=0;row<4;row++)for(let col=0;col<5;col++){box(.073,.13,.027,2.44+col*.095,1.08+row*.19,-1.97,white,electrical);box(.032,.04,.018,2.44+col*.095,1.07+row*.19,-1.95,black,electrical);}
  for(let i=0;i<3;i++)tube([[2.46+i*.13,1.91,-2.06],[2.46+i*.13,2.5,-2.06],[2.46+i*.13,2.9,-1.5]],.013,aluminium,electrical);
  box(.14,.055,.012,2.63,1.81,-1.94,brass,electrical);
  for(const x of [-1.3,1.5]){
    box(1.35,.065,.075,x,2.38,.72,graphite,electrical);box(1.28,.018,.06,x,2.34,.72,glow,electrical);
    for(const dx of [-.55,.55])rod([x+dx,2.42,.72],[x+dx,2.95,.72],.006,graphite,electrical);
  }
  for(const x of [-.55,2.85]){box(.12,.19,.03,x,.45,-2.17,white,electrical);for(const y of [.41,.49])box(.035,.025,.006,x,y,-2.15,black,electrical);}
  // Large planted accents, with tapered stems and individual leaves.
  function plant(x,z,scale=1){const p=new T.Group();p.position.set(x,0,z);p.scale.setScalar(scale);groups.fitout.add(p);cyl(.17,.30,0,.23,0,stone,p,.21);cyl(.18,.015,0,.38,0,soil,p);
    for(let i=0;i<15;i++){const a=i*2.4,h=.55+(i%5)*.11,dx=Math.sin(a)*.20,dz=Math.cos(a)*.2;rod([0,.36,0],[dx,h,dz],.006,leaf,p);const l=mesh(new T.SphereGeometry(.1,8,6),leaf,dx,h,dz,p);l.scale.set(.55,1.8,.12);l.rotation.z=Math.sin(a)*.6;l.rotation.y=a;}}
  plant(-2.75,.12,1.15);plant(2.8,1.02,.8);
  // Merge static meshes per material/service: richer detail without hundreds of draw calls.
  for(const group of Object.values(groups)){
    group.updateMatrixWorld(true);const buckets=new Map(),statics=[];
    group.traverse(o=>{if(!o.isMesh||fans.some(f=>o.parent===f))return;const g=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrixWorld);const key=o.material.uuid;if(!buckets.has(key))buckets.set(key,{material:o.material,geometries:[]});buckets.get(key).geometries.push(g);statics.push(o);});
    for(const o of statics){o.removeFromParent();o.geometry.dispose();}
    for(const {material,geometries} of buckets.values()){const merged=mergeGeometries(geometries);geometries.forEach(g=>g.dispose());if(!merged)continue;const o=new T.Mesh(merged,material);o.castShadow=!material.transparent;o.receiveShadow=true;group.add(o);}
  }
  return {model,groups,materials,textures,fans};
}
