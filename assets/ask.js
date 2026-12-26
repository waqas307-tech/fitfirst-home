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
function normalizeQuestion(q){
 return String(q||"").toLowerCase()
  .replace(/\b(youghurt|yoghurt|yougurt|yogourt)\b/g,"yogurt")
  .replace(/\b(falvour|falvor|flavour|flavor)\b/g,"flavor")
  .replace(/\b(recipie|recepie|recipy)\b/g,"recipe")
  .replace(/\blay'?s\b/g,"potato chips")
  .replace(/\b(chipps|crisps)\b/g,"chips")
  .replace(/\s+/g," ").trim();
}
function dishFrom(q){
 var s=normalizeQuestion(q).replace(/[?.!]/g," ").replace(/\b(best|easy|simple|recipe|how|to|make|cook|prepare|for|me|please|tell|give|steps|at|home)\b/g," ").replace(/\s+/g," ").trim();
 return s.slice(0,60)||"this recipe";
}
function isRecipe(q){return /\b(recipe|make|cook|bake|fry|prepare|jam|chips|soup|salad|cake|bread|sauce|pasta|rice|chicken|apple|pancake|omelette|omelet|smoothie|cookies|biscuits)\b/i.test(normalizeQuestion(q));}
function isHome(q){return /\b(kitchen|pantry|drawer|closet|wardrobe|sink|cabinet|storage|organiz|home|apartment|renter|measure|tool|appliance|fridge|laundry|bathroom|entryway|shoe|spice|food|meal|breakfast|lunch|dinner|snack|drink|coffee|tea)\b/i.test(q)||isRecipe(q);}
function parseWidthInches(s){
 var m=s.match(/(\d+(?:\.\d+)?)\s*(?:feet|foot|ft)\b/);if(m)return Math.round(parseFloat(m[1])*12);
 m=s.match(/(\d+(?:\.\d+)?)\s*(?:inches|inch|in)\b/);if(m)return Math.round(parseFloat(m[1]));
 return null;
}
function homeFallback(q){
 var s=normalizeQuestion(q),w=parseWidthInches(s),noDrill=/no drill|without drilling|cannot drill|can'?t drill|renter|renting|lease/.test(s);
 if(/entryway|front door|hallway/.test(s)||(/shoe/.test(s)&&/coat/.test(s))){
  var widthNote=w?("Your entry is about "+w+" inches wide. Protect 30 to 36 inches of clear walkway first, so storage depth is the real limit: under 10 inches deep keeps the path open."):"Measure the clear walkway first and protect 30 to 36 inches of it. Storage depth, not wall width, is usually the limit.";
  var body=[widthNote,
   "Measure first, in this order: clear walkway width, door swing arc taped on the floor, wall width beside the door, depth you can spare, and your largest shoe pair including boots.",
   "Shoes: a slim flip-drawer cabinet under 10 inches deep hides daily pairs upright. Keep one or two pairs per person at the door and move the collection elsewhere. Add a lipped boot tray outside the door swing for wet weather.",
   noDrill?"Coats without drilling: use an over-door steel rack for heavy coats, and adhesive hooks only for light jackets and bags under about 5 pounds per hook on smooth painted drywall. A freestanding coat stand works if floor space allows.":"Coats: a peg rail into studs carries heavy coats best, four to six hooks is plenty. Match each hook rating to your heaviest coat.",
   "Drop zone: one tray 4 to 6 inches deep for keys and mail on the cabinet top, so the pile gets a border."];
  return{title:"Small entryway landing zone"+(w?" for a "+w+"-inch entry":""),body:body,
   products:[product("Slim flip-drawer shoe cabinet options","Depth under 10 inches, drawer height checked against your largest pair.","slim flip drawer shoe cabinet narrow"),
             product("Boot tray with raised lip options","Size it to your two wettest pairs, outside the door swing.","boot tray raised lip entryway"),
             product(noDrill?"Over-door coat rack options":"Wooden peg rail with hooks options",noDrill?"Check clearance above the door so it still closes.":"Check stud locations and per-hook weight rating.",noDrill?"over door coat rack hooks":"wooden peg rail hooks entryway")],
   followUp:"How wide is the wall beside your door, and how many people use this entry daily?"};
 }
 if(/bedroom|no closet|garment rack|under.?bed/.test(s)){
  return{title:"Small bedroom, no closet",body:[
   "Measure first: wall width for a rail, floor to bed-frame clearance, door swing, and walkway left past the bed. Keep at least 24 inches clear.",
   noDrill?"No drilling needed: a slim freestanding garment rack for daily clothes, flat wheeled bins under the bed for off-season items, and an over-door organizer for small things.":"A slim garment rack handles daily clothes, flat wheeled bins under the bed take off-season items, and an over-door organizer uses dead door space.",
   "Buy under-bed bins at least half an inch shorter than your frame clearance, and check the bedroom door still closes with the over-door organizer loaded."],
   products:[product("Slim garment rack options","Check wall width and walkway clearance first.","slim garment rack small bedroom"),
             product("Flat under-bed storage bins with wheels","Height must clear your bed frame with room to spare.","under bed storage bins wheels flat"),
             product("Over-door organizer with clear pockets","Check hinge clearance and that the door closes loaded.","over door organizer clear pockets bedroom")],
   followUp:"What is your floor to bed-frame clearance in inches?"};
 }
 if(/laundry|washer|dryer/.test(s)){
  return{title:"Small laundry room storage",body:[
   "Measure first: the gap beside the machines at floor and top, ceiling height above them, and door swing. Tape the floor outline before buying anything.",
   "A slim rolling cart in the side gap holds detergent upright. Buy it a quarter inch narrower than the narrowest gap measurement.",
   noDrill?"Without drilling: freestanding over-machine shelving, an over-door mesh organizer for light items, and magnetic baskets only if the dryer side is steel. Test with a fridge magnet first.":"Freestanding over-machine shelving plus an over-door organizer usually beats wall shelves in a rental laundry space."],
   products:[product("Slim rolling cart options","Gap width at floor and top decides the size.","slim rolling cart laundry gap"),
             product("Freestanding over-washer shelving options","Machine width plus clearance, and ceiling height above.","over washer dryer shelving unit freestanding"),
             product("Over-door laundry organizer options","Door must close fully with pockets loaded.","over door laundry organizer mesh pockets")]};
 }
 if(/fridge|refrigerator/.test(s)){
  return{title:"Small fridge zones that stop food hiding",body:[
   "Measure shelf depth front to back and shelf height before buying bins. Bin depth should leave finger room at the front.",
   "Zone it: eat-first bin at eye level, clear handled bins by category, a turntable only where shelf width and height fit its diameter plus your tallest bottle.",
   "Label leftovers with the date. Most fridge waste is forgotten food, not missing containers."],
   products:[product("Clear fridge bins with handles","Shelf depth first, then bin depth.","clear fridge storage bins handles"),
             product("Fridge turntable organizer options","Diameter plus tallest bottle must clear the shelf above.","fridge turntable organizer"),
             product("Reusable fridge labels and marker options","Check the marker wipes off your containers.","reusable fridge labels marker")]};
 }
 if(/counter|kitchen/.test(s)){
  return{title:"Small kitchen, counter space back",body:[
   "Measure first: sink inside width, faucet height and swing, wall space between counter and upper cabinets, and any gap beside the fridge.",
   "Move dishes over the sink, utensils onto a wall rail, and knives onto a magnetic strip rated for the full set weight. That trio returns most of a small counter.",
   noDrill?"No drilling: choose an over-sink rack that clamps or stands, adhesive rail mounts rated for the load, and a slim rolling cart for the fridge gap instead of wall fixing.":"Wall rail and knife strip need studs or anchors rated for the real load, not the empty weight."],
   products:[product("Adjustable over-sink dish rack options","Sink inside width plus faucet height decides fit.","adjustable over sink dish rack"),
             product("Wall rail with hooks for kitchen utensils","At least 16 inches of wall height works best.","kitchen wall rail hooks utensils"),
             product("Magnetic knife strip options","Anchor rating must cover the full knife set.","magnetic knife strip wall")]};
 }
 if(/storage bin|bins|label/.test(s)){
  return{title:"Storage bins that actually fit",body:[
   "Measure shelf width, depth and height first, then buy bins at least half an inch under each number. Outside depth including the lid is the number that matters.",
   "One bin family per shelf reads as organized and stacks safely. Clear bins for daily shelves, lidded bins for back-stock, labels in the same place on every bin."],
   products:[product("Clear lidded storage bins with label holders","Outside depth including lid, half an inch under shelf depth.","clear storage bins lids label holders"),
             product("Open-front clear bins for daily shelves","Front height against clearance above the shelf.","open front storage bins clear"),
             product("Clip-on label holders and blank cards","Holder must fit a flat area on your bin front.","clip on label holders storage bins")]};
 }
 if(/declutter|decluttering|reset|donate|donation/.test(s)){
  return{title:"Declutter in short finished sessions",body:[
   "Pick one small space, set a timer, and sort into keep, relocate, donate and bin. Finish the corner before starting the next one.",
   "Buy storage last, after decluttering shows what is left. Measure the shelf after the sort, then choose one bin family that fits those numbers."],
   products:[product("Sturdy sorting and donation bags","Handles you can carry, strong enough for shoes and books.","heavy duty donation bags handles"),
             product("Clear stackable bins with label holders","Measure after decluttering, then size the bins.","clear stackable storage bins label holders")]};
 }
 var notes=[];
 if(w)notes.push("about "+w+" inches of width");
 if(noDrill)notes.push("no drilling");
 if(/shoe/.test(s))notes.push("shoe storage");
 if(/coat/.test(s))notes.push("coat storage");
 return{title:"Practical small-space help for your question",body:[
  "From your question I picked up: "+(notes.length?notes.join(", "):"a small-space storage problem")+". Measure inside width, usable depth to where the door closes, clear height under the lowest obstruction, your tallest item, and movement such as door swing. Write those five numbers down before shopping.",
  "Choose the product shape that fits the tightest number, leave about half an inch of clearance, and skip anything whose listing hides a dimension you need. Tell me the space and those measurements and I can narrow it to a specific setup."],
  products:[product("Small-space storage options","Measure first and compare dimensions on the listing.","small space storage organizer measure")],
  followUp:"Which space is it, and what are its width, depth and clear height?"};
}
function fallback(q){
 var s=normalizeQuestion(q);
 if(/chips|fries/.test(s)){
  var yogurt=/yogurt/.test(s);
  var seasoning=yogurt?"2 tablespoons yogurt powder (or buttermilk powder), 1 teaspoon onion powder, 1/2 teaspoon garlic powder, 1 teaspoon fine salt, 1 teaspoon sugar, 1/4 teaspoon citric acid or lemon powder, and 1/2 teaspoon dried parsley. Fresh yogurt will make chips soggy, so use powder for the tangy coating.":"1 teaspoon fine salt, 1 teaspoon paprika, 1/2 teaspoon garlic powder, 1/2 teaspoon onion powder, and a pinch of sugar.";
  return{title:yogurt?"Yogurt-flavor potato chips at home":"Crispy potato chips at home",body:[
   "Ingredients: 500g potatoes (about 3 medium), 1 tablespoon neutral oil, plus seasoning: "+seasoning,
   "Slice potatoes 1.5 to 2mm thick with a mandoline or sharp knife. Soak in cold water 30 minutes, drain, then dry every slice very well with towels. Wet slices steam instead of crisping.",
   "Air fryer: toss slices with oil, cook in a single layer at 180C / 355F for 12 to 18 minutes, shaking every 5 minutes. Oven: bake at 200C / 400F for 18 to 25 minutes, flipping halfway. Deep fry: fry small batches at 175C / 350F for 2 to 4 minutes until pale golden.",
   "Mix seasoning while chips cook. Toss hot chips with seasoning a little at a time, cool 5 minutes to crisp fully, then taste and add salt or citric acid if you want more tang."
  ],products:[CATALOG.airFryer,CATALOG.mandoline,product(yogurt?"Yogurt powder seasoning options":"Ready-made potato chips options",yogurt?"Compare ingredients and pack size for the tangy coating.":"Compare pack size, ingredients and delivery options on Amazon.",yogurt?"yogurt powder seasoning":"potato chips variety pack")],followUp:"Want them spicier, more tangy, or made without an air fryer?"};
 }
 if(/air fryer/.test(s))return{title:"Air fryer potato chips",body:["Slice potatoes thin and evenly, soak 20 minutes, then dry them very well. Toss with a little oil and salt.","Air fry in a single layer at about 180C / 355F for 12 to 18 minutes, shaking halfway. Thin slices crisp fast, so check early.","If you do not want to make them, ready-made options are below too."],products:[CATALOG.airFryer,CATALOG.mandoline,product("Ready-made potato chips options","Compare pack size, ingredients and delivery options on Amazon.","potato chips variety pack")],followUp:"Want it spicy, salted, or with a dip?"};
 if(/under.?sink|pipes/.test(s))return{title:"Under-sink storage around pipes",body:["Measure inside width, usable depth to the door, clear height under the lowest pipe, and where the pipes sit.","Choose an L-shaped or narrow organizer for the clear side, and keep valves reachable."],products:[CATALOG.underSink,CATALOG.pullOut]};
 if(/pantry|shelf|shelves/.test(s))return{title:"Small pantry, no wasted corners",body:["Make zones first: daily cooking, breakfast, snacks, baking and backstock.","Use clear handled bins and square containers. Measure shelf width, depth and height before buying."],products:[CATALOG.pantryBins,CATALOG.squareContainers]};
 if(/drawer|divider/.test(s))return{title:"Deep drawer dividers that fit",body:["Measure inside length, width and height before choosing dividers.","Use tall lanes for lids and boards, shorter lanes for utensils."],products:[CATALOG.drawerDividers]};
 if(/closet|wardrobe|hanger/.test(s)&&!/bedroom/.test(s))return{title:"Small closet, renter-friendly",body:["Remove off-season clothes, group the rest by type, and use slim hangers to free rail space.","Add hanging shelves only after measuring rail height and door clearance."],products:[CATALOG.closetHangers,CATALOG.hangingShelves]};

 if(isRecipe(q)){
  var dish=dishFrom(q);
  var title=dish.replace(/\b\w/g,function(c){return c.toUpperCase();});
  var body,products,followUp="Want a quicker, healthier, spicier, or larger-batch version?";
  if(/jam|jelly|preserve/.test(s)){
   var apple=/apple/.test(s);
   body=[
    "Ingredients: "+(apple?"900g apples (about 6 medium), peeled, cored and chopped":"900g prepared fruit")+", 500g sugar, 120ml water, and 2 tablespoons lemon juice. For less sugar use 350g sugar and expect a softer set.",
    "Put fruit, water and lemon juice in a heavy pot. Simmer 15 to 20 minutes until very soft, then mash or blend to your texture.",
    "Add sugar, stir until dissolved, then boil gently 20 to 30 minutes, stirring often. It is ready when a spoon leaves a trail and a drop on a cold plate wrinkles when pushed.",
    "Pour hot into clean sterilized jars, seal, cool, and refrigerate. Use within 3 weeks unless you follow a tested water-bath canning recipe for shelf storage."
   ];
   products=[product("Glass jars for jam and preserves","Check jar size and lid type before buying.","glass canning jars jam preserves"),product("Jam funnel options","A wide funnel keeps jar rims clean.","canning funnel jam"),product("Ready-made "+dish+" options","If you do not want to make it, compare ingredients and pack size.","ready made "+dish)];
  }else if(/soup/.test(s)){
   body=["Ingredients: 1 tablespoon oil, 1 chopped onion, 2 garlic cloves, 750g vegetables or protein for "+dish+", 1 litre stock or water, 1 teaspoon salt, and 1/2 teaspoon black pepper.","Cook onion in oil 5 minutes, add garlic for 30 seconds, then add the main ingredients and stock. Simmer 20 to 30 minutes until tender.","Blend all or part of the soup for texture, simmer 5 more minutes, then adjust salt, pepper and lemon juice to taste."];
   products=[product("Immersion blender options","Compare shaft length and cleaning before choosing.","immersion blender soup"),product("Ready-made "+dish+" options","Compare ingredients, sodium and pack size.","ready made "+dish)];
  }else if(/pasta/.test(s)){
   body=["Ingredients: 320g dry pasta, 2 tablespoons olive oil, 3 sliced garlic cloves, 400g tomatoes or sauce base, 1 teaspoon salt, 1/2 teaspoon chilli flakes, and grated cheese to serve.","Boil pasta in well-salted water until 1 minute before packet time. Save 250ml pasta water before draining.","Cook garlic in oil 1 minute, add sauce base and simmer 10 minutes. Add pasta with splashes of pasta water and toss 2 minutes until glossy. Serve with cheese."];
   products=[product("Large pasta pot options","Check capacity and whether it fits your stove.","large pasta pot strainer"),product("Ready-made "+dish+" options","Compare ingredients and serving size.","ready made "+dish)];
  }else if(/rice|biryani|pulao|pilaf/.test(s)){
   body=["Ingredients: 300g basmati rice, 450ml water, 2 tablespoons oil or ghee, 1 sliced onion, 1 teaspoon salt, 1 teaspoon cumin, and the vegetables or protein for "+dish+".","Rinse rice until water runs mostly clear, then soak 20 minutes and drain. Brown onion in oil 8 to 10 minutes, add spices and main ingredients, and cook 5 minutes.","Add rice and water, cover tightly, cook on lowest heat 12 minutes, then rest off heat 10 minutes. Fluff gently with a fork before serving."];
   products=[product("Rice cooker options","Compare capacity for your household size.","small rice cooker"),product("Ready-made "+dish+" options","Compare ingredients and serving size.","ready made "+dish)];
  }else if(/cake|cookies|biscuits|bread|pancake/.test(s)){
   body=["Ingredients for a small batch of "+dish+": 250g flour, 150g sugar for cake or cookies (1 tablespoon for bread or pancakes), 2 teaspoons baking powder or 7g yeast for bread, 1/2 teaspoon salt, 2 eggs where suitable, 120ml milk or water, and 80g melted butter or oil.","Mix dry ingredients, whisk wet ingredients separately, then combine only until no dry flour remains. Rest pancake or bread dough as needed; bread dough should rise 60 minutes.","Bake cake at 175C / 350F for 30 to 40 minutes, cookies 10 to 14 minutes, or bread 30 to 35 minutes. Pancakes cook 2 minutes per side in a lightly oiled pan."];
   products=[product("Baking pan options","Measure your oven and storage space first.","baking pan set small kitchen"),product("Ready-made "+dish+" options","Compare ingredients and pack size.","ready made "+dish)];
  }else if(/salad|sauce|dip|smoothie/.test(s)){
   body=["Ingredients: 500g main fresh ingredients for "+dish+", 3 tablespoons olive oil or yogurt, 1 tablespoon lemon juice or vinegar, 1 teaspoon honey or sugar if needed, 1/2 teaspoon salt, and herbs or spices to taste.","Chop or blend the main ingredients to the texture you want. Whisk oil or yogurt, acid, salt and seasoning separately.","Combine, rest 10 minutes so flavours settle, then taste and adjust salt, acid or sweetness. Refrigerate leftovers and use within 2 days."];
   products=[product("Small blender options","Compare jar size and counter footprint.","small blender smoothie sauce"),product("Ready-made "+dish+" options","Compare ingredients and pack size.","ready made "+dish)];
  }else if(/chicken|omelette|omelet|egg/.test(s)){
   body=["Ingredients: 500g chicken or 4 eggs for "+dish+", 1 tablespoon oil, 1 teaspoon salt, 1 teaspoon paprika, 1/2 teaspoon garlic powder, 1/2 teaspoon black pepper, and 1 tablespoon lemon juice.","Season evenly and rest 15 minutes. Heat a pan over medium-high heat with oil until shimmering.","Cook chicken 6 to 8 minutes per side until the thickest part reaches 74C / 165F, then rest 5 minutes. Eggs cook 2 to 3 minutes until just set. Serve hot."];
   products=[product("Nonstick skillet options","Compare diameter and handle length for your stove.","nonstick skillet small kitchen"),product("Ready-made "+dish+" options","Compare ingredients and serving size.","ready made "+dish)];
  }else{
   body=[
    "Ingredients for "+dish+": 500g main ingredient, 2 tablespoons oil, 1 chopped onion, 2 garlic cloves, 1 teaspoon salt, 1 teaspoon paprika or mixed spice, 1/2 teaspoon black pepper, and 250ml water or stock.",
    "Heat oil over medium heat, cook onion 5 minutes until soft, add garlic and spices for 30 seconds, then add the main ingredient and cook 5 minutes, stirring.",
    "Add water or stock, cover, and simmer 15 to 25 minutes until tender and the sauce thickens. Taste, adjust salt and lemon juice, rest 5 minutes, then serve."
   ];
   products=[product("Tools for making "+dish,"Compare size, material and what fits your kitchen.","tools for making "+dish),product("Ready-made "+dish+" options","If you do not want to make it, compare ingredients and pack size.","ready made "+dish)];
  }
  return{title:title,body:body,products:products,followUp:followUp};
 }
 if(isHome(q))return homeFallback(q);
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
var RETRY_DELAYS=[1200,3000];
function delay(ms){return new Promise(function(resolve){setTimeout(resolve,ms);});}
function askWithRetries(attempt,onRetry){
 var tries=0;
 function run(){
  return attempt(tries).catch(function(err){
   var status=err&&err.status;if(tries>=RETRY_DELAYS.length||(status&&status!==429&&status<500))throw err;
   var wait=RETRY_DELAYS[tries];tries++;
   if(onRetry)onRetry(tries,wait,err);
   return delay(wait).then(run);
  });
 }
 return run();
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
 html+='<small class="ask-source">'+(source==="ai"?"Live AI answer, personalized from this chat. Check measurements and listing details before buying.":"Prepared answer, tailored to the details in your question, because live AI is busy right now. Check measurements and listing details before buying.")+'</small></div>';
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
    .then(function(r){return r.json().catch(function(){return null;}).then(function(data){if(!r.ok){var be=new Error("backend "+r.status);be.status=r.status;throw be;}var normalized=normalizeAnswer(data);if(!normalized)throw new Error("bad response");return normalized;});})
    .then(function(data){clearTimeout(timer);return data;},function(err){clearTimeout(timer);throw err;});
  }
  askWithRetries(function(attempt){
    return askBackend(attempt===0?compactHistory(history,6,500):compactHistory(history,2,300),25000);
   },function(retryNumber){
    var label=loading&&loading.querySelector("span:last-child");
    if(label)label.textContent="Live AI is busy for a moment, retrying ("+retryNumber+" of 2)...";
   })
   .then(function(data){if(loading)loading.remove();renderAnswer(log,data,"ai");if(submit){submit.disabled=false;submit.textContent="Ask";input.focus();}history.push({role:"user",text:q},{role:"assistant",text:(data.title+": "+data.body.join(" ")).slice(0,500)});history=history.slice(-6);})
   .catch(function(){if(loading)loading.remove();var f=fallback(q);renderAnswer(log,f,"fallback");if(submit){submit.disabled=false;submit.textContent="Ask";input.focus();}history.push({role:"user",text:q});history=history.slice(-6);});
 });
}
if(typeof document!=="undefined"){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();}
if(typeof module!=="undefined"&&module.exports)module.exports={CATALOG:CATALOG,fallback:fallback,normalizeQuestion:normalizeQuestion,askWithRetries:askWithRetries,RETRY_DELAYS:RETRY_DELAYS,cleanTerm:cleanTerm,amzSearch:amzSearch,safeProduct:safeProduct,isRecipe:isRecipe,isHome:isHome,homeFallback:homeFallback,parseWidthInches:parseWidthInches,normalizeAnswer:normalizeAnswer,compactHistory:compactHistory};
})();
