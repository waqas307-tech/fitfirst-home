(function(){
  var cfg=window.FITFIRST_CONFIG||{};
  var tag=cfg.amazonTag||"waqasali087c-20";
  document.querySelectorAll("a[data-amazon]").forEach(function(a){
    try{var u=new URL(a.href);u.hostname=cfg.marketplace||"www.amazon.com";u.searchParams.set("tag",tag);a.href=u.toString();}catch(e){}
  });
  var btn=document.querySelector(".menu-btn"),nav=document.querySelector("nav.main");
  if(btn&&nav){btn.addEventListener("click",function(){var open=nav.classList.toggle("open");btn.setAttribute("aria-expanded",open);});}
  var y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();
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

/* Dismissible mobile sticky top-pick bar */
(function(){
  var bar=document.querySelector(".sticky-cta"),close=document.querySelector(".sticky-cta-close");
  if(bar&&close){close.addEventListener("click",function(){bar.remove();document.body.classList.remove("has-sticky-cta");});}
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
