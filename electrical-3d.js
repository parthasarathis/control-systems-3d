import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const host=document.getElementById('cl-circuit3d'), status=document.getElementById('cl-3d-status');
try {
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));host.append(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x101820);const camera=new THREE.PerspectiveCamera(42,1,.1,100);camera.position.set(0,8,11);camera.lookAt(0,0,0);
scene.add(new THREE.HemisphereLight(0xffffff,0x334455,2));const light=new THREE.DirectionalLight(0xffffff,2);light.position.set(3,8,4);scene.add(light);
const group=new THREE.Group();scene.add(group);const mat=c=>new THREE.MeshStandardMaterial({color:c});function box(x,y,z,w,h,d,c){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);group.add(m);return m}
box(0,-.3,0,10,.3,5,0x24554c);box(0,0,-1.7,8,.08,.09,0xb87333);box(0,0,1.7,8,.08,.09,0xb87333);for(const x of [-4,4])box(x,0,0,.09,.08,3.4,0xb87333);
box(-4,.45,0,1,.8,1.3,0x405a70);box(-2,.35,-1.7,1.5,.6,.65,0xd9b07a);for(const x of [-2.4,-2,-1.6])box(x,.67,-1.7,.12,.03,.65,0x442211);
const coil=new THREE.Group();group.add(coil);for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.TorusGeometry(.38,.055,8,24),mat(0xc78040));m.rotation.y=Math.PI/2;m.position.set(-.3+i*.14,.42,-1.7);coil.add(m)}
const cap=new THREE.Group();group.add(cap);for(const x of [1.9,2.2]){const m=new THREE.Mesh(new THREE.BoxGeometry(.1,.9,.8),mat(0x80c8df));m.position.set(x,.48,-1.7);cap.add(m)}
const meter=box(4,.45,0,1,.8,1.2,0x405a70);const indicator=box(4,.88,0,.65,.04,.65,0x63d8ca);
const type=document.getElementById('type');function draw(){const t=type.value;coil.visible=t!=='RC';cap.visible=t!=='RL';const result=document.getElementById('result').textContent;const v=Number(result.match(/Final sampled voltage: ([\d.-]+)/)?.[1]||0);indicator.material.emissive.setHex(0x63d8ca);indicator.material.emissiveIntensity=Math.min(2,Math.abs(v)/5);const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.render(scene,camera);status.textContent=t+' component view. Indicator brightness represents final sampled output, not instantaneous current. See schematic below for exact connections.'}
document.querySelectorAll('input,select').forEach(e=>e.addEventListener('input',()=>requestAnimationFrame(draw)));new ResizeObserver(draw).observe(host);draw();
}catch(e){host.hidden=true;status.textContent='3D unavailable; use the circuit schematic below.'}