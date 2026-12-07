import * as THREE from 'three';
import { buildOffice } from './office-scene.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Real, locally constructed geometry. The illustration is only a WebGL fallback.
export function initHeroModel(host) {
  const stage = host.querySelector('.model-stage');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch (error) { host.dataset.modelState='fallback'; console.warn('WebGL is unavailable:',error); return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const canvas = renderer.domElement;
  canvas.tabIndex = 0;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'Interactive office concept. Drag to rotate, scroll or pinch to zoom. Arrow keys rotate; plus and minus zoom.');
  canvas.setAttribute('aria-describedby', 'model-help');
  stage.append(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, .1, 70);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, .04);
  scene.environment = environment.texture;
  scene.environmentIntensity = .48;
  room.dispose(); pmrem.dispose();
  scene.add(new THREE.HemisphereLight(0xeaf5e8, 0x26302a, .9));
  const sun = new THREE.DirectionalLight(0xffe4b8, 3.2);
  sun.position.set(-3, 8, 5); sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  sun.shadow.normalBias=.025;
  sun.shadow.radius=3;
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: .1, far: 25 });
  sun.shadow.bias = -.001;
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0xc4e6e1, 1.2); rim.position.set(5, 4, -4); scene.add(rim);

  const { model, groups, materials, textures, fans } = buildOffice();
  scene.add(model);
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(30,30),new THREE.ShadowMaterial({opacity:.12}));
  ground.rotation.x=-Math.PI/2;ground.position.y=-.48;ground.receiveShadow=true;scene.add(ground);

  let yaw=.52, targetYaw=.52, auto=false, visible=true, failed=false, frame=0, last=0, elapsed=0, dragging=false, originX=0, originYaw=0, originY=0, originElevation=6.1;
  let radius=11.4, targetRadius=11.4, elevation=6.1, targetElevation=6.1, systems=false;
  const center=new THREE.Vector3(0,1.45,0), targetCenter=center.clone();
  const presets={all:[0,1.45,0,11.4,6.1,.52],it:[-2.25,1.3,-1.3,5.8,3.7,.36],digital:[-1.45,1.0,.8,6.1,3.8,.38],ac:[0,2.7,-.6,8,5.1,.55],electrical:[2.4,1.6,-1.8,5.9,3.3,.2],fitout:[.7,1.05,0,9.8,5.2,.6]};
  const toggle=host.querySelector('[data-model-motion]');
  const statusEl=host.querySelector('.model-status');
  const setMotion=() => { toggle.setAttribute('aria-pressed',String(auto)); toggle.querySelector('[data-i18n]').dataset.i18n=auto?'model.pause':'model.play'; toggle.querySelector('[data-i18n]').textContent=document.documentElement.lang==='ar'?(auto?'إيقاف الحركة':'تشغيل الحركة'):(auto?'Pause motion':'Play motion'); };
  function draw(time=0) {
    frame=0;if(failed||!visible||document.hidden)return;
    if(auto&&time-last<32){frame=requestAnimationFrame(draw);return;}
    const dt=Math.min((time-last)/1000,.05);last=time;if(auto&&!dragging)elapsed+=dt;
    yaw=motion.matches?targetYaw:yaw+(targetYaw-yaw)*.12;
    const angle=yaw+(auto&&!dragging?Math.sin(elapsed*.26)*.16:0);
    const ease=motion.matches?1:.10;
    radius+=(targetRadius-radius)*ease;elevation+=(targetElevation-elevation)*ease;center.lerp(targetCenter,ease);
    groups.ac.position.y+=((systems?.68:0)-groups.ac.position.y)*ease;
    groups.it.position.x+=((systems?-.28:0)-groups.it.position.x)*ease;
    camera.position.set(center.x+Math.sin(angle)*radius,elevation,center.z+Math.cos(angle)*radius);camera.lookAt(center);
    model.position.y=auto?Math.sin(elapsed*.65)*.035:0;
    if(auto)fans.forEach(f=>{f.rotation.z+=dt*.9;});
    try { renderer.render(scene,camera); } catch (error) { console.warn('Office model rendering failed:',error);showFallback();return; }
    if(auto||Math.abs(yaw-targetYaw)>.001||Math.abs(radius-targetRadius)>.001||Math.abs(elevation-targetElevation)>.001||center.distanceTo(targetCenter)>.001||Math.abs(groups.ac.position.y-(systems?.68:0))>.001||Math.abs(groups.it.position.x-(systems?-.28:0))>.001) frame=requestAnimationFrame(draw);
  }
  function requestDraw(){if(!frame&&!failed&&visible&&!document.hidden){last=performance.now();frame=requestAnimationFrame(draw);}}
  function resize(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;renderer.setSize(w,h);camera.aspect=w/h;camera.fov=w/h<1.1?43:35;camera.updateProjectionMatrix();requestDraw();}
  function rotate(delta){auto=false;setMotion();targetYaw+=delta;requestDraw();}
  toggle.addEventListener('click',()=>{auto=!auto;setMotion();requestDraw();});
  host.querySelector('[data-model-left]').addEventListener('click',()=>rotate(-.22));
  host.querySelector('[data-model-right]').addEventListener('click',()=>rotate(.22));
  host.querySelector('[data-model-reset]').addEventListener('click',()=>{auto=false;systems=false;selected='all';elapsed=0;applySelection();});
  function zoom(factor){auto=false;setMotion();const next=THREE.MathUtils.clamp(targetRadius*factor,3.2,20);const ratio=next/targetRadius;targetRadius=next;targetElevation=targetCenter.y+(targetElevation-targetCenter.y)*ratio;requestDraw();}
  host.querySelector('[data-model-zoom-in]')?.addEventListener('click',()=>zoom(.85));
  host.querySelector('[data-model-zoom-out]')?.addEventListener('click',()=>zoom(1.18));
  host.addEventListener('model-pause',()=>{auto=false;dragging=false;setMotion();cancelAnimationFrame(frame);frame=0;});
  canvas.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();rotate(e.key==='ArrowLeft'?-.16:.16);}
    if(e.key==='+'||e.key==='='||e.key==='-'){e.preventDefault();zoom(e.key==='-'?1.18:.85);}
    if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();auto=false;setMotion();targetElevation=THREE.MathUtils.clamp(targetElevation+(e.key==='ArrowUp'?.5:-.5),targetCenter.y+.4,targetCenter.y+12);requestDraw();}
  });
  canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(THREE.MathUtils.clamp(e.deltaY,-100,100)*.002));},{passive:false});
  const pointers=new Map();let pinchDistance=0;
  const distance=()=>{const [a,b]=[...pointers.values()];return Math.hypot(a.x-b.x,a.y-b.y);};
  canvas.addEventListener('pointerdown',e=>{if(e.button!==0)return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});dragging=true;auto=false;setMotion();originX=e.clientX;originY=e.clientY;originYaw=targetYaw;originElevation=targetElevation;canvas.setPointerCapture(e.pointerId);if(pointers.size===2)pinchDistance=distance();});
  canvas.addEventListener('pointermove',e=>{
    if(!pointers.has(e.pointerId))return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pointers.size===2){const next=distance();if(next>0&&pinchDistance>0)zoom(pinchDistance/next);pinchDistance=next;return;}
    targetYaw=originYaw-(e.clientX-originX)*.006;targetElevation=THREE.MathUtils.clamp(originElevation+(e.clientY-originY)*.025,targetCenter.y+.4,targetCenter.y+12);requestDraw();
  });
  const endDrag=e=>{pointers.delete(e.pointerId);dragging=pointers.size>0;pinchDistance=0;if(dragging){const p=[...pointers.values()][0];originX=p.x;originY=p.y;originYaw=targetYaw;originElevation=targetElevation;}requestDraw();};
  canvas.addEventListener('pointerup',endDrag);canvas.addEventListener('pointercancel',endDrag);canvas.addEventListener('lostpointercapture',endDrag);
  const descriptions={all:['All five services, one connected space.','خمس خدمات في مساحة متكاملة.'],it:['IT Solutions · networks, servers and connected infrastructure.','حلول تقنية المعلومات: شبكات وخوادم وبنية تحتية مترابطة.'],digital:['Websites & Apps · digital tools built around your business.','المواقع والتطبيقات: أدوات رقمية مصممة لأعمالك.'],ac:['Air Conditioning · cooling systems that complete the space.','التكييف: أنظمة تبريد متكاملة للمساحة.'],electrical:['Electrical Works · power, distribution and lighting.','الأعمال الكهربائية: الطاقة والتوزيع والإضاءة.'],fitout:['Fit-out · interiors, glass partitions and finishing.','التشطيبات: التصميم الداخلي والقواطع الزجاجية والتجهيزات.']};
  // Each service gets independent material instances for a contextual focus state.
  Object.values(groups).forEach(group => group.traverse(object => {
    if (!object.isMesh) return;
    object.material = object.material.clone();
    materials.push(object.material);
    object.userData.surface = { castShadow: object.castShadow, opacity: object.material.opacity, transparent: object.material.transparent, depthWrite: object.material.depthWrite };
  }));
  let selected='all';
  function describe(){statusEl.textContent=descriptions[selected][document.documentElement.lang==='ar'?1:0];setMotion();}
  function applySelection() {
    host.dataset.modelView=systems?'systems':'office';
    host.querySelectorAll('[data-model-service]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.modelService===selected)));
    host.querySelectorAll('[data-model-view]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.modelView==='systems')===systems)));
    const preset=presets[selected];targetCenter.set(preset[0],preset[1]+(systems&&selected==='ac'?.68:0),preset[2]);targetRadius=preset[3];targetElevation=preset[4];targetYaw=preset[5];
    if(selected==='all'&&systems){targetElevation=7.8;targetRadius=12;targetCenter.y=1.7;}
    Object.entries(groups).forEach(([key,g])=>g.traverse(object=>{
      if (!object.isMesh) return;
      const focused=selected==='all'||selected===key;
      const original=object.userData.surface;
      const factor=systems&&key==='fitout'?.22:(focused?1:.22);
      object.material.opacity=original.opacity*factor;
      object.material.transparent=factor===1?original.transparent:true;
      object.material.depthWrite=factor===1?original.depthWrite:false;
      object.material.needsUpdate=true;object.castShadow=factor===1&&original.castShadow;
    }));
    describe();requestDraw();
  }
  host.querySelectorAll('[data-model-service]').forEach(button=>button.addEventListener('click',()=>{selected=button.dataset.modelService;auto=false;applySelection();}));
  host.querySelectorAll('[data-model-view]').forEach(button=>button.addEventListener('click',()=>{systems=button.dataset.modelView==='systems';selected='all';auto=false;applySelection();}));
  const languageObserver=new MutationObserver(describe);languageObserver.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  motion.addEventListener('change',()=>{auto=false;setMotion();requestDraw();});
  const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(stage);
  const visibilityObserver=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(!visible){cancelAnimationFrame(frame);frame=0;}else requestDraw();},{rootMargin:'80px'});visibilityObserver.observe(host);
  const visibility=()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else requestDraw();};document.addEventListener('visibilitychange',visibility);
  function showFallback(){host.dataset.modelState='fallback';failed=true;cancelAnimationFrame(frame);frame=0;host.dataset.modelReady='false';host.querySelector('.model-fallback').hidden=false;}
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();showFallback();});
  canvas.addEventListener('webglcontextrestored',()=>{failed=false;try{renderer.render(scene,camera);host.dataset.modelReady='true';host.dataset.modelState='ready';host.querySelector('.model-fallback').hidden=true;requestDraw();}catch{showFallback();}});
  // Only replace the fallback after the first successful render.
  camera.position.set(5.66,6.1,9.9);camera.lookAt(0,1.45,0);
  resize();renderer.render(scene,camera);host.dataset.modelReady='true';host.dataset.modelState='ready';host.querySelector('.model-fallback').hidden=true;describe();requestDraw();
  addEventListener('pagehide',e=>{
    if(e.persisted){cancelAnimationFrame(frame);frame=0;return;}
    failed=true;cancelAnimationFrame(frame);resizeObserver.disconnect();visibilityObserver.disconnect();languageObserver.disconnect();document.removeEventListener('visibilitychange',visibility);
    scene.traverse(o=>{o.geometry?.dispose();});textures.forEach(t=>t.dispose());materials.forEach(m=>m.dispose());ground.material.dispose();environment.dispose();renderer.dispose();
  });
  addEventListener('pageshow',e=>{if(e.persisted)requestDraw();});
}
