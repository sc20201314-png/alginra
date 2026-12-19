{
  const LS='surtido-pedido', usd=n=>'US$'+n.toFixed(2);
  const leer=()=>{try{return JSON.parse(localStorage.getItem(LS)||'{}')}catch(e){return {}}};
  const escribir=o=>{try{localStorage.setItem(LS,JSON.stringify(o));return true}catch(e){return false}};
  const n=document.getElementById('nPed'); const contar=()=>{n.textContent=Object.keys(leer()).length};
  const c=document.querySelector('.caja-compra');
  const nom=c.dataset.nom, p=+c.dataset.precio, min=+c.dataset.min, st=+c.dataset.step;
  const inp=c.querySelector('input'), sub=c.querySelector('.sub b'), btn=c.querySelector('.agregar'), ok=c.querySelector('.ok');
  const marcar=en=>{btn.classList.toggle('en',en);btn.textContent=en?'En tu pedido ✓ (quitar)':'Añadir a mi pedido';ok.hidden=!en};
  const fijar=q=>{q=Math.max(min,Math.round((q||min)/st)*st);inp.value=q;sub.textContent=usd(q*p);const o=leer();if(o[nom]){o[nom].q=q;escribir(o)}};
  c.querySelector('.menos').onclick=()=>fijar(+inp.value-st);
  c.querySelector('.mas').onclick=()=>fijar(+inp.value+st);
  inp.onchange=()=>fijar(+inp.value);
  btn.onclick=()=>{const o=leer();if(o[nom]){delete o[nom];escribir(o);marcar(false)}else{o[nom]={q:+inp.value,p};if(!escribir(o)){ok.hidden=false;ok.textContent='Tu navegador no guarda el pedido aquí: usa «Preguntar por WhatsApp».';return}marcar(true)}contar()};
  const ya=leer()[nom]; if(ya){inp.value=ya.q;sub.textContent=usd(ya.q*p);marcar(true)}
  contar();
  {const b=document.querySelector('.copiar');if(b)b.onclick=()=>{const a=b.dataset.asin,ok=()=>{b.textContent='Copiado ✓';setTimeout(()=>b.textContent='Copiar',1800)};try{navigator.clipboard.writeText(a).then(ok,()=>{getSelection().selectAllChildren(document.getElementById('asin'))})}catch(e){getSelection().selectAllChildren(document.getElementById('asin'))}}}

  // v3.19: ver una foto completa (las tiras anchas no se recortan)
  const visor=(()=>{let d;return(src,alt)=>{
    if(!d){d=document.createElement('dialog');d.className='visor';d.setAttribute('aria-label','Foto en grande');
      d.innerHTML='<div class="v-cab"><p></p><button type="button" class="v-cerrar">Cerrar ✕</button></div><div class="v-lienzo"><img alt=""></div><p class="v-pista" hidden>Desliza para ver toda la tira ↔</p>';
      document.body.append(d);d.querySelector('.v-cerrar').onclick=()=>d.close();
      d.addEventListener('click',e=>{if(e.target===d||e.target.classList.contains('v-lienzo'))d.close()});}
    const im=d.querySelector('img'),lz=d.querySelector('.v-lienzo'),pi=d.querySelector('.v-pista');
    d.querySelector('.v-cab p').textContent=alt||'';im.alt=alt||'';
    const ajustar=()=>{const r=im.naturalWidth/im.naturalHeight,ancha=r>1.3;d.classList.toggle('ancha',ancha);
      if(ancha){const h=Math.min(Math.max(im.naturalHeight,lz.clientWidth*1.6/r),lz.clientHeight*.6);im.style.height=h+'px';}else im.style.height='';
      lz.scrollLeft=0;pi.hidden=!(lz.scrollWidth>lz.clientWidth+4);};
    im.onload=ajustar;im.src=src;if(d.showModal)d.showModal();else d.setAttribute('open','');if(im.complete&&im.naturalWidth)ajustar();};})();
  {const fg=document.getElementById('fotoG'),fo=fg.parentNode;
    const lu=document.createElement('button');lu.type='button';lu.className='lupa';lu.textContent='Ver en grande ⤢';fo.append(lu);
    const forma=()=>fo.classList.toggle('ancha',fg.naturalWidth/fg.naturalHeight>1.3);
    fg.addEventListener('load',forma);if(fg.complete&&fg.naturalWidth)forma();
    fo.onclick=()=>visor(fg.src,fg.alt);
    document.querySelectorAll('.mini').forEach(b=>b.onclick=()=>{fg.src=b.dataset.src;document.querySelectorAll('.mini').forEach(x=>x.setAttribute('aria-pressed',x===b))});}


  // v3.18: barra fija para comprar (móvil) y botón para subir
  const bf=document.getElementById('barraFija'), fb=document.getElementById('fijaBtn'), up=document.getElementById('arriba');
  const syncFija=()=>{fb.textContent=btn.classList.contains('en')?'En tu pedido ✓':'Añadir a mi pedido';fb.classList.toggle('en',btn.classList.contains('en'))};
  fb.onclick=()=>{if(!btn.classList.contains('en'))btn.click();else location.href=ok.querySelector('a').href};
  new MutationObserver(syncFija).observe(btn,{attributes:true,attributeFilter:['class']});syncFija();
  if('IntersectionObserver' in window)new IntersectionObserver(([en])=>{const ver=!en.isIntersecting&&en.boundingClientRect.top<0;bf.hidden=!ver;document.body.classList.toggle('con-barra',ver)}).observe(c);
  const onScroll=()=>{up.hidden=scrollY<600};addEventListener('scroll',onScroll,{passive:true});onScroll();
  up.onclick=()=>scrollTo({top:0,behavior:'smooth'});
}
