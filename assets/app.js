(function(){
'use strict';
var TRIPS = window.TRIPS || {};
var ids = Object.keys(TRIPS);
if(!ids.length) return;
var qs = new URLSearchParams(location.search);
var tripId = qs.get('trip') && TRIPS[qs.get('trip')] ? qs.get('trip') : ids[0];
var T = TRIPS[tripId];
var KEY = 'travel:plan:' + tripId;
var $ = function(id){ return document.getElementById(id); };
var money = function(n){ return new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(Math.round(n)); };
var money2 = function(n){ return new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n); };
var num = function(v,d){ var x = parseFloat(v); return isFinite(x) ? x : d; };
var PRESET_FUN = { lean:{emo:'🥐',tag:'Lightly toasted'}, balanced:{emo:'🍓',tag:'Golden brown'}, comfortable:{emo:'🧁',tag:'Extra frosting'} };
var LEVEL = ['orlandoHotel','coolerMeals','restMeal','coolerMeal','snacks','parking','funPP','contingency','mkGroceries','mkParkFood'];
var ROUTE_LEVEL = ['gas','stopHotel','tolls'];
var STRUCT = ['depart','daysEach','nights','travelers','vehicle','mpg','localMiles','miles','routeChoice','stop','mkOn','mkTicket','mkKids9','mkLL','mkPark'];
var CHECKS = { mkOn:1, mkLL:1 };

/* ---------- state ---------- */
function freshState(){
  var s = {}; Object.keys(T.defaults).forEach(function(k){ s[k] = T.defaults[k]; });
  applyPreset(s, T.defaults.preset);
  return s;
}
function routeObj(id){ var r = T.routes; for(var i=0;i<r.length;i++) if(r[i].id===id) return r[i]; return r[0]; }
function applyPreset(s, p){
  var pr = T.presets[p]; s.preset = p;
  LEVEL.forEach(function(k){ s[k] = pr[k]; });
  var r = routeObj(s.routeChoice);
  ROUTE_LEVEL.forEach(function(k){ s[k] = r[k][p]; });
}
function switchRoute(s, id){
  var r = routeObj(id); s.routeChoice = r.id; s.miles = r.miles; s.stop = r.defaultStop;
  var p = s.preset && T.presets[s.preset] ? s.preset : 'balanced';
  ROUTE_LEVEL.forEach(function(k){ s[k] = r[k][p]; });
}
var S;
try{
  var raw = localStorage.getItem(KEY); S = raw ? Object.assign(freshState(), JSON.parse(raw)) : freshState();
  if(raw){
    var saved = JSON.parse(raw);
    if(!saved.routeChoice){ /* plan saved before the Gulf Coast route existed: move it to the new default route */ switchRoute(S, T.defaults.routeChoice); }
    var pr0 = T.presets[saved.preset] || T.presets.balanced;
    LEVEL.forEach(function(k){ if(saved[k] === undefined) S[k] = pr0[k]; }); /* new budget lines: fill from the saved preset */
    if(saved.v !== T.defaults.v){
      /* plan saved before the Magic Kingdom day: move the old default dates (Dec 27, 2 nights) to the new default (Dec 26, 3 nights) */
      if(saved.depart === '2026-12-27' && +saved.nights === 2){ S.depart = T.defaults.depart; S.nights = T.defaults.nights; }
      if(+saved.stopHotel === 105 && saved.routeChoice === 'coast') S.stopHotel = routeObj('coast').stopHotel.balanced;
      S.v = T.defaults.v;
    }
  }
}catch(e){ S = freshState(); }
if(!routeObj(S.routeChoice) || routeObj(S.routeChoice).id !== S.routeChoice) switchRoute(S, T.defaults.routeChoice);
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }

/* ---------- dates ---------- */
function parseD(s){ var p = (s||'').split('-'); return new Date(+p[0], (+p[1]||1)-1, +p[2]||1, 12); }
function addD(d,n){ var x = new Date(d.getTime()); x.setDate(x.getDate()+n); return x; }
function iso(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function fmtD(d){ return d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'}); }
function stopObj(id){ var st = routeObj(S.routeChoice).stops; for(var i=0;i<st.length;i++) if(st[i].id===id) return st[i]; return st[0]; }

/* ---------- model ---------- */
function model(s){
  var stop = stopObj(s.stop);
  var miles = Math.max(1, num(s.miles,1190));
  var dEach = s.daysEach == 1 ? 1 : 2;
  var n = Math.max(1, Math.round(num(s.nights,2)));
  var trav = Math.max(1, Math.round(num(s.travelers,4)));
  var mpg = Math.max(5, num(s.mpg,26));
  var T_days = dEach + (n-1) + dEach;
  var stopNights = (dEach-1)*2;
  /* Magic Kingdom day: only counts when it falls on a full Orlando day (after arrival, before the drive home) */
  var D = T.disney, depD = parseD(s.depart), arrD = addD(depD, dEach-1), outD = addD(arrD, n);
  var mkOK = iso(parseD(D.date)) > iso(arrD) && iso(parseD(D.date)) < iso(outD);
  var mkActive = !!s.mkOn && mkOK;
  var foodDays = T_days - (mkActive ? 1 : 0);
  var tripMiles = miles*2 + Math.max(0,num(s.localMiles,0));
  var gal = tripMiles / mpg;
  var fuel = gal * num(s.gas,0);
  var tolls = num(s.tolls,0);
  var hotelStop = stopNights * num(s.stopHotel,0);
  var hotelOrl = n * num(s.orlandoHotel,0);
  var meals = foodDays * 3 * trav;
  var cooler = Math.min(3, Math.max(0, num(s.coolerMeals,0)));
  var coolerMeals = Math.min(meals, cooler * foodDays * trav);
  var restMeals = meals - coolerMeals;
  var foodRest = restMeals * num(s.restMeal,0);
  var foodCool = coolerMeals * num(s.coolerMeal,0) + (coolerMeals > 0 ? 20 : 0);
  var snacks = foodDays * trav * num(s.snacks,0);
  var parking = num(s.parking,0);
  var fun = trav * num(s.funPP,0);
  var kids9 = Math.min(trav, Math.max(0, Math.round(num(s.mkKids9,0))));
  var tixPre = mkActive ? Math.max(0, trav * num(s.mkTicket,0) - kids9 * D.childOff) : 0;
  var tix = tixPre * (1 + D.taxRate);
  var ll = mkActive && s.mkLL ? trav * D.llPrice * (1 + D.taxRate) : 0;
  var mkPark = mkActive ? num(s.mkPark,0) : 0;
  var mkFood = mkActive ? trav * (num(s.mkGroceries,0) + num(s.mkParkFood,0)) : 0;
  var mkTotal = tix + ll + mkPark + mkFood;
  var sub = fuel + tolls + hotelStop + hotelOrl + foodRest + foodCool + snacks + parking + fun + mkTotal;
  var cont = sub * (num(s.contingency,0)/100);
  var allRest = meals * num(s.restMeal,0);
  var cats = [
    { k:'fuel', n:'Fuel', v:fuel, w: Math.round(tripMiles).toLocaleString()+' mi \u00f7 '+mpg+' mpg = '+gal.toFixed(0)+' gal @ '+money2(num(s.gas,0)) },
    { k:'hotelStop', n:'Hotels on the road', v:hotelStop, w: stopNights ? stopNights+' night'+(stopNights>1?'s':'')+' \u00d7 '+money(num(s.stopHotel,0)) : 'No overnight stop (1-day drives)' },
    { k:'hotelOrl', n:'Hotel in Orlando', v:hotelOrl, w: n+' night'+(n>1?'s':'')+' \u00d7 '+money(num(s.orlandoHotel,0)) },
    { k:'foodRest', n:'Food: restaurants', v:foodRest, w: Math.round(restMeals)+' meals \u00d7 '+money2(num(s.restMeal,0)) },
    { k:'foodCool', n:'Food: cooler & groceries', v:foodCool, w: Math.round(coolerMeals)+' meals \u00d7 '+money2(num(s.coolerMeal,0)) + (coolerMeals>0?' + $20 ice & supplies':'') },
    { k:'snacks', n:'Snacks & drinks', v:snacks, w: T_days+' days \u00d7 '+trav+' \u00d7 '+money2(num(s.snacks,0)) },
    { k:'tolls', n:'Tolls', v:tolls, w:'Round trip estimate' },
    { k:'parking', n:'Game parking', v:parking, w:'One car, game day' },
    { k:'fun', n:'Fun add-on', v:fun, w: trav+' \u00d7 '+money(num(s.funPP,0)) },
    { k:'mkTix', n:'Magic Kingdom tickets', v:tix, w: trav+' \u00d7 '+money(num(s.mkTicket,0))+(kids9?' (\u2212'+money(kids9*D.childOff)+' child price est.)':'')+' + 6.5% tax' },
    { k:'mkLL', n:'Lightning Lane Multi Pass', v:ll, w: trav+' \u00d7 '+money(D.llPrice)+' + tax' },
    { k:'mkPark', n:'Magic Kingdom parking', v:mkPark, w:'One car, TTC lot (tax included)' },
    { k:'mkFood', n:'Magic Kingdom day food', v:mkFood, w:'Packed food '+money(trav*num(s.mkGroceries,0))+' + in-park '+money(trav*num(s.mkParkFood,0)) },
    { k:'cont', n:'Buffer', v:cont, w: num(s.contingency,0)+'% of the above' }
  ];
  var total = sub + cont;
  return { cats:cats, total:total, mkActive:mkActive, mkOK:mkOK, mkTotal:mkTotal, tix:tix, ll:ll, mkPark:mkPark, mkFood:mkFood, foodDays:foodDays, trav:trav, days:T_days, meals:meals, coolerMeals:coolerMeals, allRest:allRest, foodRest:foodRest, foodCool:foodCool, stop:stop, miles:miles, dEach:dEach, n:n, stopNights:stopNights };
}
function presetTotal(p){ var s = Object.assign({}, S); LEVEL.forEach(function(k){ s[k] = T.presets[p][k]; }); var r = routeObj(S.routeChoice); ROUTE_LEVEL.forEach(function(k){ s[k] = r[k][p]; }); return model(s).total; }

/* ---------- itinerary ---------- */
function legHours(mi){ var drive = mi/62; return drive + drive*0.15 + 0.5; }
function clock(h){ var hh = Math.floor(h), mm = Math.round((h-hh)*60); if(mm===60){hh++;mm=0;} var ap = hh>=12 && hh<24 ? 'PM':'AM'; var h12 = ((hh+11)%12)+1; return h12+':'+String(mm).padStart(2,'0')+' '+ap; }
function driveLine(from,to,mi,startCT,toET,driveH){
  var h = driveH ? driveH + driveH*0.15 + 0.5 : legHours(mi), arr = startCT + h;
  var dh = driveH || mi/62;
  var t = clock(arr) + ' CT'; if(toET) t = clock(arr+1)+' ET';
  return from+' \u2192 '+to+': about '+Math.round(mi).toLocaleString()+' mi, ~'+dh.toFixed(1)+' h of driving plus breaks. Leave ~'+clock(startCT)+' CT, arrive ~'+t+'.';
}
function itinerary(s,m){
  var dep = parseD(s.depart), out = [], d = m.dEach, gameISO = T.game ? T.game.date : '';
  var stopName = m.stop.name, a = dep, miles = m.miles, first = Math.min(m.stop.milesFromStart, miles-60), rest = miles-first;
  var R = routeObj(S.routeChoice), h1 = m.stop.hours || null, h2 = h1 ? Math.round(h1 * rest / first * 10) / 10 : null;
  var coast = (R.day2Stops && R.day2Stops.length) ? R.day2Stops : [];
  var arr = addD(dep, d-1), arrISO = iso(arr), checkout = addD(arr, m.n);
  function push(date,title,lines,tag){ out.push({date:date,title:title,lines:lines,tag:tag}); }
  if(d===1){
    push(dep,'Drive: Tulsa \u2192 Orlando',[driveLine('Tulsa','Orlando',miles,5.5,true),'Very long day (~'+legHours(miles).toFixed(0)+' h). Plan to swap drivers; consider 2 days if kids are along.']);
  } else {
    push(dep,'Drive day 1: Tulsa \u2192 '+stopName,[driveLine('Tulsa',stopName,first,7,false,h1),'Overnight in '+stopName+' ('+m.stop.area+').']);
    push(addD(dep,1),'Drive day 2: '+stopName+' \u2192 Orlando',[driveLine(stopName,'Orlando',rest,7.5,true,h2)].concat(coast.length?['Optional coast stops:'].concat(coast):[]).concat(['Check in to the Orlando hotel.']));
  }
  for(var i=1;i<m.n;i++){
    var day = addD(arr,i), lines = ['Orlando day (hotel night '+(i+1)+').'], isMk = m.mkActive && iso(day)===T.disney.date;
    if(iso(day)===gameISO) lines = ['GAME DAY: kickoff 5:30 PM ET at Camping World Stadium (free tickets). Park downtown and ride the free shuttle, or use a reserved lot. Gates/parking lots open ~12:30 PM.'];
    if(isMk) lines = T.disney.dayLines.slice();
    push(day,'Orlando'+(iso(day)===gameISO?': Pop-Tarts Bowl':'')+(isMk?': Magic Kingdom day':''),lines,iso(day)===gameISO?'GAME':(isMk?'DISNEY':''));
  }
  if(iso(arr)===gameISO) out[d-1].lines.push('GAME DAY: kickoff 5:30 PM ET. Arrive with time to spare.'), out[d-1].tag='GAME';
  if(m.mkActive && iso(addD(arr,1))===T.disney.date) out[d-1].lines.push('Magic Kingdom is tomorrow: pack the cooler tonight and plan an early start.');
  var back = checkout;
  if(d===1){
    push(back,'Drive: Orlando \u2192 Tulsa',[driveLine('Orlando','Tulsa',miles,6,false)]);
  } else {
    push(back,'Drive day 1: Orlando \u2192 '+stopName,[driveLine('Orlando',stopName,rest,7,false,h2),'(7 AM CT is 8 AM in Orlando.) Overnight in '+stopName+'.']);
    push(addD(back,1),'Drive day 2: '+stopName+' \u2192 Tulsa',[driveLine(stopName,'Tulsa',first,7,false,h1)]);
  }
  var g = parseD(gameISO), ok = iso(g) >= arrISO && iso(g) < iso(checkout);
  return { days: out, gameOK: ok, arr: arr, checkout: checkout };
}

/* ---------- render ---------- */
var CAT_COLORS = { fuel:'--c1', hotelStop:'--c2', hotelOrl:'--c5', foodRest:'--c3', foodCool:'--c4', snacks:'--c8', tolls:'--c7', parking:'--c6', fun:'--c9', cont:'--c7', mkTix:'--c2', mkLL:'--c9', mkPark:'--c6', mkFood:'--c4' };
function countdown(){
  var g = parseD(T.game.date), t = new Date(); t = new Date(t.getFullYear(),t.getMonth(),t.getDate(),12);
  var d = Math.round((g-t)/864e5);
  if(d>0) return '<p><span class="countdown">🎉 '+d+' day'+(d===1?'':'s')+' until kickoff!</span></p>';
  if(d===0) return '<p><span class="countdown">🎉 Game day! Let’s go!</span></p>';
  return '';
}
function el(tag,attrs,html){ var e = document.createElement(tag); if(attrs) Object.keys(attrs).forEach(function(k){ e.setAttribute(k,attrs[k]); }); if(html!=null) e.innerHTML = html; return e; }
function link(a){ return '<a href="'+a[1]+'" target="_blank" rel="noopener noreferrer">'+a[0]+'</a>'; }

function buildHeader(){
  $('title').textContent = T.title;
  $('subtitle').textContent = T.subtitle;
  document.title = T.title + ' \u00b7 Travel Agent';
  var g = T.game;
  var hasGame = !!(g && g.name);
  var bento = document.querySelector('.bento');
  if(bento) bento.classList.toggle('no-game', !hasGame);
  function tile(id,label,value,extra){ var e=$(id); if(!e) return; e.innerHTML = '<span class="tl">'+label+'</span><span class="tv">'+value+'</span>'+(extra?'<span class="ts">'+extra+'</span>':''); }
  if(hasGame){
    var teams = g.name.indexOf(':')>-1 ? g.name.split(':').slice(1).join(':').trim() : g.name;
    var bowl = g.name.indexOf(':')>-1 ? g.name.split(':')[0].trim() : '';
    tile('tileMatch','Matchup','🏈 '+teams,bowl);
    tile('tileWhen','Date &amp; kickoff',g.dateLabel,g.time);
    tile('tileVenue','Venue',g.venue,g.tv?'TV: '+g.tv:'');
    var cd = countdown().replace(/<[^>]*>/g,'').trim();
    tile('tileCount','Countdown', cd || '🏈 '+g.dateLabel, '');
    var notes = $('gameNotes');
    if(notes) notes.innerHTML = 'Tickets are free for this plan. Sources (checked '+T.checked+'): '+g.sources.map(link).join(' &middot; ');
  } else {
    var dflt = T.defaults || {};
    tile('tileMatch','Route',(T.origin||'')+(T.destination?' &rarr; '+T.destination:''),'');
    tile('tileWhen','Leaving',dflt.depart||'','');
    var notes2 = $('gameNotes'); if(notes2) notes2.innerHTML = '';
  }
  if(ids.length>1){
    var sel = el('select',{'aria-label':'Choose trip'}); ids.forEach(function(i){ var o = el('option',{value:i},TRIPS[i].title); if(i===tripId) o.selected = true; sel.appendChild(o); });
    sel.onchange = function(){ location.search = '?trip='+sel.value; };
    var bar = el('div',{'class':'tripbar'}); bar.appendChild(sel); $('title').parentNode.appendChild(bar);
  }
}
function field(id,label,type,extra,hint,fk){
  var f = T.fields[fk||id], det = '';
  var R0 = routeObj(S.routeChoice);
  if(f && (fk||id)==='stopHotel') f = { name:f.name, est:R0.hotelEst, src:R0.hotelSrc };
  if(f && (fk||id)==='tolls') f = { name:f.name, est:R0.tollNote, src:R0.tollSources };
  if(f) det = '<details class="est"><summary>Estimate &amp; source</summary><p><b>Estimate.</b> '+f.est+' <i>(checked '+T.checked+')</i></p>'+(f.src.length?'<p>'+f.src.map(link).join(' \u00b7 ')+'</p>':'')+'</details>';
  var inner;
  if(type==='select') inner = '<select id="'+id+'">'+extra+'</select>';
  else inner = '<input id="'+id+'" type="'+type+'" '+(extra||'')+'>';
  return '<div class="f"><label for="'+id+'">'+label+'</label>'+inner+(hint?'<span class="hint">'+hint+'</span>':'')+det+'</div>';
}
function buildInputs(){
  var vehOpts = T.vehicles.map(function(v){ return '<option value="'+v.id+'">'+v.name+(v.mpg?' (~'+v.mpg+' mpg)':'')+'</option>'; }).join('');
  var R = routeObj(S.routeChoice);
  var stopOpts = R.stops.map(function(v){ return '<option value="'+v.id+'">'+v.name+'</option>'; }).join('');
  var routeOpts = T.routes.map(function(v){ return '<option value="'+v.id+'">'+v.name+'</option>'; }).join('');
  var h = '';
  h += '<h2><span class="ico">🚗</span>1. Trip shape</h2><div class="grid">';
  h += '<div class="f full"><label for="routeChoice">Route</label><select id="routeChoice">'+routeOpts+'</select><span class="hint" id="routePath"></span></div>';
  h += field('depart','Leave Tulsa on','date','required');
  h += field('travelers','Travelers','number','min="1" max="9" step="1" inputmode="numeric"');
  h += field('daysEach','Days on the road each way','select','<option value="1">1 day (non-stop)</option><option value="2">2 days (overnight stop)</option>');
  h += field('nights','Nights in Orlando','number','min="1" max="14" step="1" inputmode="numeric"');
  h += '</div><div id="shapeNote" class="banner" hidden></div>';
  h += '<h2 class="sec-h"><span class="ico">⛽</span>2. Car &amp; fuel</h2><div class="grid">';
  h += field('vehicle','Vehicle','select',vehOpts);
  h += field('mpg','Highway MPG (loaded)','number','min="5" max="80" step="0.5" inputmode="decimal"','Real-world, with luggage at 70+ mph');
  h += field('miles','Miles each way','number','min="100" max="3000" step="10" inputmode="numeric"','Google Maps: 1,207 on the Gulf Coast route');
  h += field('localMiles','Local driving in Orlando (mi)','number','min="0" max="500" step="10" inputmode="numeric"','Hotel \u2194 stadium \u2194 fun');
  h += '<div class="f full"><label for="gas">Gas price per gallon (regular)</label><input id="gas" type="number" min="1" max="8" step="0.01" inputmode="decimal"><span class="hint">Route average estimate. State averages below.</span></div>';
  h += '</div><details class="est"><summary>Gas prices along the route (AAA, '+T.checked+')</summary><div id="gasTable"></div><p>'+T.gasSources.map(link).join(' \u00b7 ')+'</p></details>';
  h += '<h2 class="sec-h"><span class="ico">🛏️</span>3. Where to stay</h2><div class="grid">';
  h += field('stop','Overnight stop','select',stopOpts);
  h += field('stopHotel','Stop hotel, per night','number','min="0" max="500" step="5" inputmode="numeric"','','stopHotel');
  h += field('orlandoHotel','Orlando hotel, per night','number','min="0" max="800" step="5" inputmode="numeric"','Near downtown / stadium','orlandoHotel');
  h += '</div><p id="stopWhy" class="small"></p>';
  h += '<h2 class="sec-h"><span class="ico">🥪</span>4. Food (cooler vs. drive-thru)</h2><div class="grid">';
  h += '<div class="f full"><div class="row"><label for="coolerMeals">Meals per day from cooler / groceries</label><b id="coolerOut"></b></div><input id="coolerMeals" type="range" min="0" max="3" step="0.5"><span class="hint">0 = all restaurants, 3 = all from home. Everyone eats 3 meals a day.</span></div>';
  h += field('restMeal','Restaurant meal, per person','number','min="0" max="80" step="0.5" inputmode="decimal"','','restMeal');
  h += field('coolerMeal','Cooler meal, per person','number','min="0" max="40" step="0.25" inputmode="decimal"','','coolerMeal');
  h += field('snacks','Snacks & drinks, per person per day','number','min="0" max="40" step="0.5" inputmode="decimal"');
  h += '</div>';
  h += '<h2 class="sec-h">5. Extras</h2><div class="grid">';
  h += field('tolls','Tolls, round trip','number','min="0" max="200" step="1" inputmode="numeric"','','tolls');
  h += field('parking','Game parking','number','min="0" max="200" step="1" inputmode="numeric"','','parking');
  h += field('funPP','Fun add-on / souvenirs, per person','number','min="0" max="500" step="5" inputmode="numeric"','Souvenirs or one extra outing; $0 = skip. Disney has its own lines below.','funPP');
  h += field('contingency','Buffer for surprises (%)','number','min="0" max="30" step="1" inputmode="numeric"');
  h += '</div>';
  h += '<h2 class="sec-h"><span class="ico">🏰</span>6. Magic Kingdom day ('+fmtD(parseD(T.disney.date))+')</h2>';
  h += '<label class="chk" for="mkOn"><input id="mkOn" type="checkbox"><span>Spend a full day at Magic Kingdom <small>(turn off to remove every Disney line)</small></span></label>';
  h += '<div class="grid" id="mkFields">';
  h += field('mkTicket','Ticket, per person (before tax)','number','min="0" max="400" step="1" inputmode="numeric"','Ages 10+. Tax of 6.5% is added.','mkTicket');
  h += field('mkKids9','Kids still age 9 that day','number','min="0" max="9" step="1" inputmode="numeric"','Ages 3\u20139 pay the child price, about $5 less (estimate). 0 = all adult price.');
  h += field('mkPark','Parking at Magic Kingdom','number','min="0" max="100" step="1" inputmode="numeric"','','mkPark');
  h += field('mkGroceries','Packed food, per person','number','min="0" max="60" step="0.5" inputmode="decimal"','','mkGroceries');
  h += field('mkParkFood','Food bought in the park, per person','number','min="0" max="120" step="1" inputmode="numeric"','','mkParkFood');
  h += '<div class="f"><label class="chk" for="mkLL"><input id="mkLL" type="checkbox"><span>Add Lightning Lane Multi Pass <small>(about $45 each, not recommended)</small></span></label>'+(T.fields.mkLL?'<details class="est"><summary>Estimate &amp; source</summary><p><b>Estimate.</b> '+T.fields.mkLL.est+' <i>(checked '+T.disney.checked+')</i></p><p>'+T.fields.mkLL.src.map(link).join(' \u00b7 ')+'</p></details>':'')+'</div>';
  h += '</div><div id="mkNote" class="banner" hidden></div>';
  $('inputs').innerHTML = h;
}
function buildPresets(){
  var h = ''; Object.keys(T.presets).forEach(function(p){ var f = PRESET_FUN[p] || {emo:'',tag:''};
    h += '<button type="button" class="preset" data-p="'+p+'" aria-pressed="false"><span class="emo" aria-hidden="true">'+f.emo+'</span><b>'+T.presets[p].label+'</b><span id="pt-'+p+'"></span><small>'+f.tag+'</small></button>'; });
  $('presets').innerHTML = h;
  $('presets').addEventListener('click',function(e){ var b = e.target.closest('.preset'); if(!b) return; applyPreset(S,b.dataset.p); save(); syncInputs(); render(); burst(b, true); });
}
var IDS = LEVEL.concat(ROUTE_LEVEL).concat(STRUCT);
function syncInputs(){
  IDS.forEach(function(k){ var e = $(k); if(!e) return; if(CHECKS[k]){ e.checked = !!S[k]; return; } if(document.activeElement!==e) e.value = S[k]; });
  $('coolerOut').textContent = (+S.coolerMeals).toFixed(1).replace('.0','')+' of 3';
}
function readInputs(){
  IDS.forEach(function(k){ var e = $(k); if(!e) return; if(CHECKS[k]){ S[k] = e.checked; return; } S[k] = (e.type==='number'||e.type==='range') ? (e.value===''?'':+e.value) : e.value; });
}
function render(){
  var m = model(S), it = itinerary(S,m);
  // presets
  Object.keys(T.presets).forEach(function(p){ $('pt-'+p).textContent = money(presetTotal(p)); });
  var cur = null; Object.keys(T.presets).forEach(function(p){ if(LEVEL.every(function(k){ return +S[k] === T.presets[p][k]; })) cur = p; });
  document.querySelectorAll('.preset').forEach(function(b){ b.setAttribute('aria-pressed', String(b.dataset.p===cur)); });
  $('presetNote').textContent = cur ? T.presets[cur].label+' = '+(PRESET_FUN[cur]||{}).tag+'. Tweak any number below to make it your own.' : 'Custom plan: you edited a preset. Tap one above to start from it again.';
  // total
  $('total').textContent = money(m.total); $('miniTotal').textContent = money(m.total);
  var perDay = m.total / m.days;
  $('totalSub').textContent = money(m.total/m.trav)+' per traveler \u00b7 '+money(perDay)+' per day \u00b7 '+m.days+' days, '+(m.stopNights*1+m.n)+' hotel nights';
  if($('heroTotal')){ $('heroTotal').textContent = money(m.total); $('heroTotalSub').textContent = $('totalSub').textContent; }
  var cats = m.cats.filter(function(c){ return c.v > 0.5; });
  $('stack').innerHTML = cats.map(function(c){ return '<i title="'+c.n+'" style="width:'+(c.v/m.total*100).toFixed(2)+'%;background:var('+CAT_COLORS[c.k]+')"></i>'; }).join('');
  var max = Math.max.apply(null,cats.map(function(c){return c.v;}).concat([1]));
  $('cats').innerHTML = cats.map(function(c){
    return '<li><span class="dot" style="background:var('+CAT_COLORS[c.k]+')"></span><span>'+c.n+'<span class="why">'+c.w+'</span><div class="bar" style="width:'+(c.v/max*100).toFixed(1)+'%;background:var('+CAT_COLORS[c.k]+');opacity:.55"></div></span><span class="amt">'+money(c.v)+'</span></li>';
  }).join('');
  var allRestTotal = m.meals * (+S.restMeal||0);
  var saving = allRestTotal - (m.foodRest + m.foodCool);
  $('save').hidden = m.coolerMeals <= 0;
  $('save').textContent = '🥪 Bringing food for about '+Math.round(m.coolerMeals)+' of '+m.meals+' meals saves roughly '+money(Math.max(0,saving))+' compared with eating every meal at a restaurant.';
  // itinerary
  try{ if(window.TravelWeather) window.TravelWeather.update(it, m, S); }catch(e){}
  $('days').innerHTML = it.days.map(function(d){
    return '<li><div class="d">'+fmtD(d.date)+' \u00b7 '+d.title+(d.tag==='GAME'?'<span class="tag">GAME DAY</span>':'')+(d.tag==='DISNEY'?'<span class="tag tag-mk">DISNEY DAY</span>':'')+'</div>'+d.lines.map(function(l){ return '<div class="t">'+l+'</div>'; }).join('')+'</li>';
  }).join('');
  var sn = $('shapeNote');
  var msgs = [];
  if(!it.gameOK) msgs.push('Heads up: with these dates you would not be in Orlando on game night (Tue Dec 29). Arrive on or before Dec 29 and check out after it.');
  if(m.dEach===1) msgs.push('A 1-day drive is ~19 h of driving each way. It saves hotel money but is a very long day; the 2-day plan is the comfortable choice.');
  sn.hidden = !msgs.length; sn.className = 'banner'; sn.innerHTML = msgs.join('<br>');
  var mn = $('mkNote');
  if(mn){
    mn.hidden = !(S.mkOn && !m.mkOK);
    mn.innerHTML = 'The Magic Kingdom day (Mon Dec 28) is not a full Orlando day with these dates, so its costs are left out. Arrive by Sun Dec 27 and stay through Dec 29.';
    var mf = $('mkFields'); if(mf) mf.classList.toggle('off', !m.mkActive);
  }
  renderDisney(m);
  var st = m.stop; $('stopWhy').innerHTML = '<b>'+st.name+':</b> '+st.why+' <i>'+st.hotel+'.</i>'; $('stopWhy').style.display = m.dEach===2 ? '' : 'none';
  $('coolerOut').textContent = (+S.coolerMeals).toFixed(1).replace('.0','')+' of 3';
  var RR = routeObj(S.routeChoice);
  if($('routePath')) $('routePath').textContent = RR.path + ' ' + RR.note;
  if($('gasTable')){
    var hasMi = RR.gasByState[0][2] != null;
    $('gasTable').innerHTML = '<table><tr><th>State</th><th class="n">Regular, $/gal</th>'+(hasMi?'<th class="n">Miles (one way)</th>':'')+'</tr>'+RR.gasByState.map(function(r){ return '<tr><td>'+r[0]+'</td><td class="n">'+r[1].toFixed(2)+'</td>'+(hasMi?'<td class="n">~'+r[2]+'</td>':'')+'</tr>'; }).join('')+'</table><p>'+RR.gasNote+'</p>';
  }
  celebrate();
}
function ul(a){ return '<ul>'+a.map(function(x){ return '<li>'+x+'</li>'; }).join('')+'</ul>'; }
function srcs(a){ return '<details class="est mk-src"><summary>Sources ('+a.length+')</summary><p>'+a.map(link).join(' \u00b7 ')+'</p></details>'; }
function buildDisney(){
  var D = T.disney, c = $('disney'); if(!c) return;
  var tp = D.ticket.price, tx = tp*(1+D.taxRate);
  c.innerHTML = '<h2><span class="ico">🏰</span>Magic Kingdom day: '+D.dateLabel+'</h2>'
  + '<p class="mk-lead" id="mkLead"></p>'
  + '<div class="btns"><button type="button" class="sec" id="mkToggle"></button></div>'
  + '<div class="mk-sum" id="mkSum"></div>'
  + '<div class="mk-grid">'
  + '<div class="mk-box"><h3>🎟️ Tickets</h3><p><b>$'+tp+' per person</b> for a 1-day, 1-park Magic Kingdom ticket on '+D.ticket.date+' (ages 10+), before 6.5% tax: <b>$'+tx.toFixed(2)+' each, $'+(tx*4).toFixed(2)+' for four</b>. This is Disney\u2019s date-based peak price for Christmas week.</p>'
  + '<p>A child who is still 9 on the day pays the child price (about $5 less, estimate). The budget counts all four at the adult price unless you enter a number in section 6.</p>'
  + '<p><b>Is there a real discount?</b> Not on 1-day tickets. Undercover Tourist and Get Away Today discount multi-day tickets; for one day they cost $3 to $10 more than Disney. The one real saving is paying Disney with discounted Disney gift cards (Target Circle Card 5%, about $45 here; Costco about 10% when stocked).</p>'
  + '<p>No park reservation is needed for a regular date-based ticket. Buy soon: Magic Kingdom 1-day tickets are already sold out for Dec 25 and Dec 31.</p>'
  + srcs(D.ticket.src.concat(D.ticket.resellerSrc, D.ticket.giftSrc, D.ticket.noReservation)) + '</div>'
  + '<div class="mk-box"><h3>⚡ Add-ons: worth it?</h3>'
  + ul(['<b>Lightning Lane Multi Pass: skip.</b> $45 each on Dec 28 ($180 plus tax for four), tying Magic Kingdom\u2019s all-time high.',
        '<b>Early Entry: not for you.</b> It is for Disney Resort hotel guests (30 minutes early). Arrive at opening instead.',
        '<b>Extended evening hours: not at Magic Kingdom on Dec 28.</b> Resort guests only, and only EPCOT has them that night.',
        '<b>Park hours:</b> '+D.hours+'.'])
  + srcs(D.addons.src) + '</div>'
  + '<div class="mk-box"><h3>🚗 Parking</h3><p><b>$35</b> standard for a car, tax included, at the Transportation and Ticket Center. You then take the monorail or ferry to the gate, so allow extra time. Parking is free only for Disney Resort hotel guests.</p>'
  + '<p><b>Cheaper tricks?</b> None that work. Parking at Disney Springs is free, but there is no bus from Disney Springs to the theme parks, and since June 28, 2026 its resort buses and boats are limited to resort guests and people with dining reservations. A hotel shuttle or rideshare from downtown Orlando is unlikely to beat $35 for four (not checked).</p>'
  + srcs(D.parking.src) + '</div>'
  + '<div class="mk-box"><h3>🎒 Bag checklist</h3><p class="mk-h">Yes, bring</p>'+ul(D.bag.ok)+'<p class="mk-h">Leave behind</p>'+ul(D.bag.no)+srcs(D.bag.src)+'</div>'
  + '<div class="mk-box"><h3>🥪 Food plan from home</h3>'+ul(D.food.plan)+'<p><b>Free water:</b> ask for a cup of ice water at any quick-service counter that sells fountain drinks, and use the drinking fountains. Bottled water is about $4.25.</p>'+srcs(D.food.src)+'</div>'
  + '<div class="mk-box"><h3>👥 How crowded?</h3><p>'+D.crowd.text+'</p><p>Plan: breakfast first, be at the gate before opening, ride the headline attractions in the first 90 minutes, eat your packed lunch at midday while lines peak, and use free parades, decorations and the castle for the afternoon.</p>'+srcs(D.crowd.src)+'</div>'
  + '</div>'
  + '<h3 class="mk-h3">💡 Top money-saving tricks</h3><ol class="mk-tricks">'+D.tricks.map(function(t){ return '<li>'+t+'</li>'; }).join('')+'</ol>'
  + '<p class="small">Disney facts checked '+D.checked+'. Prices change without notice, and ticket and Multi Pass prices are date-based. Unofficial fan planner; confirm everything at the Walt Disney World website before you pay.</p>';
  $('mkToggle').addEventListener('click', function(){ var e = $('mkOn'); e.checked = !e.checked; e.dispatchEvent(new Event('input',{bubbles:true})); });
}
function renderDisney(m){
  var lead = $('mkLead'), sum = $('mkSum'), tg = $('mkToggle'); if(!lead) return;
  var on = !!S.mkOn;
  tg.textContent = on ? 'Turn the Disney day off' : 'Add the Disney day to the budget';
  if(!on){ lead.textContent = 'The Disney day is off, so no Disney costs are in the budget. The research below is here if you want it.'; sum.innerHTML = ''; return; }
  if(!m.mkOK){ lead.textContent = 'With these dates Monday Dec 28 is not a full Orlando day, so Disney is left out of the budget.'; sum.innerHTML = ''; return; }
  lead.textContent = 'Disney day in this plan, for '+m.trav+' travelers (change the numbers in section 6):';
  var rows = [['Tickets (with tax)', m.tix], ['Parking', m.mkPark], ['Food (packed + in the park)', m.mkFood]];
  if(m.ll > 0) rows.splice(1,0,['Lightning Lane Multi Pass', m.ll]);
  sum.innerHTML = rows.map(function(r){ return '<div><span>'+r[0]+'</span><b>'+money(r[1])+'</b></div>'; }).join('') + '<div class="mk-tot"><span>Disney day total</span><b>'+money(m.mkTotal)+'</b></div>';
}
function buildStatic(){
  $('tips').innerHTML = T.tips.map(function(t){ return '<li>'+t+'</li>'; }).join('');
  $('sources').innerHTML = T.routes.map(function(r){ return '<li>Route ('+r.name+'): '+r.path+' '+r.note+'</li><li>Overnight hotels ('+r.name+'): '+r.hotelEst+' '+r.hotelSrc.map(link).join(' \u00b7 ')+'</li><li>Tolls ('+r.name+'): '+r.tollNote+' '+r.tollSources.map(link).join(' \u00b7 ')+'</li>'; }).join('')
    + '<li>Routing engines: '+T.routeSources.map(link).join(' \u00b7 ')+'</li>'
    + Object.keys(T.fields).map(function(k){ var f = T.fields[k]; if(k==='stopHotel'||k==='tolls') return ''; return f.src.length ? '<li>'+f.name+': '+f.src.map(link).join(' \u00b7 ')+'</li>' : '<li>'+f.name+': planning assumption (no source).</li>'; }).join('')
    + '<li>Gas: '+T.gasSources.map(link).join(' \u00b7 ')+'</li>' + (T.game && T.game.sources ? '<li>Game: '+T.game.sources.map(link).join(' \u00b7 ')+'</li>' : '');
}
/* ---------- sprinkle burst ---------- */
var COLORS = ['#ff7300','#d9c39a','#8c857a','#efe0c6','#ff9a47','#b9b1a4'];
var reduceMotion = false; try{ reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){}
function burst(el, big){
  if(reduceMotion) return;
  var box = $('burst'); if(!box) return;
  var r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : {left:innerWidth/2,top:innerHeight/2,width:0,height:0};
  var cx = r.left + r.width/2, cy = r.top + r.height/2, n = big ? 26 : 14;
  for(var i=0;i<n;i++){
    var s = document.createElement('i'); s.style.left = cx+'px'; s.style.top = cy+'px'; s.style.background = COLORS[i%COLORS.length];
    box.appendChild(s);
    var ang = Math.random()*Math.PI*2, dist = (big?70:45) + Math.random()*(big?110:60), dx = Math.cos(ang)*dist, dy = Math.sin(ang)*dist + 40, rot = (Math.random()*720-360);
    (function(s){
      if(s.animate){ s.animate([{transform:'translate(-50%,-50%) rotate(0deg)',opacity:1},{transform:'translate(calc(-50% + '+dx+'px), calc(-50% + '+(dy-30)+'px)) rotate('+(rot/2)+'deg)',opacity:1,offset:.6},{transform:'translate(calc(-50% + '+dx*1.15+'px), calc(-50% + '+(dy+70)+'px)) rotate('+rot+'deg)',opacity:0}],{duration:800+Math.random()*300,easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish = function(){ s.remove(); }; }
      else setTimeout(function(){ s.remove(); }, 1100);
    })(s);
  }
  setTimeout(function(){ while(box.firstChild) box.removeChild(box.firstChild); }, 1600);
}
var lastTotal = null, celebTimer = null;
function celebrate(){
  var t = $('total').textContent;
  if(lastTotal !== null && t !== lastTotal){
    var card = $('toaster'); card.classList.remove('popping','jumping'); void card.offsetWidth; card.classList.add('popping','jumping');
    clearTimeout(celebTimer);
    celebTimer = setTimeout(function(){
    var mini = $('minibar'); var vis = mini && getComputedStyle(mini).display !== 'none' && $('total').getBoundingClientRect().top < 0;
    burst(vis ? $('miniTotal') : $('total'), false);
    }, 450);
  }
  lastTotal = t;
}

/* ---------- wire up ---------- */
buildHeader(); buildInputs(); buildPresets(); buildStatic(); buildDisney(); syncInputs();
$('inputs').addEventListener('input',function(e){
  var id = e.target.id;
  if(id==='vehicle'){ var v = T.vehicles.filter(function(x){return x.id===e.target.value;})[0]; if(v && v.mpg){ S.mpg = v.mpg; $('mpg').value = v.mpg; } }
  if(id==='mpg'){ var match = T.vehicles.filter(function(x){return x.mpg===+e.target.value;})[0]; S.vehicle = match ? match.id : 'custom'; $('vehicle').value = S.vehicle; }
  if(id==='routeChoice'){ switchRoute(S, e.target.value); buildInputs(); syncInputs(); save(); render(); return; }
  readInputs(); if(id==='vehicle'){ S.mpg = +$('mpg').value; }
  save(); render();
});
$('reset').addEventListener('click',function(){ if(confirm('Reset this plan to the default Balanced plan?')){ try{ localStorage.removeItem(KEY); }catch(e){} S = freshState(); buildInputs(); syncInputs(); render(); burst($('reset'), true); } });
$('copy').addEventListener('click',function(){
  var m = model(S), t = T.title+' budget: '+money(m.total)+' ('+m.trav+' travelers)\n'+m.cats.filter(function(c){return c.v>0.5;}).map(function(c){ return c.n+': '+money(c.v); }).join('\n');
  (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function(){ $('copy').textContent = 'Copied'; setTimeout(function(){ $('copy').textContent = 'Copy summary'; },1500); }).catch(function(){ prompt('Copy this summary:',t); });
});
render();
})();
