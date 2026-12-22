(function(){
"use strict";
var TAG="waqasali087c-20";
function amz(path){return "https://www.amazon.com/"+path+(path.indexOf("?")>-1?"&":"?")+"tag="+TAG;}
var CATALOG={
 airFryer:{name:"Compact air fryer options",note:"Compare basket size and counter footprint before choosing.",url:amz("s?k=compact+air+fryer+small+kitchen")},
 mandoline:{name:"Adjustable mandoline slicer options",note:"Look for a hand guard and adjustable thickness.",url:amz("s?k=adjustable+mandoline+slicer+hand+guard")},
 pantryBins:{name:"Clear pantry bins with handles",note:"Measure shelf depth and leave finger room to pull bins out.",url:amz("s?k=clear+plastic+pantry+storage+bins+with+handles")},
 squareContainers:{name:"Square airtight food containers",note:"Square shapes waste less corner space than round jars.",url:amz("s?k=square+airtight+food+storage+containers+set+pantry")},
 underSink:{name:"REALINN under-sink organizer",note:"Check cabinet width, height and pipe position first.",url:amz("dp/B0B6TK767D")},
 pullOut:{name:"POUGNY pull-out organizer, 12.8 inch version",note:"Select the 12.8IN size on the listing and re-check dimensions.",url:amz("dp/B0FH7774VK")},
 drawerDividers:{name:"SpaceAid drawer dividers",note:"Match divider length and height to the inside of your drawer.",url:amz("dp/B094624Q8Z")},
 closetHangers:{name:"Slim velvet hanger options",note:"Slim hangers can free rail space without drilling.",url:amz("s?k=slim+velvet+hangers+space+saving")},
 hangingShelves:{name:"Hanging closet shelf options",note:"Measure rail height and check the shelf width first.",url:amz("s?k=hanging+closet+shelves+organizer")}
};
var ANSWERS=[
 {id:"air-fryer-chips",keys:["air fryer","chips","fries","potato"],title:"Air fryer potato chips",body:["Slice potatoes thin and evenly, soak 20 minutes, then dry them very well. Toss with a little oil and salt.","Air fry in a single layer at about 180C / 355F for 12 to 18 minutes, shaking halfway. Thin slices crisp fast, so check early.","Tools that help: an air fryer sized for your counter, and a mandoline for even slices. Measure counter depth before choosing an air fryer."],products:["airFryer","mandoline"]},
 {id:"pantry",keys:["pantry","shelf","shelves","food storage"],title:"Small pantry, no wasted corners",body:["Make zones first: daily cooking, breakfast, snacks, baking and backstock. Put daily items at eye level.","Use clear handled bins for packets and square containers for dry goods. Measure shelf width, depth and height before buying."],products:["pantryBins","squareContainers"]},
 {id:"under-sink",keys:["under sink","under-sink","pipes","cabinet"],title:"Under-sink storage around pipes",body:["Measure inside width, usable depth to the door, clear height under the lowest pipe, and where the pipes sit.","Choose an L-shaped or narrow organizer for the clear side, and keep valves reachable. Do not block the door swing."],products:["underSink","pullOut"]},
 {id:"drawer",keys:["drawer","dividers","pot lids"],title:"Deep drawer dividers that fit",body:["Measure inside length, width and height. Divider height must clear the drawer above, and its length range must match your drawer.","Use tall lanes for lids and boards, shorter lanes for utensils and containers."],products:["drawerDividers"]},
 {id:"closet",keys:["closet","wardrobe","hangers","clothes"],title:"Small closet, renter-friendly",body:["Start by removing off-season clothes, then group what remains by type. Slim hangers free rail space without drilling.","Add hanging shelves only after measuring rail height, closet width and door clearance."],products:["closetHangers","hangingShelves"]}
];
function findAnswer(q){q=(q||"").toLowerCase();for(var i=0;i<ANSWERS.length;i++){for(var j=0;j<ANSWERS[i].keys.length;j++){if(q.indexOf(ANSWERS[i].keys[j])>-1)return ANSWERS[i];}}return null;}
function fallback(q){var a=findAnswer(q);if(a)return a;return{id:"redirect",title:"I can help with small spaces",body:["Ask me about a small kitchen, pantry, under-sink cabinet, deep drawer, closet, measurement problem, or a cooking tool such as an air fryer.","Try: How do I make air fryer potato chips? Or: What fits under my sink around pipes?"],products:[]};}
function track(name,params){if(typeof window!=="undefined"&&typeof window.gtag==="function"){window.gtag("event",name,params||{});}}
function productHtml(key){var p=CATALOG[key];if(!p)return "";return '<div class="ask-product"><strong>'+p.name+'</strong><span>'+p.note+'</span><a class="ask-buy" href="'+p.url+'" target="_blank" rel="sponsored nofollow noopener" data-ask-product="'+key+'">Check current price on Amazon</a><small>As an Amazon Associate I earn from qualifying purchases. Price can change.</small></div>';}
function renderAnswer(el,data,source){var html='<div class="ask-msg ask-bot"><strong>'+data.title+'</strong>';(data.body||[]).forEach(function(p){html+='<p>'+p+'</p>';});(data.products||[]).forEach(function(k){html+=productHtml(k);});html+='<small class="ask-source">'+(source==="ai"?"AI answer. Check measurements and listing details before buying.":"Prepared FitFirst answer. Check measurements and listing details before buying.")+'</small></div>';el.insertAdjacentHTML("beforeend",html);el.scrollTop=el.scrollHeight;}
function init(){
 var form=document.getElementById("ask-form"),input=document.getElementById("ask-input"),log=document.getElementById("ask-log");
 if(!form||!input||!log)return;
 log.addEventListener("click",function(e){var a=e.target.closest("[data-ask-product]");if(a)track("ask_amazon_click",{product:a.getAttribute("data-ask-product")});});
 document.querySelectorAll("[data-ask-prompt]").forEach(function(b){b.addEventListener("click",function(){input.value=b.getAttribute("data-ask-prompt");form.requestSubmit();});});
 form.addEventListener("submit",function(e){
  e.preventDefault();var q=input.value.trim();if(!q)return;input.value="";
  log.insertAdjacentHTML("beforeend",'<div class="ask-msg ask-user"></div>');log.lastElementChild.textContent=q;log.scrollTop=log.scrollHeight;
  track("ask_question",{topic:(findAnswer(q)||{}).id||"other"});
  var backend=(window.FITFIRST_CONFIG&&window.FITFIRST_CONFIG.askBackendUrl)||"";
  if(!backend){renderAnswer(log,fallback(q),"fallback");return;}
  var ctrl=new AbortController();var timer=setTimeout(function(){ctrl.abort();},12000);
  fetch(backend,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:q}),signal:ctrl.signal})
   .then(function(r){if(!r.ok)throw new Error("backend "+r.status);return r.json();})
   .then(function(data){clearTimeout(timer);if(!data||!data.title||!data.body)throw new Error("bad response");renderAnswer(log,data,"ai");})
   .catch(function(){clearTimeout(timer);renderAnswer(log,fallback(q),"fallback");});
 });
}
if(typeof document!=="undefined"){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();}
if(typeof module!=="undefined"&&module.exports){module.exports={CATALOG:CATALOG,ANSWERS:ANSWERS,findAnswer:findAnswer,fallback:fallback};}
})();
