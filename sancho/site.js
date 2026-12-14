{
const rail=document.getElementById('rail');
if(rail){const tabs=[...document.querySelectorAll('#etabs button')];let cur=0;
const mark=i=>tabs.forEach((t,j)=>t.setAttribute('aria-selected',j===i?'true':'false'));
const go=i=>{cur=(i+rail.children.length)%rail.children.length;rail.children[cur].scrollIntoView({block:'nearest',inline:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});mark(cur)};
tabs.forEach(t=>t.addEventListener('click',()=>go(+t.dataset.i)));
const p=document.getElementById('prev'),n=document.getElementById('next');if(p)p.addEventListener('click',()=>go(cur-1));if(n)n.addEventListener('click',()=>go(cur+1));
rail.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(cur+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(cur-1)}});
let st;rail.addEventListener('scroll',()=>{clearTimeout(st);st=setTimeout(()=>{cur=Math.min(rail.children.length-1,Math.round(rail.scrollLeft/(rail.clientWidth+24)));mark(cur)},90)});}
const b=document.getElementById('copier'),e=document.getElementById('etat'),t=document.getElementById('mot');
if(b)b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(t.value);e.textContent='Message copié. Colle-le dans ton mail ou ton SMS.'}catch(_){t.focus();t.select();e.textContent='Le texte est sélectionné : fais Ctrl+C, ou Copier sur téléphone.'}});
const f=document.getElementById('form');
if(f)f.addEventListener('submit',ev=>{ev.preventDefault();const s=document.getElementById('f-etat');const manque=[...f.querySelectorAll('[required]')].filter(x=>!x.value.trim()||(x.type==='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x.value)));
manque.forEach(x=>x.setAttribute('aria-invalid','true'));f.querySelectorAll('[required]').forEach(x=>{if(!manque.includes(x))x.removeAttribute('aria-invalid')});
if(manque.length){s.className='';s.textContent='Il manque : '+manque.map(x=>f.querySelector('label[for="'+x.id+'"]').textContent.toLowerCase()).join(', ')+'.';manque[0].focus();return}
s.className='ok-envoi';s.textContent='Merci. Dans cette version d\'essai, le message n\'est pas encore envoyé.'});
}
{const f=document.getElementById('lefilm');
if(f){const li=[...f.querySelectorAll('.etapes li')],D=5000,calme=matchMedia('(prefers-reduced-motion:reduce)').matches;let s=0,t=null,pause=calme;
const b=document.getElementById('lecture');f.style.setProperty('--duree',D/1000+'s');
const AS=['Mois','Planning technicien','Planning technicien','Personnel'],sp=[...f.querySelectorAll('aside span')];
const voir=i=>{s=(i+4)%4;f.dataset.s=s;sp.forEach(x=>x.classList.toggle('on',x.textContent===AS[s]));li.forEach((l,j)=>{l.classList.remove('on');void l.offsetWidth;if(j===s)l.classList.add('on')})};
const lancer=()=>{clearInterval(t);if(!pause)t=setInterval(()=>voir(s+1),D)};
const etat=()=>{f.classList.toggle('pause',pause);b.textContent=pause?'Lire':'Mettre en pause';b.setAttribute('aria-pressed',pause?'true':'false')};
li.forEach((l,j)=>l.querySelector('button').addEventListener('click',()=>{voir(j);lancer()}));
b.addEventListener('click',()=>{pause=!pause;etat();lancer()});
etat();lancer();}}

{const b=document.querySelector('.menu-b'),h=document.querySelector('header.nav');
if(b&&h){const f=o=>{if(o)h.style.setProperty('--nav-bas',Math.round(h.getBoundingClientRect().bottom)+'px');h.classList.toggle('ouvert',o);b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'Fermer':'Menu';document.body.style.overflow=o?'hidden':''};
b.addEventListener('click',()=>f(!h.classList.contains('ouvert')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&h.classList.contains('ouvert')){f(false);b.focus()}});
h.querySelectorAll('a.l').forEach(a=>a.addEventListener('click',()=>f(false)));}}

{const T=[100,115,130],b=document.querySelector('.aa-b'),z=document.querySelectorAll('main,footer'),lire=()=>{let v=100;try{v=+localStorage.getItem('sancho-site-taille')}catch(e){}return T.indexOf(v)<0?100:v},
poser=v=>{z.forEach(x=>x.style.zoom=v===100?'':v/100);if(b)b.textContent=v===100?'Aa':'Aa '+v+' %'};poser(lire());
if(b)b.addEventListener('click',()=>{const v=T[(T.indexOf(lire())+1)%T.length];try{localStorage.setItem('sancho-site-taille',String(v))}catch(e){}poser(v)});}
