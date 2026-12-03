import * as T from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const host=document.getElementById('analogies3d'), status=document.getElementById('analogies3d-status');
try {
const scene=new T.Scene();scene.background=new T.Color(0x101820);
const camera=new T.PerspectiveCamera(38,1,.1,100);camera.position.set(8,8,14);camera.lookAt(0,1,0);
const renderer=new T.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));host.append(renderer.domElement);renderer.domElement.setAttribute('aria-hidden','true');
scene.add(new T.HemisphereLight(0xffffff,0x445566,2));const light=new T.DirectionalLight(0xffffff,2);light.position.set(4,8,5);scene.add(light);
function box(parent,x,y,z,w,h,d,color,opacity=1){const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color,transparent:opacity<1,opacity}));m.position.set(x,y,z);parent.add(m);return m}
function station(x){const g=new T.Group();g.position.x=x;scene.add(g);box(g,0,-.15,0,2.4,.3,2.3,0x354759);return g}
const circuit=station(-4),oven=station(-1.35),tank=station(1.35),mechanic=station(4);
box(circuit,-.65,.25,0,.8,.5,.5,0xb78c56);box(circuit,.35,.8,0,.12,1.3,1.2,0x94a3b8);box(circuit,.75,.8,0,.12,1.3,1.2,0x94a3b8);const charge=box(circuit,.55,.8,0,.23,1.15,1.05,0x63d8ca,.7);
box(oven,0,1,0,2,2,2,0x64748b,.25);const heat=box(oven,0,.8,0,1.6,1.5,1.6,0xffae73,.5);
box(tank,0,1,0,1.9,2,1.9,0x94a3b8,.18);const water=box(tank,0,.01,0,1.65,1,1.65,0x229fbd,.75);
box(mechanic,-1,.7,0,.2,1.4,1.5,0x94a3b8);const mass=box(mechanic,.15,.45,0,.65,.8,1,0xffae73);
const spring=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:81},(_,i)=>new T.Vector3(i/80,.45+.19*Math.cos(i/80*12*Math.PI),.19*Math.sin(i/80*12*Math.PI)))),80,.035,8,false),new T.MeshStandardMaterial({color:0x63d8ca}));spring.position.x=-.9;mechanic.add(spring);
function resize(){const w=host.clientWidth,h=host.clientHeight;if(w&&h){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();draw()}}
function draw(){const values=document.getElementById('now').textContent.split('/').map(Number);const a=values[0]||0,b=values[1]||0,first=document.getElementById('mode').value==='first',clamp=v=>Math.max(0,Math.min(1,v));charge.material.opacity=.08+.85*clamp(a);heat.material.opacity=.1+.75*clamp(b);heat.visible=water.visible=first;oven.visible=tank.visible=first;water.scale.y=Math.max(.001,1.8*clamp(b));water.position.y=water.scale.y/2;mass.position.x=.05+.65*b;spring.scale.x=mass.position.x+.575;renderer.render(scene,camera)}
new MutationObserver(draw).observe(document.getElementById('now'),{childList:true,characterData:true,subtree:true});new ResizeObserver(resize).observe(host);resize();status.textContent='3D stations, left to right: electrical reference, thermal comparison, hydraulic comparison, mechanical comparison. Second-order mode shows electrical and mechanical only. The SVG and numerical readouts remain available.';
}catch(error){host.hidden=true;status.textContent='3D unavailable; use the equivalent SVG and numerical readouts.';}
