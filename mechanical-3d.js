import * as T from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const host=document.getElementById('cl-mechanical3d'), status=document.getElementById('cl-mechanical-status');
try {
const renderer=new T.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));host.append(renderer.domElement);
const scene=new T.Scene();scene.background=new T.Color(0x101820);
const camera=new T.PerspectiveCamera(40,1,.1,100);camera.position.set(8,6,11);camera.lookAt(0,.7,0);
scene.add(new T.HemisphereLight(0xffffff,0x334455,2));const light=new T.DirectionalLight(0xffffff,2);light.position.set(3,8,4);scene.add(light);
const linear=new T.Group(), rotary=new T.Group();scene.add(linear,rotary);
function mesh(g,geo,c,x,y,z){const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:c}));m.position.set(x,y,z);g.add(m);return m}
function box(g,x,y,z,w,h,d,c){return mesh(g,new T.BoxGeometry(w,h,d),c,x,y,z)}
box(linear,0,-.2,0,10,.4,3,0x354759);box(linear,-4.5,1,0,.3,2.4,3,0x64748b);
const carriage=new T.Group();linear.add(carriage);box(carriage,0,.8,0,1.8,1.3,2,0x248d85);
for(const x of [-.6,.6])for(const z of [-.85,.85]){const w=mesh(carriage,new T.CylinderGeometry(.28,.28,.2,24),0x9baab8,x,.25,z);w.rotation.x=Math.PI/2}
const spring=new T.Group();linear.add(spring);spring.position.set(-4.3,1.2,-.55);
const points=[];for(let i=0;i<=160;i++){const a=i/160*Math.PI*16;points.push(new T.Vector3(i/160,.22*Math.cos(a),.22*Math.sin(a)))}
mesh(spring,new T.TubeGeometry(new T.CatmullRomCurve3(points),160,.045,8,false),0xffae73,0,0,0);
box(linear,-3.5,.65,.65,1.5,.45,.45,0x64748b);const rod=box(linear,-2,.65,.65,1,.12,.12,0xb8cbd8);
box(rotary,0,-.2,0,6,.4,4,0x354759);const shaft=mesh(rotary,new T.CylinderGeometry(.18,.18,2.4,24),0x9baab8,0,1.2,0);
const disk=new T.Group();rotary.add(disk);disk.position.y=1.1;mesh(disk,new T.CylinderGeometry(1.5,1.5,.35,48),0x248d85,0,0,0);box(disk,0,.22,.8,.15,.1,1.2,0xffae73);
const coil=[];for(let i=0;i<=160;i++){const a=i/160*Math.PI*12;coil.push(new T.Vector3(.48*Math.cos(a),.3+i/160*.55,.48*Math.sin(a)))}
mesh(rotary,new T.TubeGeometry(new T.CatmullRomCurve3(coil),160,.04,8,false),0xffae73,0,0,0);
function draw(){const isRotary=document.getElementById('domain').value==='rotary';linear.visible=!isRotary;rotary.visible=isRotary;
const dx=Number((document.getElementById('carriage').getAttribute('transform')||'').match(/translate\(([-+\d.eE]+)/)?.[1]||0);carriage.position.x=1.5+dx/75*1.5;const end=carriage.position.x-.9;spring.scale.x=end+4.3;rod.position.x=(end-2.75)/2;rod.scale.x=Math.max(.1,end+2.75);
const angle=Number(document.getElementById('instant').textContent.match(/Position\s+([-+\d.eE]+)/)?.[1]||0);disk.rotation.y=-angle;
const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.render(scene,camera);}
new ResizeObserver(draw).observe(host);new MutationObserver(draw).observe(document.getElementById('carriage'),{attributes:true,attributeFilter:['transform']});document.getElementById('domain').addEventListener('change',draw);draw();status.textContent='3D view follows the existing time cursor. Translation is visually scaled; rotation uses the displayed angle. SVG and numerical readouts remain below.';
}catch(e){status.textContent='3D unavailable; use the animated SVG and numerical readouts below.';}
