// Run with node tests/thermal.test.js
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const html=fs.readFileSync(path.join(__dirname,'..','temperature.html'),'utf8');
const js=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const pure=js.slice(0,js.indexOf('const S='));
const m=new Function('document',pure+'\nreturn {rk,coefficients,poles,defaults};')({getElementById:()=>null});
const near=(x,y,t=1e-7)=>assert.ok(Math.abs(x-y)<=t,x+' != '+y);
for(const door of [1,1.5,2,2.5])for(const C of [100,200,400]){
 const c={...m.defaults,door,C},g=2*door,eq=c.ambient+c.power/g;let x=[80,0];for(let j=0;j<2000;j++)x=m.rk(x,c,false,false);near(x[0],eq+(80-eq)*Math.exp(-g*100/C),1e-8);
}
for(const ki of [0,.08])for(const input of ['plant','open','textbook','actual','ambient','door','ambientOpen','doorOpen']){
 const z=m.coefficients({...m.defaults,ki},input);
 assert.ok(m.poles(z.den).every(x=>x.r<0));
 const ex={plant:.5,open:1,textbook:ki?1:5/7,actual:1,ambient:ki?0:2/7,door:ki?0:-55/7,ambientOpen:1,doorOpen:-27.5}[input];
 near(z.num.at(-1)/z.den.at(-1),ex);
}
for(const [closed,ki,target,expected] of [[false,.08,80,52.5],[true,0,80,67.7777777778],[true,.08,80,80],[true,.08,120,100]]){
 let x=[80,0];for(let j=0;j<40000;j++)x=m.rk(x,{...m.defaults,door:2,ki,target},closed,false);near(x[0],expected,.005);
}
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(a=>a[1]);
const dynamic=['target','power','ambient','door','C','kp','ki'].flatMap(k=>['param-'+k,k+'Val']);
assert.equal(new Set([...ids,...dynamic]).size,ids.length+dynamic.length);
new Function(js);
new Function('return (async()=>{'+html.match(/<script type="module">([\s\S]*?)<\/script>/)[1]+'})()');
console.log('PASS: thermal model equilibrium, exact transient, transfer functions, poles, saturation and source checks.');
