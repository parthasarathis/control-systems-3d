// Run with: node tests/math-lab.test.js
'use strict';
const assert=require('node:assert/strict');
const {coefficients,roots,response,defaults}=require('../math-lab.js');
const near=(a,b,tol=1e-7)=>assert.ok(Math.abs(a-b)<=tol, a+' != '+b+' (tol '+tol+')');
let n=0;
for(const kind of ['motor','tank'])for(const mode of ['open','p','pi'])for(const input of ['plant','ref','dist']){
 const amp=kind==='motor'?(input==='ref'?10:input==='dist'?.12:2):(input==='ref'?.05:input==='dist'?.05:.1);
 const c={...defaults[kind],mode,input,amp},co=coefficients(kind,c),sim=response(kind,c);
 assert.ok(sim.rows.every(r=>r.every(Number.isFinite)));
 assert.ok(roots(co.den).every(p=>p[0]<0));
 const dc=co.num.at(-1)/co.den.at(-1)*amp*(kind==='motor'?60/(2*Math.PI):100);
 near(sim.rows.at(-1)[1],dc,kind==='motor'?.01:.3);
 if(kind==='motor')near(sim.rows.at(-1)[1],sim.rows.at(-1)[2],.001);
 n++;
}
const m={...defaults.motor,input:'ref',mode:'p'};
near(coefficients('motor',{...m,ff:true}).num[0],.08*(.16+.085));
near(coefficients('motor',{...m,ff:false}).num[0],.08*.16);
assert.deepEqual(coefficients('motor',{...m,mode:'pi',ki:0}).den,coefficients('motor',m).den);
const tank={...defaults.tank,mode:'open',input:'dist',amp:.5};
const large=response('tank',tank).rows.at(-1);
near(large[2],-33.333333,.01);
const small=response('tank',{...tank,amp:.001}).rows.at(-1);
assert.ok(Math.abs(small[1]-small[2])<.001);
const saturation=response('tank',{...defaults.tank,mode:'pi',input:'dist',amp:1.5,h0:.8});
assert.ok(saturation.limited);
console.log('PASS: '+n+' plant/reference/disturbance cases plus feedforward, zero-Ki, linearisation and saturation assertions.');
