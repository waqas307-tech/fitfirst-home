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
