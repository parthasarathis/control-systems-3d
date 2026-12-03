'use strict';
const Laplace = (() => {
 const windows = {rc: [0,12], decay:[0,12], sine:[0,12]};
 function sample(mode,p,t,y0=0) {
   if (mode === 'rc') return 1+(y0-1)*Math.exp(-t/p);
   if (mode === 'decay') return Math.exp(-p*t);
   if (mode === 'sine') return Math.sin(p*t);
   throw new RangeError('Unknown signal');
 }
 function series(mode,p,y0,n=240) {
   const end=windows[mode][1];
   return Array.from({length:n+1},(_,i)=>{const t=end*i/n;return [t,sample(mode,p,t,y0), mode==='rc'?sample(mode,p,t,0):null];});
 }
 return {sample,series};
})();
if (typeof module === 'object') module.exports=Laplace;
if (typeof document !== 'undefined') {
 const get=id=>document.getElementById(id);
 const ids=['mode','parameter','initial','cursor'];
 const configs={rc:['Time constant τ (s)', '.25','3','.05','1'], decay:['Decay constant a (s⁻¹)','.1','2','.05','.5'],sine:['Angular frequency ω (rad/s)','.5','4','.05','2']};
 function render() {
  const mode=get('mode').value,p=Number(get('parameter').value),y0=Number(get('initial').value),t=Number(get('cursor').value);
  const rc=mode==='rc', rows=Laplace.series(mode,p,y0), v=Laplace.sample(mode,p,t,y0), v0=Laplace.sample(mode,p,t,0);
  get('rc-only').hidden=!rc;get('circuit').hidden=!rc;
  get('pvalue').textContent=p.toFixed(2);
  get('ivalue').textContent=y0.toFixed(2)+' V';
  get('tvalue').textContent=t.toFixed(2)+' s';
  get('reading').textContent='At '+t.toFixed(2)+' s: '+v.toFixed(3)+(rc?' V actual; '+v0.toFixed(3)+' V from zero initial state.':' (signal amplitude).');
  get('pair').textContent=rc?'H(s) = 1/('+p.toFixed(2)+'s + 1); pole = '+(-1/p).toFixed(3)+' s⁻¹':mode==='decay'?'F(s) = 1/(s + '+p.toFixed(2)+')':'F(s) = '+p.toFixed(2)+'/(s² + '+(p*p).toFixed(3)+')';
  get('legend').textContent=rc?'Solid: actual voltage. Dashed: zero-state response.':'Solid: signal amplitude. No zero-state overlay in this mode.';
  const x=t=>58+t/12*558,y=v=>262-(v+1)/3*232;
  const path=i=>rows.map(r=>x(r[0]).toFixed(1)+','+y(r[i]).toFixed(1)).join(' ');
  const tickY=[-1,0,1,2].map(q=>'<line x1="58" x2="616" y1="'+y(q)+'" y2="'+y(q)+'" stroke="#29435e"/><text x="22" y="'+(y(q)+5)+'">'+q+'</text>').join('');
  const tickX=[0,3,6,9,12].map(q=>'<text text-anchor="middle" x="'+x(q)+'" y="284">'+q+'</text>').join('');
  get('plot').innerHTML='<g fill="#c1d4e8" font-size="15" font-family="system-ui">'+tickY+tickX+'<text x="60" y="20">'+(rc?'Voltage (V)':'Amplitude')+'</text><text text-anchor="middle" x="337" y="299">Time (s)</text></g>'+
   (rc?'<polyline points="'+path(2)+'" fill="none" stroke="#ffcb77" stroke-width="2" stroke-dasharray="7 5"/>':'')+
   '<polyline points="'+path(1)+'" fill="none" stroke="#6de5d0" stroke-width="3"/><line x1="'+x(t)+'" x2="'+x(t)+'" y1="30" y2="262" stroke="#eaf5ff" stroke-dasharray="5 5"/><circle cx="'+x(t)+'" cy="'+y(v)+'" r="5" fill="#eaf5ff"/>';
  if(rc){const bar=get('bar'), signed=v*47;bar.setAttribute('x',512+Math.min(0,signed));bar.setAttribute('width',Math.abs(signed));get('meter').textContent=v.toFixed(3)+' V at cursor';}
 }
 get('mode').addEventListener('change',()=>{
  const [label,min,max,step,value]=configs[get('mode').value],p=get('parameter');
  get('plabel').textContent=label;Object.assign(p,{min,max,step,value});get('cursor').value='1';render();
 });
 for(const id of ids.slice(1))get(id).addEventListener('input',render);
 get('export').addEventListener('click',()=>{
  const mode=get('mode').value,rows=Laplace.series(mode,+get('parameter').value,+get('initial').value);
  const header=mode==='rc'?'time_s,capacitor_voltage_V,zero_state_voltage_V':'time_s,signal_amplitude';
  const csv=[header,...rows.map(r=>r.filter(x=>x!==null).map(x=>x.toFixed(8)).join(','))].join('\n')+'\n';
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='laplace-'+mode+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
 });
 render();
}
