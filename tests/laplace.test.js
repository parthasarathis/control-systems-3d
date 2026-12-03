'use strict';
const assert=require('node:assert/strict'),{sample,series}=require('../laplace.js');
const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,[a,b].join(' ≠ '));
for(const tau of [.25,1,3])for(const y0 of [-1,0,.5,2]){
 near(sample('rc',tau,0,y0),y0);
 near(sample('rc',tau,60,y0),1);
 // Independent explicit numerical integration of dy/dt=(1-y)/tau.
 const dt=tau/100000;let y=y0;
 for(let i=0;i<100000;i++)y+=dt*(1-y)/tau;
 near(sample('rc',tau,tau,y0),y,5e-6);
}
near(sample('rc',1,1,.5),.8160602794);
near(sample('decay',2,.5),1/Math.E);
near(sample('sine',2,Math.PI/4),1);
for(const mode of ['rc','decay','sine']){
 const r=series(mode,1,.5);
 assert.equal(r.length,241);assert.equal(r.at(-1)[0],12);
 assert.equal(r[0][2],mode==='rc'?0:null);
}
console.log('Laplace: RC integration, transform pair samples and export grid passed');
