{
document.documentElement.classList.add('js');
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const espera=t=>new Promise(r=>setTimeout(r,t)),azar=(a,b)=>a+Math.random()*(b-a);

/* ---- se mueve solo lo que se ve ---- */
const vis=new IntersectionObserver(l=>l.forEach(e=>{e.target.classList.toggle('quieta',!e.isIntersecting);e.target.visto=e.isIntersecting}),{rootMargin:'120px'});
$$('.cima,.tramo,.valle').forEach(e=>vis.observe(e));
/* estrellas */
$$('.cielo').forEach(p=>{for(let i=0;i<70;i++){const e=document.createElement('i'),lx=azar(0,100),ty=Math.pow(Math.random(),.8)*100;if(lx>27&&lx<73&&ty<32)continue;e.style.cssText=`--l:${lx}%;--t:${ty}%;--w:${azar(2,4.4)}px;--d:${azar(1.6,5)}s;--e:${-azar(0,5)}s`;p.append(e)}});

/* ---- dibujar un carácter con los trazos de la app ---- */
const HAO={"s":["M 330 202 Q 361 175 399 134 Q 415 119 424 118 Q 433 118 439 128 Q 446 138 442 170 Q 435 206 361 247 L 319 270 Q 292 286 258 304 Q 237 314 240 335 Q 261 393 281 453 L 293 492 Q 317 568 337 644 Q 347 690 366 715 Q 379 737 373 750 Q 360 769 313 797 Q 294 810 276 801 Q 263 794 273 778 Q 303 733 247 486 L 236 442 Q 218 373 195 336 Q 185 314 206 296 Q 254 268 294 233 L 330 202 Z","M 294 233 Q 287 226 281 217 Q 250 180 196 143 Q 183 134 165 124 Q 149 114 133 104 Q 120 95 131 92 Q 212 86 327 199 Q 328 200 330 202 L 361 247 Q 406 322 421 385 Q 449 488 463 510 Q 473 526 458 537 Q 416 576 387 569 Q 374 565 378 550 Q 387 531 387 507 L 385 481 Q 384 469 382 455 Q 375 376 319 270 L 294 233 Z","M 387 507 Q 341 501 293 492 L 247 486 Q 183 479 115 468 Q 94 465 61 471 Q 48 471 45 462 Q 41 450 49 441 Q 68 422 96 400 Q 106 396 118 402 Q 190 436 236 442 L 281 453 Q 320 463 362 474 Q 372 478 385 481 C 414 489 417 511 387 507 Z","M 671 521 Q 788 635 822 648 Q 843 655 835 672 Q 831 688 760 725 Q 739 735 716 725 Q 661 703 575 676 Q 553 669 498 669 Q 473 669 482 648 Q 491 635 511 623 Q 544 605 578 627 Q 597 636 691 676 Q 706 682 719 673 Q 732 664 726 649 Q 693 595 655 531 C 640 505 649 500 671 521 Z","M 717 430 Q 702 497 671 521 L 655 531 Q 648 535 640 538 Q 618 547 608 540 Q 595 533 608 519 Q 645 491 653 444 Q 656 434 659 421 L 668 384 Q 701 204 658 103 Q 643 76 607 83 Q 576 89 548 94 Q 536 97 542 85 Q 546 78 564 65 Q 604 31 618 5 Q 628 -14 645 -11 Q 660 -10 687 17 Q 775 107 726 391 L 717 430 Z","M 726 391 Q 783 397 947 397 Q 966 398 971 406 Q 977 416 960 430 Q 909 467 848 454 Q 793 445 717 430 L 659 421 Q 562 409 452 393 Q 431 392 447 375 Q 460 362 478 357 Q 497 351 514 356 Q 586 375 668 384 L 726 391 Z"],"m":[[[282,788],[307,769],[327,733],[264,465],[216,321],[235,298],[386,194],[411,166],[424,133]],[[390,556],[417,530],[424,516],[422,504],[387,361],[338,255],[304,207],[260,165],[206,127],[137,97]],[[59,457],[107,434],[373,491],[380,501]],[[493,656],[517,646],[550,644],[680,692],[706,699],[743,696],[771,669],[765,657],[677,546],[674,535],[663,536]],[[613,530],[637,519],[659,499],[674,474],[687,432],[711,289],[709,166],[692,92],[672,59],[648,41],[551,85]],[[449,384],[504,377],[860,427],[906,426],[960,412]]]};
let ids=0;
const monta=(svg,D)=>{const n=ids++;svg.innerHTML='<g transform="matrix(1 0 0 -1 0 900)">'+D.s.map((p,i)=>`<path d="${p}" fill="#EFDACE"/><clipPath id="c${n}-${i}"><path d="${p}"/></clipPath><path class="tz" clip-path="url(#c${n}-${i})" d="M${D.m[i].map(q=>q.join(' ')).join('L')}" fill="none" stroke="#3A2620" stroke-width="150" stroke-linecap="round" stroke-linejoin="round"/>`).join('')+'</g>';
  return $$('.tz',svg).map(p=>{p.L=p.getTotalLength()+160;p.style.strokeDasharray=p.L+' '+p.L;p.borra=()=>{p.hecho=false;p.style.strokeDashoffset=p.L;p.style.visibility='hidden'};p.borra();
    p.pinta=(ms=330,color='#3A2620')=>new Promise(ok=>{p.style.stroke=color;p.style.visibility='visible';p.hecho=true;const fin=()=>{p.style.strokeDashoffset=0;ok()};quieto?fin():p.animate([{strokeDashoffset:p.L},{strokeDashoffset:0}],{duration:ms,easing:'ease-in-out'}).onfinish=fin});return p})};
/* 女 + 子 = 好 */
$$('[data-hao]').forEach(box=>{const tz=monta($('svg',box),HAO),res=$('.res',box),tx=JSON.parse(box.dataset.hao),rads=$$('.rad',box),hecho=new Set();let cola=Promise.resolve(),vez=0;
  const borra=()=>{vez++;hecho.clear();rads.forEach(r=>r.classList.remove('on'));tz.forEach(p=>p.borra());res.innerHTML=tx.toca};
  rads.forEach(r=>r.onclick=()=>{const k=+r.dataset.r;if(hecho.has(k))return;hecho.add(k);r.classList.add('on');const v=vez;
    res.innerHTML=hecho.size>1?tx.js_y:k?tx.js_zi:tx.js_nv;
    cola=cola.then(async()=>{for(const p of tz.slice(k*3,k*3+3)){if(v!==vez)return;await p.pinta();await espera(60)}
      if(v===vez&&tz.every(p=>p.hecho)){res.innerHTML=`<span class="g"><span class="t3">${tx.js_fin}</span>, ${tx.js_bueno}</span><br><button type="button" class="otra">${tx.js_otra}</button>`;$('button',res).onclick=borra}})})});
/* ---- el camino y la profundidad ---- */
const cam=$('.camino'),ruta=$('.ruta'),[halo,puntos,hecho]=ruta.children,cab=$('.cab'),meds=$$('.med'),valle=$('.valle');
let largo=0,N=500,tabla=[],hitos=[],l=0,sy=scrollY,viva=false;
const traza=()=>{const C=cam.getBoundingClientRect(),w=C.width,movil=innerWidth<=760,pos=e=>{const r=e.getBoundingClientRect();return[r.left-C.left+r.width/2,r.top-C.top+r.height/2]},H=$$('.cima .wp').map(pos),M=$$('.med b').map(pos),G=pos($('.valle .wp'));
  let d=`M${H[0]}`;const s=(a,b,t=.5)=>{const dy=b[1]-a[1];d+=`C${a[0]} ${a[1]+dy*t} ${b[0]} ${b[1]-dy*t} ${b}`};
  for(let i=1;i<H.length;i++)s(H[i-1],H[i],.42);s(H[H.length-1],M[0]);
  const P=[...M,G];for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i];
    if(movil){const x=i%2?w-15:15;d+=`C${a[0]} ${a[1]+70} ${x} ${a[1]+40} ${x} ${a[1]+150}L${x} ${b[1]-150}C${x} ${b[1]-40} ${b[0]} ${b[1]-90} ${b}`}
    else if(i===P.length-1){const x=w-Math.max(30,(w-1200)/4);d+=`C${a[0]+190} ${a[1]+10} ${x} ${a[1]+90} ${x} ${a[1]+430}L${x} ${b[1]-520}C${x} ${b[1]-170} ${b[0]} ${b[1]-230} ${b}`}
    else s(a,b)}
  [halo,puntos,hecho].forEach(p=>p.setAttribute('d',d));largo=hecho.getTotalLength();tabla=[];for(let i=0;i<=N;i++){const q=hecho.getPointAtLength(largo*i/N);tabla.push([q.x,q.y])}
  hitos=M.map(m=>{let k=0,mejor=1e9;tabla.forEach((q,i)=>{const e=Math.hypot(q[0]-m[0],q[1]-m[1]);if(e<mejor){mejor=e;k=i}});return largo*k/N});
  capas=$$('[data-p]').map(e=>{const m=e.closest('.cima,.tramo,.valle'),q=m.getBoundingClientRect();return{e,m,p:+e.dataset.p,c:m.matches('.cima')?null:q.top-C.top+(e.offsetTop||0)+e.offsetHeight/2}});
  l=meta();pinta();despierta()};
let capas=[];
const meta=()=>{const fin=Math.max(0,Math.min(1,1-(document.documentElement.scrollHeight-innerHeight-scrollY)/600)),y=scrollY-cam.offsetTop+innerHeight*(.62+.36*fin);let i=tabla.findIndex(q=>q[1]>y);if(i<0)i=N;return Math.max(largo*i/N,innerWidth<=760?44:130)};
const pinta=()=>{if(!largo)return;
  hecho.style.strokeDasharray=halo.style.strokeDasharray=l+' '+(largo+9);
  meds.forEach((m,j)=>m.classList.toggle('on',l>hitos[j]-30));valle.classList.toggle('llega',l>largo*.985);
  if(quieto)return;for(const c of capas){if(!c.m.visto)continue;let t=c.c===null?sy*c.p:(sy+innerHeight/2-c.c)*c.p;t=c.c===null?t:Math.max(-70,Math.min(70,t));c.e.style.transform=`translate3d(0,${t.toFixed(1)}px,0)`}};
let quietos=0;
const paso=()=>{const m=meta(),dl=m-l,ds=scrollY-sy;l+=quieto?dl:dl*.11;sy+=quieto?ds:ds*.16;
  pinta();
  if(Math.abs(dl)<.4&&Math.abs(ds)<.3){if(++quietos>8){viva=false;return}}else quietos=0;requestAnimationFrame(paso)};
const despierta=()=>{if(!viva){viva=true;quietos=0;requestAnimationFrame(paso)}};
const alBajar=()=>{cab.classList.toggle('fija',scrollY>40);despierta()};addEventListener('scroll',alBajar,{passive:true});alBajar();
const ro=new ResizeObserver(traza);ro.observe(cam);addEventListener('load',traza);document.fonts?.ready.then(traza);

/* ---- en el móvil, Descargar lleva a la tienda de ese móvil ---- */
const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),android=/Android/.test(ua);
if(ios||android)$$('[data-tienda]').forEach(a=>a.href=$(`.tiendas a[href*="${ios?'apple':'play.google'}"]`).href);
/* ---- idiomas ---- */
const caja=$('.idiomas'),boton=$('.idi'),abre=v=>{caja.classList.toggle('abierto',v);boton.setAttribute('aria-expanded',v)};
boton.onclick=()=>abre(!caja.classList.contains('abierto'));
document.addEventListener('click',e=>{if(!caja.contains(e.target))abre(false)});
caja.addEventListener('keydown',e=>{if(e.key==='Escape'){abre(false);boton.focus()}});
caja.addEventListener('focusout',e=>{if(e.relatedTarget&&!caja.contains(e.relatedTarget))abre(false)});
$$('a',caja).forEach(a=>a.addEventListener('click',()=>{try{localStorage.setItem('hsklan_lang',a.hreflang)}catch(e){}}));
}
