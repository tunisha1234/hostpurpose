(function(){
 var LOGO="images/logo.jpg";
 var HEX="0,-92 79.7,-46 79.7,46 0,92 -79.7,46 -79.7,-46";
 function logoHTML(draw){
  return '<svg viewBox="-100 -100 200 200" aria-hidden="true"><polygon class="r3" points="'+HEX+'"/><polygon class="r1" points="'+HEX+'"/><polygon class="r2" pathLength="100" stroke-dasharray="22 78" points="'+HEX+'"/><polygon class="r4" pathLength="100" points="'+HEX+'"/>'+(draw?'<polygon class="draw" pathLength="100" points="'+HEX+'"/>':'')+'</svg><div class="card"><img src="'+LOGO+'" alt="Purpose Plus (U) Limited logo"></div>';
 }
 [].forEach.call(document.querySelectorAll('[data-logo3d]'),function(e){e.innerHTML=logoHTML(e.dataset.logo3d==='draw')});
 [].forEach.call(document.querySelectorAll('img[data-logo]'),function(i){i.src=LOGO});
 var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 /* logo tilt */
 if(!reduce)addEventListener('pointermove',function(e){var r=document.documentElement.style;r.setProperty('--ry',((e.clientX/innerWidth-.5)*22)+'deg');r.setProperty('--rx',(-(e.clientY/innerHeight-.5)*16)+'deg')});
 /* splash, once per session */
 var sp=document.getElementById('splash'),seen=false;
 try{seen=sessionStorage.getItem('pp_splash')==='1';sessionStorage.setItem('pp_splash','1')}catch(e){}
 if(seen||reduce){sp.remove()}else{setTimeout(function(){sp.classList.add('out')},2600);setTimeout(function(){sp.remove()},3500)}
 /* pages */
 var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
 /* sticky nav: condenses on scroll, hides going down, returns going up, shows progress */
 var nav=document.querySelector('nav'),lastY=0,tk=false;
 function onScroll(){var y=window.scrollY,h=document.documentElement.scrollHeight-innerHeight;
  nav.classList.toggle('stuck',y>40);
  if(y>lastY+2&&y>320)nav.classList.add('hide');else if(y<lastY-2||y<=320)nav.classList.remove('hide');
  nav.style.setProperty('--p',h>0?Math.min(1,y/h):0);lastY=y;tk=false}
 addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(onScroll)}},{passive:true});
 /* scroll reveal */
 var io=null,revEls=[];
 if(!reduce&&'IntersectionObserver' in window){
  io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  [].forEach.call(document.querySelectorAll('.tile,.svc,.vals>div,.cgrid>*,.band .wrap>*,.stats li,.pair>*,.person,.spec li,.gallery img,.clients li,#p-home h2,#p-services>.wrap>.lead,#p-services>.wrap>.row,#p-about .lead,#p-contact>.wrap>.lead'),function(el){
   var k=el.parentNode.__n=(el.parentNode.__n||0)+1;
   el.style.setProperty('--rd',((k-1)%4)*110+'ms');el.classList.add('reveal');revEls.push(el)});
 }
 /* magnetic buttons */
 if(fine&&!reduce){
  addEventListener('pointermove',function(e){
   [].forEach.call(document.querySelectorAll('.page .btn'),function(b){
    var r=b.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),
    near=Math.abs(dx)<r.width/2+60&&Math.abs(dy)<r.height/2+60;
    b.style.setProperty('--mx',near?(dx*.3).toFixed(1)+'px':'0px');b.style.setProperty('--my',near?(dy*.4).toFixed(1)+'px':'0px')});
  });
 }
 /* tilt cards */
 if(fine&&!reduce){
  [].forEach.call(document.querySelectorAll('.tile'),function(c){
   c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
    c.style.setProperty('--tx',((.5-py)*14).toFixed(1)+'deg');c.style.setProperty('--ty',((px-.5)*14).toFixed(1)+'deg');
    c.style.setProperty('--gx',(px*100).toFixed(0)+'%');c.style.setProperty('--gy',(py*100).toFixed(0)+'%')});
   c.addEventListener('pointerleave',function(){c.style.setProperty('--tx','0deg');c.style.setProperty('--ty','0deg')});
  });
 }
 /* cursor spotlight */
 var spot=document.getElementById('spot');
 if(fine&&!reduce){
  var gx=-999,gy=-999,cx=-999,cy=-999,run=false;
  var step=function(){cx+=(gx-cx)*.16;cy+=(gy-cy)*.16;spot.style.setProperty('--sx',cx+'px');spot.style.setProperty('--sy',cy+'px');
   if(Math.abs(gx-cx)+Math.abs(gy-cy)>.5)requestAnimationFrame(step);else run=false};
  addEventListener('pointermove',function(e){if(cx<-900){cx=e.clientX;cy=e.clientY}gx=e.clientX;gy=e.clientY;spot.style.opacity=1;if(!run){run=true;requestAnimationFrame(step)}});
  document.documentElement.addEventListener('pointerleave',function(){spot.style.opacity=0});
 }else spot.remove();
 /* reveal on scroll: each page starts observing on load */
 if(io)revEls.forEach(function(el){io.observe(el)});
 /* status */
 try{var n=new Date(Date.now()+new Date().getTimezoneOffset()*6e4+3*36e5),m=n.getHours()*60+n.getMinutes(),on=m>=480&&m<990;
  document.getElementById('dot').className='dot'+(on?' on':'');document.getElementById('st').textContent=on?'Open now':'Closed now'}catch(e){}
 /* form to email */
 var fm=document.getElementById('form');
 if(fm)fm.addEventListener('submit',function(e){
  e.preventDefault();
  var nm=document.getElementById('n').value.trim(),ph=document.getElementById('ph').value.trim(),ms=document.getElementById('m').value.trim();
  var body=ms+'\n\nName: '+nm+(ph?'\nPhone: '+ph:'');
  location.href='mailto:purposeplusug@gmail.com?subject='+encodeURIComponent('Project enquiry from '+nm)+'&body='+encodeURIComponent(body);
 });
 /* page wipe between pages */
 var wipe=document.getElementById('wipe');
 if(wipe&&!reduce){
  if(wipe.classList.contains('cover')){
   void wipe.offsetWidth;
   wipe.className='wipe out';
   setTimeout(function(){wipe.className='wipe'},500);
  }
  addEventListener('pageshow',function(e){if(e.persisted)wipe.className='wipe'});
  document.addEventListener('click',function(e){
   var a=e.target.closest&&e.target.closest('a[href]');
   if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target)return;
   var u=a.getAttribute('href');
   if(!/^[\w-]+\.html$/.test(u))return;
   if(a.pathname===location.pathname)return;
   e.preventDefault();
   try{sessionStorage.setItem('pp_wipe','1')}catch(x){}
   wipe.className='wipe in';
   setTimeout(function(){location.href=u},460);
  });
 }
})();
