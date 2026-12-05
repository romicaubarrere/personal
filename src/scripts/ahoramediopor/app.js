import { videos } from './videos.js';
import { euclid, modularInverse } from './notebook-math.mjs';
const tabs=[...document.querySelectorAll('[data-page]')];let currentPage=0;
function showPage(index,focus=false){currentPage=Math.max(0,Math.min(tabs.length-1,index));tabs.forEach((tab,i)=>{const active=i===currentPage;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;document.getElementById(tab.getAttribute('aria-controls')).hidden=!active;});document.getElementById('previous-page').disabled=currentPage===0;document.getElementById('next-page').disabled=currentPage===tabs.length-1;document.getElementById('page-indicator').textContent=tabs[currentPage].textContent+', páginas '+(currentPage*2+1)+' y '+(currentPage*2+2);document.getElementById('book').classList.remove('turning');requestAnimationFrame(()=>document.getElementById('book').classList.add('turning'));if(focus)tabs[currentPage].focus();}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>showPage(i));tab.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();showPage(e.key==='Home'?0:e.key==='End'?tabs.length-1:currentPage+(e.key==='ArrowRight'?1:-1),true);}});});document.getElementById('previous-page').addEventListener('click',()=>showPage(currentPage-1));document.getElementById('next-page').addEventListener('click',()=>showPage(currentPage+1));
const clockNumbers=document.getElementById('clock-numbers');for(let i=0;i<12;i++){const t=document.createElementNS('http://www.w3.org/2000/svg','text');const theta=i*Math.PI/6;t.setAttribute('x',120+81*Math.sin(theta));t.setAttribute('y',120-81*Math.cos(theta));t.setAttribute('class','clock-number');t.dataset.value=i;t.textContent=i;clockNumbers.append(t);}
function updateClock(){const hours=Number(document.getElementById('hours').value),total=10+hours,result=total%12;document.getElementById('hours-label').textContent=hours+(hours===1?' hora':' horas');document.getElementById('clock-hand').style.transform=`rotate(${total*30}deg)`;clockNumbers.querySelectorAll('text').forEach(t=>t.classList.toggle('active',Number(t.dataset.value)===result));document.getElementById('clock-result').textContent=`10 + ${hours} ≡ ${result} (mod 12)`;document.getElementById('clock-explanation').textContent=`${total} = 12 × ${Math.floor(total/12)} + ${result}. El resto es ${result}.`;document.getElementById('clock').setAttribute('aria-label',`Reloj de 12 horas: desde el 10, sumando ${hours}, termina en ${result}`);}
document.getElementById('hours').addEventListener('input',updateClock);updateClock();
function updateCoprimes(){const a=Number(document.getElementById('number-a').value),b=Number(document.getElementById('number-b').value),out=document.getElementById('coprime-result');if(!Number.isInteger(a)||!Number.isInteger(b)||a<2||a>50||b<2||b>50){out.textContent='Elegí dos enteros entre 2 y 50.';document.getElementById('coprime-explanation').textContent='';document.getElementById('divisors-a').replaceChildren();document.getElementById('divisors-b').replaceChildren();return;}const divisors=n=>Array.from({length:n},(_,i)=>i+1).filter(v=>n%v===0),da=divisors(a),db=divisors(b),common=da.filter(v=>db.includes(v));for(const [key,n,ds]of[['a',a,da],['b',b,db]]){document.getElementById('label-'+key).textContent=n;const el=document.getElementById('divisors-'+key);el.replaceChildren();ds.forEach(v=>{const span=document.createElement('span');span.className='tile'+(common.includes(v)?' shared':'');span.textContent=v;span.setAttribute('aria-label',String(v)+(common.includes(v)?', divisor común':''));el.append(span);});}out.textContent=common.length===1?'Sí, son coprimos.':'No son coprimos.';document.getElementById('coprime-explanation').textContent=common.length===1?'Solo comparten el 1.':'Comparten '+common.join(', ')+'. El mayor es '+common.at(-1)+'.';}
['number-a','number-b'].forEach(id=>document.getElementById(id).addEventListener('input',updateCoprimes));document.getElementById('example').addEventListener('click',()=>{document.getElementById('number-a').value=8;document.getElementById('number-b').value=12;updateCoprimes();});updateCoprimes();
const byId=id=>document.getElementById(id);
function updateGcd(){
 const a=Number(byId('gcd-a').value),b=Number(byId('gcd-b').value),res=euclid(a,b),list=byId('gcd-steps'),out=byId('gcd-result');
 list.replaceChildren();
 if(!res){out.textContent='Elegí dos enteros entre 1 y 100.';return;}
 for(const {a,b,q,r} of res.steps){const li=document.createElement('li');li.textContent=a+' = '+b+' × '+q+' + '+r;list.append(li);}
 out.textContent='MCD('+a+', '+b+') = '+res.gcd+'. '+(res.gcd===1?'Son coprimos.':'No son coprimos.');
}
for(const id of ['gcd-a','gcd-b'])byId(id).addEventListener('input',updateGcd);
byId('gcd-example').addEventListener('click',()=>{byId('gcd-a').value=8;byId('gcd-b').value=12;updateGcd();});updateGcd();
function updateInverse(){
 const a=Number(byId('inverse-a').value),m=Number(byId('inverse-m').value),range=byId('inverse-x'),out=byId('inverse-equation'),feedback=byId('inverse-feedback'),solution=byId('inverse-solution');
 solution.textContent='';
 const valid=Number.isInteger(a)&&Number.isInteger(m)&&a>=1&&a<=50&&m>=2&&m<=50;
 range.disabled=!valid;byId('inverse-reveal').disabled=!valid;
 if(!valid){out.textContent='Elegí enteros válidos.';feedback.textContent='a entre 1 y 50; módulo entre 2 y 50.';return;}
 range.max=String(m-1);const x=Number(range.value),r=a*x%m;
 byId('inverse-label').textContent=x;out.textContent=a+' × '+x+' ≡ '+r+' (mod '+m+')';
 feedback.textContent=r===1?'¡Encontraste el inverso!':modularInverse(a,m)===null?'No existe inverso: no son coprimos.':'El resto es '+r+'. Buscá que sea 1.';
}
for(const id of ['inverse-a','inverse-m','inverse-x'])byId(id).addEventListener('input',updateInverse);
byId('inverse-reveal').addEventListener('click',()=>{const a=Number(byId('inverse-a').value),m=Number(byId('inverse-m').value),x=modularInverse(a,m);byId('inverse-solution').textContent=x===null?'No existe un inverso para estos números.':'El inverso es '+x+': '+a+' × '+x+' = '+(a*x)+', con resto 1.';});updateInverse();
const storageKey='ahoramediopor:saved:v1';let saved=new Set();try{const stored=JSON.parse(localStorage.getItem(storageKey)||'[]');if(Array.isArray(stored))saved=new Set(stored.filter(id=>videos.some(v=>v.id===id)));}catch{}
let filter='all',query='',activeVideo=null,lastTrigger=null,lastVideoId=null;const grid=document.getElementById('videos'),dialog=document.getElementById('video-dialog'),normalise=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function externalLink(text,url){const a=document.createElement('a');a.textContent=text;a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',text+' (nueva pestaña)');return a;}
function toggleSaved(id){saved.has(id)?saved.delete(id):saved.add(id);try{localStorage.setItem(storageKey,JSON.stringify([...saved]));}catch{}render();if(activeVideo)document.getElementById('dialog-save').textContent=saved.has(activeVideo.id)?'Quitar de «Para después»':'Guardar para después';}
let releasePlayer=()=>{};
function mountPlayer(video){
 releasePlayer();
 const player=document.createElement('video');
 player.controls=true;
 player.playsInline=true;
 player.preload='none';
 player.setAttribute('aria-label',video.title);
 player.setAttribute('aria-describedby','player-status');
 if(video.image)player.poster=video.image;
 const status=byId('player-status'),retry=byId('player-retry');
 let timer=null,disposed=false;
 const clear=()=>{clearTimeout(timer);timer=null;};
 const ready=()=>{clear();status.textContent='';retry.hidden=true;};
 const failed=()=>{clear();status.textContent='No se pudo cargar el video. Probá de nuevo o usá «Abrir video».';retry.hidden=false;};
 const waiting=()=>{
  clear();status.textContent='Cargando el video…';
  timer=setTimeout(()=>{
   if(disposed)return;
   status.textContent='El video está tardando en cargar. Podés volver a intentar o usar «Abrir video».';
   retry.hidden=false;
  },12000);
 };
 player.addEventListener('waiting',waiting);
 player.addEventListener('playing',ready);
 player.addEventListener('canplay',ready);
 player.addEventListener('pause',clear);
 player.addEventListener('error',failed);
 retry.onclick=()=>{waiting();player.load();player.play().catch(()=>{if(!disposed)failed();});};
 status.textContent='Tocá reproducir para ver el video.';
 retry.hidden=true;
 player.src=video.file;
 byId('video-file').href=video.file;
 byId('player').replaceChildren(player);
 releasePlayer=()=>{
  disposed=true;clear();retry.onclick=null;
  player.removeEventListener('waiting',waiting);
  player.removeEventListener('playing',ready);
  player.removeEventListener('canplay',ready);
  player.removeEventListener('pause',clear);
  player.removeEventListener('error',failed);
  player.pause();player.removeAttribute('src');player.load();player.remove();
  status.textContent='';retry.hidden=true;
 };
}
function openVideo(video,trigger){activeVideo=video;lastTrigger=trigger;lastVideoId=video.id;mountPlayer(video);document.getElementById('dialog-title').textContent=video.title;document.getElementById('dialog-date').textContent=video.date;document.getElementById('dialog-description').textContent=video.description;document.getElementById('youtube-original').href='https://www.youtube.com/shorts/'+video.id;document.getElementById('dialog-save').textContent=saved.has(video.id)?'Quitar de «Para después»':'Guardar para después';document.getElementById('dialog-sources').replaceChildren(...video.sources.map(([name,url])=>externalLink(name,url)));dialog.querySelector('details').open=false;dialog.showModal();document.body.style.overflow='hidden';dialog.querySelector('.dialog-close').focus();}
function render(){const matching=videos.filter(v=>(filter==='all'||saved.has(v.id))&&normalise(v.title+' '+v.tag+' '+v.description).includes(normalise(query.trim())));grid.replaceChildren();matching.forEach((v,i)=>{const article=document.createElement('article');article.className='news-paper';article.style.setProperty('--tilt',[-1.4,1.2,-.6,1.8,-1.1,.7][i%6]+'deg');const preview=document.createElement('button');preview.type='button';preview.className='video-preview';preview.dataset.videoId=v.id;preview.setAttribute('aria-label','Reproducir acá: '+v.title);preview.addEventListener('click',()=>openVideo(v,preview));if(v.image){const img=document.createElement('img');img.src=v.image;img.alt='';img.loading='lazy';preview.append(img);}else{preview.style.background=v.color;const doodle=document.createElement('span');doodle.className='preview-doodle';doodle.textContent=v.mark;preview.append(doodle);}const play=document.createElement('span');play.className='play-circle';play.textContent='▶';play.setAttribute('aria-hidden','true');preview.append(play);const date=document.createElement('time');date.dateTime=v.date.startsWith('03')?'2026-12-03':'2026-12-04';date.textContent=v.date;const title=document.createElement('h3');title.textContent=v.title;const actions=document.createElement('div');actions.className='paper-actions';const watch=document.createElement('button');watch.type='button';watch.className='watch-button';watch.textContent='Ver acá';watch.addEventListener('click',()=>openVideo(v,watch));const save=document.createElement('button');save.type='button';save.className='save-button';save.setAttribute('aria-pressed',String(saved.has(v.id)));save.setAttribute('aria-label',(saved.has(v.id)?'Quitar de guardados: ':'Guardar para después: ')+v.title);const icon=document.createElement('span');icon.className='bookmark-icon';icon.setAttribute('aria-hidden','true');save.append(icon,document.createTextNode(saved.has(v.id)?'Guardado':'Para después'));save.addEventListener('click',()=>{toggleSaved(v.id);grid.querySelectorAll('.save-button')[i]?.focus();});actions.append(watch,save);article.append(preview,date,title,actions);grid.append(article);});document.getElementById('saved-count').textContent=saved.size;document.getElementById('result-count').textContent=matching.length+(matching.length===1?' video':' videos');const empty=document.getElementById('empty');empty.hidden=matching.length!==0;empty.textContent=filter==='saved'&&!saved.size?'Todavía no guardaste videos. Usá «Para después» en cualquiera del tablón.':'No encontré esa búsqueda. Probá con «WhatsApp» o borrá el filtro.';}
document.getElementById('search').addEventListener('input',e=>{query=e.target.value;render();});document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));render();}));document.getElementById('reset-saved').addEventListener('click',()=>{saved.clear();try{localStorage.removeItem(storageKey);}catch{}render();});document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});dialog.addEventListener('close',()=>{releasePlayer();document.getElementById('player').replaceChildren();document.body.style.overflow='';activeVideo=null;if(lastTrigger?.isConnected)lastTrigger.focus();else if(lastVideoId){const replacement=[...grid.querySelectorAll('[data-video-id]')].find(b=>b.dataset.videoId===lastVideoId);(replacement||document.getElementById('search')).focus();}});document.getElementById('dialog-save').addEventListener('click',()=>{if(activeVideo)toggleSaved(activeVideo.id);});render();
