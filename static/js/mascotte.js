/* MaBémat - easter egg de l'accueil : cliquer sur la mascotte du hero.
   À chaque ouverture de la page, une surprise est tirée au sort, jamais deux fois de suite la même.
   Elle ne se voit qu'au clic :
     1. impatience   un petit saut au premier clic ; au septième de suite, elle boude
     2. copine       la bulle citron se réveille et la porte sur sa tête
     3. bulles       les bulles de niveau tombent, on peut les lancer (un simple clic ouvre toujours la page)
     4. saison       bonnet, oreiller ou lunettes de soleil, seulement aux périodes concernées
     5. cache-cache  elle se cache ailleurs sur la page
   La saison suit la mascotte du bas de page, donc data/periodes.toml.
   Pour en voir une en particulier : ajouter #oeuf-1 ... #oeuf-5 à l'adresse
   (ou #oeuf-hiver, #oeuf-vacances, #oeuf-juin), puis recharger la page.
   Dessins : partials/mascotte-accueil.html. Styles : fin de assets/css/accueil.css. */
(() => {
'use strict';
const masc=document.querySelector('.ac-blob-mascotte'),scene=document.querySelector('.page-home');
const lilas=masc&&masc.querySelector('.ee-lilas');
if(!lilas||!scene||!lilas.animate)return;
const calme=matchMedia('(prefers-reduced-motion: reduce)');
const attendre=ms=>new Promise(r=>setTimeout(r,ms));
const T=(...l)=>l.map(t=>({transform:t}));
const bouger=(el,images,ms,o={})=>calme.matches?null:el.animate(images,{duration:ms,easing:'ease-in-out',...o});
let n=0,occupee=false,retour,oubli,saison=null;

function confettis(boite){
 if(calme.matches)return;
 const c=['#FF70D2','#395AFA','#FF7714','#46022F','#C8BBFB'];
 for(let i=0;i<26;i++){const p=document.createElement('span');p.className='ee-conf';p.style.background=c[i%5];boite.append(p);
  const x=(Math.random()-.5)*340,h=60+Math.random()*110;
  p.animate([{transform:'translate(0,0)',opacity:1,easing:'cubic-bezier(.2,.7,.4,1)'},{transform:`translate(${x*.7}px,${-h}px) rotate(${x*2}deg)`,opacity:1,offset:.4,easing:'ease-in'},{transform:`translate(${x}px,130px) rotate(${x*5}deg)`,opacity:0}],{duration:1500+Math.random()*700,fill:'forwards'}).onfinish=()=>p.remove()}
}
const A={
 saut:()=>bouger(lilas,T('none','scale(1.08,.88)','translateY(-20px) scale(.96,1.06)','scale(1.06,.92)','none'),600),
 gonfle:()=>bouger(lilas,T('none','scale(1.14)','scale(1.08)','none'),1100),
 baille:()=>bouger(lilas,T('none','scale(.97,1.1)','scale(.97,1.1)','none'),1600),
 non:()=>bouger(lilas,T('none','translateX(-7px)','translateX(7px)','translateX(-6px)','translateX(6px)','none'),600)
};
/* 1 : elle boude */
async function bouder(){
 occupee=true;const m=lilas;
 const tourner=async h=>{bouger(m,T('none','scaleX(0)'),180);await attendre(170);m.dataset.humeur=h;bouger(m,T('scaleX(0)','none'),180)};
 await tourner('dos');await attendre(600);
 bouger(m,T('none','translateY(-5px) scale(1.04)','none'),420);await attendre(2200);
 await tourner('louche');await attendre(900);
 await tourner('dos');await attendre(1100);
 await tourner('rit');await attendre(300);
 bouger(m,T('none','translateY(-12px)','none'),420);await attendre(1000);
 m.dataset.humeur='calme';n=0;occupee=false;
}
/* 2 : la bulle citron se réveille */
async function secret(){
 occupee=true;const b=masc,l=lilas,haut=-(b.offsetHeight/2+l.clientHeight*.32),perchee=`translateY(${haut}px) scale(.78)`;
 l.dataset.humeur='etonnee';await attendre(350);
 b.classList.add('est-eveillee');
 bouger(l,T('none','scale(1.12,.8)',`translateY(${haut*1.25}px) scale(.76,.9)`,perchee),750);
 l.style.transform=perchee;await attendre(1300);
 b.classList.add('est-ravie');l.dataset.humeur='rit';confettis(b);
 bouger(b,T('none','scale(1.08,.92)','translateY(-16px) scale(.97,1.05)','scale(1.06,.94)','none'),620,{iterations:3});
 await attendre(2900);b.classList.remove('est-ravie');await attendre(650);
 bouger(l,T(perchee,`translateY(${haut*1.2}px) scale(.8)`,'scale(1.1,.86)','none'),650);
 l.style.transform='';await attendre(650);
 b.classList.remove('est-eveillee');l.dataset.humeur='cligne';await attendre(250);
 l.dataset.humeur='calme';n=0;occupee=false;
}
const impatience=[['rit',750,A.saut],['cligne',220],['etonnee',1200,A.gonfle],['louche',1100],['baille',1700,A.baille],['louche',1200,A.non],bouder];
function suite(){
 if(occupee)return;clearTimeout(retour);clearTimeout(oubli);
 [masc,lilas].forEach(e=>e.getAnimations().forEach(a=>a instanceof CSSTransition||a.cancel()));
 const e=impatience[n++],l=lilas;
 if(typeof e==='function')return e();
 l.dataset.humeur=e[0];e[2]&&e[2]();
 retour=setTimeout(()=>l.dataset.humeur='calme',e[1]);
 oubli=setTimeout(()=>n=0,6000);
}
/* 3 : bulles molles */
function molles(){
 if(occupee)return;
 if(calme.matches){lilas.dataset.humeur='rit';setTimeout(()=>lilas.dataset.humeur='calme',1500);return}
 occupee=true;lilas.dataset.humeur='rit';
 const zone=scene.querySelector('.ac-blobs'),cadreHero=scene.querySelector('.ac-hero'),S=scene.getBoundingClientRect(),H=cadreHero.getBoundingClientRect();
 const W=S.width,sol=H.bottom-S.top,els=[...zone.children],depart=performance.now();
 const c=els.map(el=>{const x0=el.offsetLeft+el.offsetWidth/2,y0=el.offsetTop+el.offsetHeight/2;
  return{el,x0,y0,x:x0,y:y0,vx:(Math.random()-.5)*700,vy:-500-Math.random()*450,a:0,va:0,rx:el.offsetWidth/2,ry:el.offsetHeight/2,r:(el.offsetWidth+el.offsetHeight)/4.3}});
 zone.classList.add('ac-molles');
 let cadre=0,prise=null,dernier=depart,activite=depart,bouge=false;
 const pt=e=>{const s=scene.getBoundingClientRect();return[e.clientX-s.left,e.clientY-s.top]};
 const bas=e=>{const k=c.find(k=>k.el.contains(e.target));if(!k)return;e.preventDefault();const[x,y]=pt(e);prise={k,dx:x-k.x,dy:y-k.y,x,y,x0:x,y0:y,t:e.timeStamp};bouge=false;k.vx=k.vy=0;activite=performance.now()};
 const mv=e=>{if(!prise)return;const[x,y]=pt(e),dt=Math.max(8,e.timeStamp-prise.t)/1000,k=prise.k;if(Math.hypot(x-prise.x0,y-prise.y0)>6)bouge=true;
  k.vx=.6*k.vx+.4*(x-prise.x)/dt;k.vy=.6*k.vy+.4*(y-prise.y)/dt;prise.x=x;prise.y=y;prise.t=e.timeStamp;activite=performance.now()};
 const ht=()=>{if(!prise)return;const m=prise.k.el===masc&&!bouge;prise=null;if(m&&performance.now()-depart>900)ranger()};
 /* Une bulle lancée n'ouvre pas la page du niveau ; un simple clic dessus, si */
 const clic=e=>{if(bouge){e.preventDefault();e.stopPropagation();bouge=false}},glisse=e=>e.preventDefault();
 zone.addEventListener('click',clic,true);zone.addEventListener('dragstart',glisse);addEventListener('resize',ranger);
 zone.addEventListener('pointerdown',bas);addEventListener('pointermove',mv);addEventListener('pointerup',ht);addEventListener('pointercancel',ht);
 function finir(){setTimeout(()=>zone.removeEventListener('click',clic,true),50);zone.removeEventListener('dragstart',glisse);removeEventListener('resize',ranger);cancelAnimationFrame(cadre);zone.removeEventListener('pointerdown',bas);removeEventListener('pointermove',mv);removeEventListener('pointerup',ht);removeEventListener('pointercancel',ht)}
  function ranger(){finir();const l=lilas;zone.classList.add('ac-rangees');zone.classList.remove('ac-molles');zone.offsetWidth;els.forEach(e=>e.style.transform='none');
  setTimeout(()=>{zone.classList.remove('ac-rangees');els.forEach(e=>e.style.transform='');l.dataset.humeur='calme';occupee=false},950)}
 function pas(t){
  let dt=Math.min(.032,(t-dernier)/1000);dernier=t;
  for(let s=0;s<3;s++){const h=dt/3;
   for(const k of c){
    if(prise&&prise.k===k){k.x=prise.x-prise.dx;k.y=prise.y-prise.dy}
    else{k.vy+=2000*h;k.vx*=1-.25*h;k.x+=k.vx*h;k.y+=k.vy*h}
    if(k.y+k.ry>sol){k.y=sol-k.ry;if(k.vy>0)k.vy*=-.62;if(Math.abs(k.vy)<40)k.vy=0;k.vx*=1-1.5*h}
    if(k.y-k.ry<0){k.y=k.ry;if(k.vy<0)k.vy*=-.6}
    if(k.x-k.rx<0){k.x=k.rx;k.vx=Math.abs(k.vx)*.7}
    if(k.x+k.rx>W){k.x=W-k.rx;k.vx=-Math.abs(k.vx)*.7}
    k.va+=(k.vx*.05-k.a)*30*h-k.va*5*h;k.a+=k.va*h;
   }
   for(let i=0;i<c.length;i++)for(let j=i+1;j<c.length;j++){const p=c[i],q=c[j],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1,e=p.r+q.r-d;if(e<=0)continue;
    const nx=dx/d,ny=dy/d,fp=prise&&prise.k===p?0:prise&&prise.k===q?1:.5;p.x-=nx*e*fp;p.y-=ny*e*fp;q.x+=nx*e*(1-fp);q.y+=ny*e*(1-fp);
    const v=(q.vx-p.vx)*nx+(q.vy-p.vy)*ny;if(v<0){const im=-1.55*v;p.vx-=im*nx*fp;p.vy-=im*ny*fp;q.vx+=im*nx*(1-fp);q.vy+=im*ny*(1-fp)}}
  }
  for(const k of c)k.el.style.transform=`translate(${(k.x-k.x0).toFixed(1)}px,${(k.y-k.y0).toFixed(1)}px) rotate(${k.a.toFixed(1)}deg)`;
  if(!prise&&t-activite>12000)return ranger();
  cadre=requestAnimationFrame(pas);
 }
 cadre=requestAnimationFrame(pas);
}
/* 4 : surprise selon la date */
async function date(){
 if(occupee)return;occupee=true;const l=lilas,s=saison,hero=scene.querySelector('.ac-hero');
 l.dataset.acc=s;l.dataset.humeur=s==='vacances'?'dort':s==='juin'?'fraiche':'rit';
 const acc=l.querySelector('.acc-'+s);
 bouger(acc,s==='vacances'?[{opacity:0},{opacity:1}]:[{transform:'translateY(-60px)',opacity:0},{transform:'translateY(4px)',opacity:1,offset:.7},{transform:'none',opacity:1}],550);
 bouger(l,T('none','scale(1.08,.9)','none'),500,{delay:350});
 if(!calme.matches&&s==='hiver')for(let i=0;i<70;i++){const f=document.createElement('i');f.className='ee-flocon';const t=5+Math.random()*9;f.style.cssText=`width:${t}px;height:${t}px;left:${Math.random()*100}%;top:-20px`;scene.append(f);
  f.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${(Math.random()-.5)*140}px,${hero.offsetHeight}px)`,opacity:.9,offset:.92},{transform:`translate(0,${hero.offsetHeight+10}px)`,opacity:0}],{duration:2600+Math.random()*2200,delay:Math.random()*1800,fill:'both'}).onfinish=()=>f.remove()}
 if(!calme.matches&&s==='vacances')for(let i=0;i<4;i++){const z=document.createElement('span');z.className='ee-zz';z.textContent='z';z.style.cssText='left:68%;top:8%';masc.append(z);
  z.animate([{transform:'translate(0,0) scale(.5)',opacity:0},{opacity:1,offset:.25},{transform:'translate(34px,-70px) scale(1.3) rotate(14deg)',opacity:0}],{duration:1900,delay:500+i*900,fill:'both'}).onfinish=()=>z.remove()}
 if(s==='juin'){bouger(l,T('none','rotate(-8deg) translateY(-3px)','none','rotate(8deg) translateY(-3px)','none'),800,{delay:900,iterations:4})}
 await attendre(5200);
 if(acc.animate&&!calme.matches)await acc.animate([{opacity:1},{opacity:0}],{duration:250}).finished.catch(()=>{});
 delete l.dataset.acc;l.dataset.humeur='calme';occupee=false;
}
/* 5 : cache-cache */
let derniere=-1;
async function cache(){
 if(occupee){bouger(masc,T('none','rotate(-4deg)','rotate(4deg)','none'),350);return}
 occupee=true;const l=lilas,ici=scene,m=masc;ici.classList.add('ac-cache');
 l.dataset.humeur='rit';bouger(l,T('none','scale(1.12,.8)','translateY(-60px) scale(.5)','translateY(-60px) scale(0)'),520);
 await attendre(calme.matches?0:500);l.style.visibility='hidden';
 const S=ici.getBoundingClientRect(),pos=e=>{const r=e.getBoundingClientRect();return{x:r.left-S.left,y:r.top-S.top,w:r.width,h:r.height}};
 const w=Math.max(56,l.clientWidth),b=[...ici.querySelectorAll('.ac-blob')],d=[...ici.querySelectorAll('.ac-bande')];
 const v=pos(b[3]),s6=pos(d[0]),s3=pos(d[1]),u=pos(b[0]);
 /* x, y, rotation : elle dépasse toujours d'environ la moitié */
 const lieux=[[v.x+v.w*.42-w/2,v.y-w*.5,0],[s6.x+s6.w*.72,s6.y-w*.5,0],[S.width-w*.55,pos(b[4]).y+v.h*1.1,-90],[u.x+u.w*.4-w/2,u.y-w*.5,-8]];
 let i;do i=Math.floor(Math.random()*lieux.length);while(i===derniere);derniere=i;
 const[x,y,a]=lieux[i],p=document.createElement('button');p.type='button';p.className='ee-cachee';p.setAttribute('aria-label','Trouvée !');
 p.style.cssText=`width:${w}px;left:${x}px;top:${y}px;transform:rotate(${a}deg)`;
 const k=l.cloneNode(true);k.style.visibility='';k.getAnimations().forEach(z=>z.cancel());k.removeAttribute('class');k.setAttribute('class','ee-lilas');k.dataset.humeur='calme';p.append(k);ici.append(p);
 await attendre(400);
 bouger(k,T('translateY(60%)','translateY(0)'),500);
 const signe=setInterval(()=>{bouger(k,T('none','translateY(35%)','none'),900)},3500);
 let fini=false;
 async function rentrer(trouvee){
  if(fini)return;fini=true;clearInterval(signe);
  if(trouvee){k.dataset.humeur='rit';p.style.zIndex=5;confettis(p);bouger(k,T('none','translateY(-26px) scale(1.15)','none'),500,{iterations:2});await attendre(1300)}
  bouger(k,T('none','scale(0)'),250);await attendre(230);p.remove();ici.classList.remove('ac-cache');
  l.style.visibility='';l.dataset.humeur=trouvee?'rit':'baille';bouger(l,T('scale(0)','scale(1.15)','none'),450);
  await attendre(1300);l.dataset.humeur='calme';occupee=false;
 }
 p.addEventListener('click',()=>rentrer(true));setTimeout(()=>rentrer(false),20000);
}

/* ── Tirage au sort ── */
const surprises={1:suite,2:()=>{if(!occupee)secret()},3:molles,4:date,5:cache};
const pied=document.querySelector('.mb-footer-mascotte:not([hidden])'),humeur=pied&&pied.dataset.mascotte,mois=new Date().getMonth()+1;
saison=humeur==='endormie'?'vacances':humeur==='bonnet'?'hiver':mois===6||mois===7?'juin':null;
let choix;
const force=/^#oeuf-(\d|hiver|vacances|juin)$/.exec(location.hash);
if(force&&surprises[force[1]]){choix=force[1];if(choix==='4'&&!saison)saison='hiver'}
else if(force&&!/\d/.test(force[1])){saison=force[1];choix='4'}
else{
 let avant=null;try{avant=localStorage.getItem('mabemat-oeuf')}catch(e){/* navigation privée */}
 const possibles=Object.keys(surprises).filter(k=>k!==avant&&(k!=='4'||saison));
 choix=possibles[Math.floor(Math.random()*possibles.length)];
 try{localStorage.setItem('mabemat-oeuf',choix)}catch(e){/* navigation privée */}
}
masc.addEventListener('click',()=>surprises[choix]());
})();
