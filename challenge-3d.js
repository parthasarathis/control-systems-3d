import * as T from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const host=document.getElementById('challenge3d'), note=document.getElementById('challenge3dnote');
try {
 const renderer=new T.WebGLRenderer({antialias:true}); renderer.setPixelRatio(Math.min(devicePixelRatio,2)); host.append(renderer.domElement);
 const scene=new T.Scene(); scene.background=new T.Color(0x101820);
 const camera=new T.PerspectiveCamera(38,1,.1,100); camera.position.set(7,5,8);camera.lookAt(0,1,0);
 scene.add(new T.HemisphereLight(0xffffff,0x344455,2));const light=new T.DirectionalLight(0xffffff,2);light.position.set(4,7,3);scene.add(light);
 const mat=(color,extra={})=>new T.MeshStandardMaterial({color,...extra});
 const steel=mat(0x536777), teal=mat(0x249fbd), orange=mat(0xffae73), glass=mat(0x94a3b8,{transparent:true,opacity:.23,depthWrite:false});
 function mesh(g,m,parent,x=0,y=0,z=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o}
 const box=(p,w,h,d,m,x=0,y=0,z=0)=>mesh(new T.BoxGeometry(w,h,d),m,p,x,y,z);
 box(scene,5,.15,3,steel,0,-.12,0);
 const motor=new T.Group(),tank=new T.Group(),heater=new T.Group();scene.add(motor,tank,heater);
 const housing=mesh(new T.CylinderGeometry(.85,.85,2,32),steel,motor,-.5,1,0);housing.rotation.z=Math.PI/2;
 const rotor=new T.Group();rotor.position.set(.65,1,0);motor.add(rotor);
 const shaft=mesh(new T.CylinderGeometry(.16,.16,1.7,24),teal,rotor,.55,0,0);shaft.rotation.z=Math.PI/2;
 box(rotor,.25,1.5,.18,orange,1.15,0,0);box(rotor,.25,.18,1.5,orange,1.15,0,0);
 box(tank,2.5,.12,1.8,steel,0,.06,0);for(const x of [-1.25,1.25])box(tank,.08,2,1.8,glass,x,1,0);for(const z of [-.9,.9])box(tank,2.5,2,.08,glass,0,1,z);
 const water=box(tank,2.35,1,1.65,teal,0,.5,0);
 box(heater,2.8,.15,2,steel,0,.08,0);box(heater,2.8,2,2,glass,0,1,0);
 const hot=mat(0xffae73,{emissive:0xff5500,emissiveIntensity:0});for(let i=0;i<5;i++)box(heater,2.3,.12,.12,hot,0,.25,-.7+i*.35);
 const chamber=box(heater,2.3,1.4,1.5,mat(0xffae73,{transparent:true,opacity:.1,depthWrite:false}),0,1,0);
 host.hidden=false;note.textContent='Illustrative physical view: motor angle integrates speed deviation; tank height and chamber tint show normalized output deviation, not absolute level or temperature. The numeric readouts below compare the selected run with the baseline.';
 let lastT=0,lastPlant='',lastY=0,angle=0;
 function render(){const plant=document.getElementById('plant').value, r=Number(document.getElementById('r').value), live=document.getElementById('live').textContent.match(/([\d.]+) s \| output (-?[\d.]+) \| input (-?[\d.]+)/);if(!live)return;
 const t=+live[1],y=+live[2],u=+live[3],q=Math.max(-1,Math.min(1,y/r));motor.visible=plant==='motor';tank.visible=plant==='tank';heater.visible=plant==='heater';
 if(t<lastT||plant!==lastPlant||t===0)angle=0;else if(t>lastT)angle+=(y+lastY)*.5*(t-lastT);rotor.rotation.x=angle;lastT=t;lastY=y;lastPlant=plant;
 water.scale.y=1+.8*q;water.position.y=water.scale.y/2;hot.emissiveIntensity=Math.max(0,Math.min(2,u/Math.max(.1,Number(document.getElementById('limit').value))*2));chamber.material.opacity=.08+.35*Math.max(0,q);
 const w=host.clientWidth,h=host.clientHeight;if(w&&h){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.render(scene,camera)}}
 new MutationObserver(render).observe(document.getElementById('live'),{childList:true,characterData:true,subtree:true});new ResizeObserver(render).observe(host);render();
} catch(e){host.hidden=true;note.textContent='3D unavailable; use the accessible schematic and numeric readouts.';}
