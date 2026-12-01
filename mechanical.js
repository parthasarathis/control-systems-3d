/* ControlLab 3D — ideal linear translational/rotational mechanical plant. SI units. */
(function(root){
'use strict';
function simulate(p){
 const {m,c,k,kp,command,disturbance,duration,closed}=p;
 if(![m,c,k,kp,command,disturbance,duration].every(Number.isFinite)||m<=0||c<0||k<=0||kp<0||duration<=0)throw Error('Invalid mechanical parameters');
 const gain=closed?kp:1, stiffness=k+(closed?kp:0), a=c/(2*m), w=Math.sqrt(stiffness/m);
 const dt=Math.min(.005,.08/(a+w+1)), n=600, rows=[];
 let x=0,v=0,t=0;
 const rhs=(x,v,d)=>[v,(gain*command+d-c*v-stiffness*x)/m];
 for(let i=0;i<=n;i++){
  const target=duration*i/n,d=i>n/2?disturbance:0;
  while(t<target-1e-12){
   const h=Math.min(dt,target-t), A=rhs(x,v,d),B=rhs(x+h*A[0]/2,v+h*A[1]/2,d),C=rhs(x+h*B[0]/2,v+h*B[1]/2,d),D=rhs(x+h*C[0],v+h*C[1],d);
   x+=h*(A[0]+2*B[0]+2*C[0]+D[0])/6;v+=h*(A[1]+2*B[1]+2*C[1]+D[1])/6;t+=h;
  }
  const dNow=i>=n/2?disturbance:0,u=gain*command-(closed?kp*x:0);
  rows.push({t:target,x,v,u,d:dNow,energy:.5*m*v*v+.5*k*x*x});
 }
 return {rows,stiffness,gain,w,zeta:a/w,equilibrium:(gain*command+disturbance)/stiffness,stable:c>0};
}
function frequency(m,c,k,omega){const real=k-m*omega*omega,imag=c*omega;return {magnitude:1/Math.hypot(real,imag),phase:-Math.atan2(imag,real)*180/Math.PI};}
const api={simulate,frequency};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.MechanicalLab=api;
})(typeof window==='undefined'?globalThis:window);
