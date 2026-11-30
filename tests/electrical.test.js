const assert=require('node:assert/strict'),E=require('../electrical.js');let n=0,max=0;
for(const type of ['RC','RL','RLC'])for(const R of [5,10,30])for(const L of [.05,.1,.3])for(const C of [.0005,.001,.005])for(const closed of [false,true]){
const K=2,V=5,D=1,a=E.sample(type,R,L,C,V,D,K,closed),g=closed?K:1,dc=closed?1+K:1;
function step(t){if(t<=0)return 0;if(type!=='RLC')return 1-Math.exp(-t*dc/(type==='RC'?R*C:L/R));const w=Math.sqrt(dc/(L*C)),alpha=R/(2*L),delta=alpha*alpha-w*w;if(Math.abs(delta)<1e-8)return 1-Math.exp(-alpha*t)*(1+alpha*t);if(delta<0){const b=Math.sqrt(-delta);return 1-Math.exp(-alpha*t)*(Math.cos(b*t)+alpha/b*Math.sin(b*t))}const b=Math.sqrt(delta),p=-alpha+b,q=-alpha-b;return 1+(q*Math.exp(p*t)-p*Math.exp(q*t))/(p-q)}
for(const [t,y] of a.rows){const expected=(g*V*step(t)+D*step(t-a.duration/2))/dc,err=Math.abs(y-expected);max=Math.max(max,err);assert.ok(err<1e-4);n++}}
console.log({assertions:n,maxError:max});
