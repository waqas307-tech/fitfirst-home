(function(){
  var cfg=window.FITFIRST_CONFIG||{};
  var tag=cfg.amazonTag||"waqasali087c-20";
  document.querySelectorAll("a[data-amazon]").forEach(function(a){
    try{var u=new URL(a.href);u.hostname=cfg.marketplace||"www.amazon.com";u.searchParams.set("tag",tag);a.href=u.toString();}catch(e){}
  });
  var btn=document.querySelector(".menu-btn"),nav=document.querySelector("nav.main");
  if(btn&&nav){btn.addEventListener("click",function(){var open=nav.classList.toggle("open");btn.setAttribute("aria-expanded",open);});}
  var y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();
  var askFloat=document.querySelector('[data-ask-float]');
  if(askFloat){try{if(sessionStorage.getItem('fitfirst-hide-ask')==='1')askFloat.hidden=true;}catch(e){}
    var askClose=askFloat.querySelector('[data-ask-float-close]');
    if(askClose)askClose.addEventListener('click',function(){askFloat.hidden=true;try{sessionStorage.setItem('fitfirst-hide-ask','1');}catch(e){}});}
})();

/* TOC scrollspy: highlight the section being read in the sidebar */
(function(){
  var links=document.querySelectorAll(".toc-sidebar a[href^='#']");
  if(!links.length||!("IntersectionObserver" in window))return;
  var map={};
  links.forEach(function(a){var id=a.getAttribute("href").slice(1);var el=document.getElementById(id);if(el)map[id]=a;});
  var current=null;
  function setActive(a){
    if(current===a)return;
    if(current){current.classList.remove("active");current.removeAttribute("aria-current");}
    current=a;
    if(current){current.classList.add("active");current.setAttribute("aria-current","true");}
  }
  var obs=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting&&map[e.target.id])setActive(map[e.target.id]);});
  },{rootMargin:"-96px 0px -65% 0px",threshold:0});
  Object.keys(map).forEach(function(id){obs.observe(document.getElementById(id));});
})();

/* GA4 event tracking, guarded if gtag is blocked or absent */
(function(){
  function track(name,params){
    try{
      if(typeof window.gtag==="function"){
        var p=params||{};p.page_path=window.location.pathname;p.page_title=document.title;
        window.gtag("event",name,p);
      }
    }catch(e){}
  }
  document.querySelectorAll("a[data-amazon]").forEach(function(a){
    a.addEventListener("click",function(){
      track("amazon_click",{link_url:a.href,link_text:(a.textContent||"").trim().slice(0,100)});
    });
  });
  document.querySelectorAll('a[href*="pinterest.com"]').forEach(function(a){
    a.addEventListener("click",function(){
      track("pinterest_click",{link_url:a.href,link_text:(a.textContent||"").trim().slice(0,100)});
    });
  });
  document.querySelectorAll('a[href*="checklist"],a[download]').forEach(function(a){
    a.addEventListener("click",function(){
      track("checklist_download",{link_url:a.href,link_text:(a.textContent||"").trim().slice(0,100)});
    });
  });
  if(/\/guides\/[^/]+\.html$/.test(window.location.pathname)&&!/\/guides\/index\.html$/.test(window.location.pathname)){
    track("guide_view",{guide_path:window.location.pathname});
  }
})();

/* UX hook audit: progress, search, fit checker, share */
(function(){
  var bar=document.createElement('div');bar.className='reading-progress';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
  function onScroll(){var h=document.documentElement;var max=h.scrollHeight-h.clientHeight;bar.style.width=(max>0?(h.scrollTop/max*100):0)+'%';}
  document.addEventListener('scroll',onScroll,{passive:true});onScroll();
  document.querySelectorAll('.table-wrap').forEach(function(w){var p=document.createElement('p');p.className='table-hint';p.textContent='Swipe sideways to compare. First column stays put.';w.parentNode.insertBefore(p,w);w.setAttribute('tabindex','0');w.setAttribute('aria-label','Scrollable comparison table');});
  var save=document.querySelector('.save-row');
  if(save&&navigator.clipboard){var b=document.createElement('button');b.type='button';b.className='btn btn-ghost';b.textContent='Copy guide link';b.addEventListener('click',function(){navigator.clipboard.writeText(location.href).then(function(){b.textContent='Link copied';});});save.appendChild(b);}
  var search=document.getElementById('guide-search'),filter=document.getElementById('guide-filter');
  if(search&&filter){var cards=[].slice.call(document.querySelectorAll('#guide-grid .guide-card'));var count=document.getElementById('guide-count'),empty=document.getElementById('guide-empty');
    function run(){var q=search.value.toLowerCase(),f=filter.value,shown=0;cards.forEach(function(c){var ok=(!q||c.textContent.toLowerCase().indexOf(q)>-1)&&(!f||c.textContent.indexOf(f)>-1);c.hidden=!ok;if(ok)shown++;});count.textContent=shown+' guide'+(shown===1?'':'s')+' for your space';empty.hidden=shown!==0;}
    try{var sp=new URLSearchParams(location.search);var q0=sp.get('q');if(q0)search.value=q0;var c0=sp.get('cat');if(c0)filter.value=c0;}catch(e){} search.addEventListener('input',run);filter.addEventListener('change',run);run();}
  document.querySelectorAll('.fit-checker').forEach(function(box){
    var form=box.querySelector('.fit-form'),result=box.querySelector('.fit-result'),kind=box.getAttribute('data-kind');
    form.addEventListener('submit',function(e){e.preventDefault();var w=+form.width.value,d=+form.depth.value,h=+form.height.value,b=form.blocker.value,rec='',why='';
      if(kind==='under-sink'){if(d<14||b.indexOf('slim')>-1){rec='Start narrow or stackable.';why='Depth is the limiter. A full frame will fight the door; slim lanes and removable bins are safer.';}else if(h>=15&&b.indexOf('Tall')>-1){rec='Start adjustable two-tier.';why='You have vertical room. Adjustable height lets tall bottles stay upright without wasting the top.';}else if(b.indexOf('Shallow')>-1){rec='Start stackable bins.';why='Uneven floors punish sliding frames. Removable bins clean around leaks faster.';}else{rec='Start L-shaped.';why='Pipes steal one side. A narrow top tier plus wide base uses the clear side without blocking valves.';}}
      else if(kind==='drawer'){if(h<4){rec='Start shallow dividers.';why='Tall dividers will stop the drawer closing. Shallow lanes suit utensils and wraps.';}else if(w<13){rec='Measure again before buying.';why='Most expandable dividers start near 13 inches. A too-long divider is the classic return.';}else if(w>22){rec='Use side-to-side lanes or a rail system.';why='Standard expandable dividers may not reach. Turn the layout or choose a longer system.';}else{rec='Start tall expandable dividers.';why='Your length is in the common range and height can hold lids upright. Confirm minimum length on the listing.';}}
      else{if(d<12){rec='Start over-door plus shallow bins.';why='Depth is tight. Light flat items go on the door, heavy staples stay low and shallow.';}else if(w<18||b.indexOf('narrow')>-1){rec='Test a slim cart footprint first.';why='Tape the floor outline and swing the door. If it blocks, switch to stackable bins.';}else if(b.indexOf('Deep')>-1){rec='Start pull-out bins and risers.';why='Deep space hides food. Pull-out zones and risers bring the back row into sight.';}else{rec='Start zones: bins, square containers, door storage.';why='No shelves means categories first. Square containers pack tighter than round jars.';}}
      result.innerHTML='<strong>'+rec+'</strong><span>'+why+'</span><span>Your numbers: '+w+' × '+d+' × '+h+' in. Leave about 0.5 in clearance and re-check the listing.</span>';
      if(typeof window.gtag==='function')window.gtag('event','fit_checker',{guide_kind:kind,recommendation:rec});
    });
  });
  /* Measurement checklist counter: wire every .mini-check, not only fit-checker ones */
  document.querySelectorAll('.mini-check').forEach(function(box){
    var checks=box.querySelectorAll('input[type=checkbox]'),prog=box.querySelector('.progress span'),label=box.querySelector('[data-progress]');
    if(!checks.length||!label)return;
    function update(){var done=[].filter.call(checks,function(x){return x.checked;}).length;if(prog)prog.style.width=(done/checks.length*100)+'%';label.textContent=done+' of '+checks.length+' done';}
    checks.forEach(function(c){c.addEventListener('change',update);});update();
  });
})();

/* Product image carousels: prev/next, dots, counter, arrow keys.
   Native swipe/scroll works without this; JS only syncs the controls. */
(function(){
  document.querySelectorAll("[data-carousel]").forEach(function(box){
    var view=box.querySelector("[data-carousel-viewport]");
    if(!view)return;
    var slides=view.querySelectorAll(".carousel-slide");
    var dots=box.querySelectorAll("[data-carousel-dot]");
    var counter=box.querySelector("[data-carousel-counter]");
    var prev=box.querySelector("[data-carousel-prev]");
    var next=box.querySelector("[data-carousel-next]");
    if(slides.length<2)return;
    var index=0,ticking=false;
    function go(i){
      index=(i+slides.length)%slides.length;
      view.scrollTo({left:index*view.clientWidth,behavior:"smooth"});
      sync();
    }
    function sync(){
      if(counter)counter.textContent=(index+1)+" / "+slides.length;
      dots.forEach(function(d,i){
        if(i===index)d.setAttribute("aria-current","true");
        else d.removeAttribute("aria-current");
      });
    }
    if(prev)prev.addEventListener("click",function(){go(index-1);});
    if(next)next.addEventListener("click",function(){go(index+1);});
    dots.forEach(function(d,i){d.addEventListener("click",function(){go(i);});});
    view.addEventListener("keydown",function(e){
      if(e.key==="ArrowLeft"){e.preventDefault();go(index-1);}
      else if(e.key==="ArrowRight"){e.preventDefault();go(index+1);}
    });
    view.addEventListener("scroll",function(){
      if(ticking)return;ticking=true;
      requestAnimationFrame(function(){
        ticking=false;
        var i=Math.round(view.scrollLeft/Math.max(view.clientWidth,1));
        i=Math.max(0,Math.min(slides.length-1,i));
        if(i!==index){index=i;sync();}
      });
    },{passive:true});
    sync();
  });
})();
