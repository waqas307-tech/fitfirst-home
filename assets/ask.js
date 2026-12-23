(function(){
"use strict";
var TAG="waqasali087c-20";
function esc(s){return String(s||"").replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function cleanTerm(s){return String(s||"").toLowerCase().replace(/\b(best|top|cheapest|highest rated|number one)\b/g," ").replace(/[^a-z0-9\s-]/g," ").replace(/\s+/g," ").trim().slice(0,80);}
function amzSearch(term){return "https://www.amazon.com/s?k="+encodeURIComponent(cleanTerm(term)).replace(/%20/g,"+")+"&tag="+TAG;}
function product(name,note,term){return{name:name,note:note,searchTerm:cleanTerm(term),url:amzSearch(term)};}
var CATALOG={
 airFryer:product("Compact air fryer options","Compare basket size and counter footprint before choosing.","compact air fryer small kitchen"),
 mandoline:product("Adjustable mandoline slicer options","Look for a hand guard and adjustable thickness.","adjustable mandoline slicer hand guard"),
 pantryBins:product("Clear pantry bins with handles","Measure shelf depth and leave finger room to pull bins out.","clear pantry storage bins handles"),
 squareContainers:product("Square airtight food containers","Square shapes waste less corner space than round jars.","square airtight food storage containers pantry"),
 underSink:{name:"REALINN under-sink organizer",note:"Check cabinet width, height and pipe position first.",url:"https://www.amazon.com/dp/B0B6TK767D?tag="+TAG},
 pullOut:{name:"POUGNY pull-out organizer, 12.8 inch version",note:"Select the 12.8IN size on the listing and re-check dimensions.",url:"https://www.amazon.com/dp/B0FH7774VK?tag="+TAG},
 drawerDividers:{name:"SpaceAid drawer dividers",note:"Match divider length and height to the inside of your drawer.",url:"https://www.amazon.com/dp/B094624Q8Z?tag="+TAG},
 closetHangers:product("Slim velvet hanger options","Slim hangers can free rail space without drilling.","slim velvet hangers space saving"),
 hangingShelves:product("Hanging closet shelf options","Measure rail height and check the shelf width first.","hanging closet shelves organizer")
};
function dishFrom(q){
 var s=q.toLowerCase().replace(/[?.!]/g," ").replace(/\b(best|easy|simple|recipe|recipie|how|to|make|cook|prepare|for|me|please|tell|give|steps|at|home)\b/g," ").replace(/\s+/g," ").trim();
 return s.slice(0,60)||"this recipe";
}
function isRecipe(q){return /\b(recipe|recipie|make|cook|bake|fry|prepare|jam|chips|soup|salad|cake|bread|sauce|pasta|rice|chicken|apple)\b/i.test(q);}
function isHome(q){return /\b(kitchen|pantry|drawer|closet|wardrobe|sink|cabinet|storage|organiz|home|apartment|renter|measure|tool|appliance|fridge|laundry|bathroom|entryway|shoe|spice|food|meal|breakfast|lunch|dinner|snack|drink|coffee|tea)\b/i.test(q)||isRecipe(q);}
function fallback(q){
 var s=(q||"").toLowerCase();
 if(/air fryer|chips|fries/.test(s))return{title:"Air fryer potato chips",body:["Slice potatoes thin and evenly, soak 20 minutes, then dry them very well. Toss with a little oil and salt.","Air fry in a single layer at about 180C / 355F for 12 to 18 minutes, shaking halfway. Thin slices crisp fast, so check early.","If you do not want to make them, ready-made options are below too."],products:[CATALOG.airFryer,CATALOG.mandoline,product("Ready-made potato chips options","Compare pack size, ingredients and delivery options on Amazon.","potato chips variety pack")],followUp:"Want it spicy, salted, or with a dip?"};
 if(/under.?sink|pipes/.test(s))return{title:"Under-sink storage around pipes",body:["Measure inside width, usable depth to the door, clear height under the lowest pipe, and where the pipes sit.","Choose an L-shaped or narrow organizer for the clear side, and keep valves reachable."],products:[CATALOG.underSink,CATALOG.pullOut]};
 if(/pantry|shelf|shelves/.test(s))return{title:"Small pantry, no wasted corners",body:["Make zones first: daily cooking, breakfast, snacks, baking and backstock.","Use clear handled bins and square containers. Measure shelf width, depth and height before buying."],products:[CATALOG.pantryBins,CATALOG.squareContainers]};
 if(/drawer|divider/.test(s))return{title:"Deep drawer dividers that fit",body:["Measure inside length, width and height before choosing dividers.","Use tall lanes for lids and boards, shorter lanes for utensils."],products:[CATALOG.drawerDividers]};
 if(/closet|wardrobe|hanger/.test(s))return{title:"Small closet, renter-friendly",body:["Remove off-season clothes, group the rest by type, and use slim hangers to free rail space.","Add hanging shelves only after measuring rail height and door clearance."],products:[CATALOG.closetHangers,CATALOG.hangingShelves]};
 if(isRecipe(q)){
  var dish=dishFrom(q);
  var isJam=/jam|jelly|preserve/.test(s);
  var body=isJam?[
   "For "+dish+": wash, peel and chop the fruit, remove cores/seeds, then simmer with sugar, a little water and lemon juice until soft. Mash or blend to your texture.",
   "Cook on low heat, stirring often, until it thickens and a spoon leaves a trail. Pour hot into clean sterilized jars, cool, then refrigerate. Check a trusted canning guide if storing at room temperature.",
   "Useful tools: a heavy pot, masher or blender, funnel and clean jars. If you would rather not make it, ready-made "+dish+" options are below."
  ]:[
   "Here is a simple way to make "+dish+": prepare and measure ingredients first, follow the cooking time for your appliance, taste and adjust seasoning near the end, and let it rest briefly before serving.",
   "Live AI is not connected in this fallback, so this is a general starting method, not a personalized recipe. Tell me ingredients, servings, spice level or appliance when live AI is on for a tailored version.",
   "Helpful tools and ready-made alternatives are below if you do not want to cook it from scratch."
  ];
  return{title:dish.replace(/\b\w/g,function(c){return c.toUpperCase();}),body:body,products:[
   product("Tools for making "+dish,"Compare size, material and what fits your kitchen.","tools for making "+dish),
   product("Ready-made "+dish+" options","If you do not want to make it, compare ingredients and pack size.","ready made "+dish),
   product(isJam?"Glass jars for jam and preserves":"Small kitchen tool options","Check dimensions and storage space before buying.",isJam?"glass canning jars jam preserves":"small kitchen cooking tools")
  ],followUp:"Want a sweeter, healthier, quicker, or larger-batch version?"};
 }
 if(isHome(q))return{title:"Practical home and kitchen help",body:["Tell me your space size, budget range, servings, or what you already own, and I can tailor the next step.","For now, start by measuring the space or listing the tools you have, then compare options that fit those limits."],products:[product("Small kitchen and home organization options","Measure first and compare dimensions on the listing.","small kitchen home organization tools")]};
 return{title:"I can help with home, kitchen and food",body:["Ask me any recipe, cooking tool, small-space organization, measurement or shopping-help question.","Try: Best recipe to make apple jam, or what fits under my sink around pipes?"],products:[]};
}
function normalizeAnswer(data){
 if(!data||typeof data!=="object")return null;
 var body=Array.isArray(data.body)?data.body.map(String).filter(Boolean):(data.body?[String(data.body)]:[]);
 if(!body.length)return null;
 return{title:String(data.title||"FitFirst answer"),body:body,products:Array.isArray(data.products)?data.products:[],followUp:String(data.followUp||"")};
}
function compactHistory(history,limit,chars){
 return (history||[]).slice(-(limit||6)).map(function(x){return{role:x.role==="assistant"?"assistant":"user",text:String(x.text||"").slice(0,chars||500)};}).filter(function(x){return x.text;});
}
function track(name,params){if(typeof window!=="undefined"&&typeof window.gtag==="function")window.gtag("event",name,params||{});}
function safeProduct(p){
 if(typeof p==="string")return CATALOG[p]||null;
 if(!p||typeof p!=="object")return null;
 var term=cleanTerm(p.searchTerm||p.search_term||p.name||"");
 if(!term)return null;
 return{name:String(p.name||term).replace(/\b(best|top-rated|top rated|cheapest)\b/gi,"").trim().slice(0,90),note:String(p.note||"Compare dimensions, ingredients and listing details before buying.").slice(0,160),searchTerm:term,url:amzSearch(term)};
}
function productHtml(p){var x=safeProduct(p);if(!x)return "";return '<div class="ask-product"><strong>'+esc(x.name)+'</strong><span>'+esc(x.note)+'</span><a class="ask-buy" href="'+esc(x.url)+'" target="_blank" rel="sponsored nofollow noopener" data-ask-product="'+esc(x.searchTerm||x.name)+'">Optional: check price on Amazon</a><small>As an Amazon Associate I earn from qualifying purchases. Price can change.</small></div>';}
function renderAnswer(el,data,source){
 var html='<div class="ask-msg ask-bot"><strong>'+esc(data.title||"FitFirst answer")+'</strong>';
 (data.body||[]).forEach(function(p){html+='<p>'+esc(p)+'</p>';});
 (data.products||[]).slice(0,4).forEach(function(p){html+=productHtml(p);});
 if(data.followUp)html+='<p><em>'+esc(data.followUp)+'</em></p>';
 html+='<small class="ask-source">'+(source==="ai"?"Live AI answer, personalized from this chat. Check measurements and listing details before buying.":"Prepared fallback answer, live AI is not connected yet. Check measurements and listing details before buying.")+'</small></div>';
 el.insertAdjacentHTML("beforeend",html);el.scrollTop=el.scrollHeight;
}
function init(){
 var form=document.getElementById("ask-form"),input=document.getElementById("ask-input"),log=document.getElementById("ask-log"),history=[];
 if(!form||!input||!log)return;
 log.addEventListener("click",function(e){var a=e.target.closest("[data-ask-product]");if(a)track("ask_amazon_click",{product:a.getAttribute("data-ask-product")});});
 try{var params=new URLSearchParams(location.search);var prefill=(params.get("q")||"").slice(0,300);var context=(params.get("context")||"").slice(0,160);if(prefill)input.value=prefill;else if(context)input.value='Help me apply the guide "'+context+'" to my space.';if(context)history.push({role:"user",text:"Context: I am reading the FitFirst guide: "+context});}catch(e){}
 document.querySelectorAll("[data-ask-prompt]").forEach(function(b){b.addEventListener("click",function(){input.value=b.getAttribute("data-ask-prompt");form.requestSubmit();});});
 form.addEventListener("submit",function(e){
  e.preventDefault();var q=input.value.trim();if(!q)return;input.value="";var submit=form.querySelector('button[type="submit"]');if(submit){submit.disabled=true;submit.textContent="Thinking...";}
  log.insertAdjacentHTML("beforeend",'<div class="ask-msg ask-user"></div>');log.lastElementChild.textContent=q;log.scrollTop=log.scrollHeight;
  track("ask_question",{topic:isRecipe(q)?"recipe":isHome(q)?"home":"other"});
  log.insertAdjacentHTML("beforeend",'<div class="ask-msg ask-bot ask-loading" role="status" aria-live="polite"><span class="ask-spinner" aria-hidden="true"></span><span>Thinking through your space...</span></div>');var loading=log.lastElementChild;log.scrollTop=log.scrollHeight;
  var backend=(window.FITFIRST_CONFIG&&window.FITFIRST_CONFIG.askBackendUrl)||"";
  if(!backend){var f=fallback(q);renderAnswer(log,f,"fallback");if(submit){submit.disabled=false;submit.textContent="Ask";}history.push({role:"user",text:q},{role:"assistant",text:f.title+": "+f.body.join(" ")});history=history.slice(-6);return;}
  function askBackend(hist,timeoutMs){
   var ctrl=new AbortController();var timer=setTimeout(function(){ctrl.abort();},timeoutMs);
   return fetch(backend,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:q,history:hist}),signal:ctrl.signal})
    .then(function(r){return r.json().catch(function(){return null;}).then(function(data){if(!r.ok)throw new Error("backend "+r.status);var normalized=normalizeAnswer(data);if(!normalized)throw new Error("bad response");return normalized;});})
    .then(function(data){clearTimeout(timer);return data;},function(err){clearTimeout(timer);throw err;});
  }
  askBackend(compactHistory(history,6,500),35000)
   .catch(function(){return askBackend(compactHistory(history,2,300),35000);})
   .then(function(data){if(loading)loading.remove();renderAnswer(log,data,"ai");if(submit){submit.disabled=false;submit.textContent="Ask";input.focus();}history.push({role:"user",text:q},{role:"assistant",text:(data.title+": "+data.body.join(" ")).slice(0,500)});history=history.slice(-6);})
   .catch(function(){if(loading)loading.remove();var f=fallback(q);renderAnswer(log,f,"fallback");if(submit){submit.disabled=false;submit.textContent="Ask";input.focus();}history.push({role:"user",text:q});history=history.slice(-6);});
 });
}
if(typeof document!=="undefined"){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();}
if(typeof module!=="undefined"&&module.exports)module.exports={CATALOG:CATALOG,fallback:fallback,cleanTerm:cleanTerm,amzSearch:amzSearch,safeProduct:safeProduct,isRecipe:isRecipe,isHome:isHome,normalizeAnswer:normalizeAnswer,compactHistory:compactHistory};
})();
