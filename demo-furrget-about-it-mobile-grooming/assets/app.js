/* Ali Digital Services kit: small vanilla JS. Works without it (content never hidden if JS fails). */
(function(){
  var d=document,root=d.documentElement;root.classList.add('js');
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Reveal on scroll
  var els=[].slice.call(d.querySelectorAll('.reveal'));
  if(!('IntersectionObserver' in window)||reduce){els.forEach(function(e){e.classList.add('in')});}
  else{
    var io=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
    els.forEach(function(e,i){e.style.transitionDelay=Math.min((i%4)*70,210)+'ms';io.observe(e)});
    setTimeout(function(){els.forEach(function(e){e.classList.add('in')})},2500);
  }
  // Mobile menu
  var btn=d.querySelector('.menu-btn'),nav=d.querySelector('.nav');
  if(btn&&nav){btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false')});}
  // Header shadow on scroll
  var hdr=d.querySelector('.site-header');
  function onScroll(){if(hdr)hdr.classList.toggle('scrolled',window.scrollY>8)}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  // Pointer tilt for spatial / glass themes (data-tilt)
  if(!reduce&&window.matchMedia('(hover:hover)').matches){
    d.querySelectorAll('[data-tilt]').forEach(function(el){
      var max=parseFloat(el.getAttribute('data-tilt'))||5;
      el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.setProperty('--ry',(x*max)+'deg');el.style.setProperty('--rx',(-y*max)+'deg');el.style.setProperty('--mx',(x*100+50)+'%');el.style.setProperty('--my',(y*100+50)+'%')});
      el.addEventListener('pointerleave',function(){el.style.setProperty('--ry','0deg');el.style.setProperty('--rx','0deg')});
    });
  }
  // Quote form: opens the visitor's email app with the message ready (no server needed)
  var f=d.getElementById('quote-form');
  if(f){f.addEventListener('submit',function(e){e.preventDefault();
    var g=function(n){var x=f.elements[n];return x?x.value.trim():''};
    if(!g('name')||!g('phone')){var first=!g('name')?f.elements['name']:f.elements['phone'];first.focus();return;}
    var to=f.getAttribute('data-to'),biz=f.getAttribute('data-biz');
    var body='Name: '+g('name')+'\nPhone: '+g('phone')+'\nService: '+g('service')+'\n\n'+g('message')+'\n\n(Sent from the '+biz+' website)';
    window.location.href='mailto:'+to+'?subject='+encodeURIComponent('Quote request from '+g('name'))+'&body='+encodeURIComponent(body);
    var n=d.getElementById('form-status');if(n){n.textContent='Your email app should open with your request ready to send. If it does not, call or email us directly.';}
  });}
  var y=d.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
