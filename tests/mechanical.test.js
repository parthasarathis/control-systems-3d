const assert=require('node:assert/strict'),M=require('../mechanical.js');let count=0,maxX=0,maxV=0;
function step(t,m,c,k){
 if(t<=0)return [0,0];const a=c/(2*m),w2=k/m,d=a*a-w2;
 if(Math.abs(d)<1e-9*Math.max(1,w2)){const e=Math.exp(-a*t);return [(1-e*(1+a*t))/k,w2*t*e/k]}
 if(d<0){const b=Math.sqrt(-d),e=Math.exp(-a*t);return [(1-e*(Math.cos(b*t)+a/b*Math.sin(b*t)))/k,e*w2/b*Math.sin(b*t)/k]}
 const b=Math.sqrt(d),p=-w2/(a+b),q=-a-b;return [(1+(q*Math.exp(p*t)-p*Math.exp(q*t))/(p-q))/k,p*q*(Math.exp(p*t)-Math.exp(q*t))/(q-p)/(-k)];
}
for(const m of [.5,1,5])for(const k of [20,100,200])for(const closed of [false,true])for(const kp of [0,40,200]){
 const ke=k+(closed?kp:0);
 for(const z of [0,.2,1,1.8]){
 const c=2*z*Math.sqrt(m*ke),p={m,c,k,kp,command:closed?.1:10,disturbance:3,duration:6,closed},s=M.simulate(p),g=closed?kp:1;
 assert.ok(s.stable===(c>0));assert.ok(Math.abs(s.equilibrium-(g*p.command+3)/ke)<1e-12);
 for(const r of s.rows){const a=step(r.t,m,c,ke),b=step(r.t-3,m,c,ke),x=g*p.command*a[0]+3*b[0],v=g*p.command*a[1]+3*b[1];let ex=Math.abs(r.x-x),ev=Math.abs(r.v-v);maxX=Math.max(maxX,ex);maxV=Math.max(maxV,ev);assert.ok(ex<2e-5&&ev<4e-4);count++}
 }}
assert.ok(Math.abs(M.frequency(1,4,100,0).magnitude-.01)<1e-12);
assert.ok(Math.abs(M.frequency(1,4,100,10).magnitude-.025)<1e-12);
const e=M.simulate({m:1,c:0,k:100,kp:0,command:10,disturbance:0,duration:6,closed:false});
for(const r of e.rows)assert.ok(Math.abs(.5*r.v*r.v+50*(r.x-.1)**2-.5)<1e-6);
console.log({comparisons:count,maxX,maxV});
