'use strict';
(() => {
 const root=document.querySelector('[data-guided-lesson]'), data=document.getElementById('guided-stage-data');
 if(!root||!data)return;
 const stages=JSON.parse(data.textContent), get=id=>document.getElementById(id), key='controllab-guide:'+root.dataset.guidedLesson;
 if(!Array.isArray(stages)||stages.length===0)return;
 let saved={};
 try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch(_){}
 let i=Number.isInteger(saved.index)?Math.max(0,Math.min(stages.length-1,saved.index)):0;
 const completed=new Set(Array.isArray(saved.done)?saved.done.filter(n=>Number.isInteger(n)&&n>=0&&n<stages.length):[]);
 const buttons=stages.map((stage,j)=>{const b=document.createElement('button');b.type='button';b.textContent=(j+1)+'. '+stage.title;b.addEventListener('click',()=>go(j,true));get('steps').append(b);return b;});
 function go(j,focus){
   i=Math.max(0,Math.min(stages.length-1,j));const s=stages[i];
   for(const [id,content] of Object.entries({stageMeta:'Stage '+(i+1)+' / '+stages.length,stageTitle:s.title,story:s.story,task:s.task,stageAnswer:s.answer,progressText:completed.size+' / '+stages.length+' stages completed'}))get(id).textContent=content;
   get('stageReveal').open=false;get('stageJump').href='#'+s.target;
   get('stageProgress').setAttribute('aria-valuemax',stages.length);get('stageProgress').setAttribute('aria-valuenow',completed.size);get('progressBar').style.width=(100*completed.size/stages.length)+'%';
   get('prev').disabled=i===0;get('next').disabled=i===stages.length-1&&completed.has(i);
   get('next').textContent=get('next').disabled?'Final stage complete':i===stages.length-1?'Complete final stage':'Complete & continue →';
   buttons.forEach((b,n)=>{if(n===i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');b.classList.toggle('done',completed.has(n));});
   try{localStorage.setItem(key,JSON.stringify({index:i,done:[...completed]}));}catch(_){}
   if(focus){get('stageTitle').tabIndex=-1;get('stageTitle').focus();}
 }
 get('prev').addEventListener('click',()=>go(i-1,true));get('next').addEventListener('click',()=>{completed.add(i);go(i+1,true);});
 go(i,false);
})();