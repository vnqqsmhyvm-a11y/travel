/* Weather strip for the travel planner. Data: Open-Meteo (free, no key, CORS-enabled), fetched client-side.
   Live forecast when the date is inside the forecast window (~16 days); otherwise "typical" weather =
   average of the same calendar date over the last 5 years from the Open-Meteo historical archive. */
(function(){
'use strict';
var strip = document.getElementById('wxStrip'), box = document.getElementById('wx'), detail = document.getElementById('wxDetail');
if(!strip || !window.fetch) return;
var PLACES = {
  tulsa:       { name:'Tulsa',        lat:36.154, lon:-95.993, tz:'America/Chicago' },
  hattiesburg: { name:'Hattiesburg',  lat:31.327, lon:-89.290, tz:'America/Chicago' },
  bham:        { name:'Birmingham',   lat:33.521, lon:-86.802, tz:'America/Chicago' },
  mont:        { name:'Montgomery',   lat:32.367, lon:-86.300, tz:'America/Chicago' },
  orlando:     { name:'Orlando',      lat:28.538, lon:-81.379, tz:'America/New_York' }
};
var CACHE_TTL = 3*3600*1000, YEARS = [2021,2022,2023,2024,2025];
var mem = {}, inflight = {}, lastSig = '', selected = null, lastDays = [];

function lsGet(k){ try{ var o = JSON.parse(localStorage.getItem(k)); if(o && Date.now()-o.t < CACHE_TTL) return o.d; }catch(e){} return null; }
function lsSet(k,d){ try{ localStorage.setItem(k, JSON.stringify({t:Date.now(), d:d})); }catch(e){} }
function getJSON(url){
  var c = mem[url] || lsGet('travel:wx:'+url); if(c){ mem[url] = c; return Promise.resolve(c); }
  if(inflight[url]) return inflight[url];
  var ctl = window.AbortController ? new AbortController() : null;
  var to = setTimeout(function(){ if(ctl) ctl.abort(); }, 12000);
  inflight[url] = fetch(url, ctl ? {signal:ctl.signal} : {}).then(function(r){ if(!r.ok) throw new Error('http '+r.status); return r.json(); })
    .then(function(d){ clearTimeout(to); mem[url] = d; lsSet('travel:wx:'+url, d); delete inflight[url]; return d; })
    .catch(function(e){ clearTimeout(to); delete inflight[url]; throw e; });
  return inflight[url];
}
var UNITS = '&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch';
function fcURL(p){ return 'https://api.open-meteo.com/v1/forecast?latitude='+p.lat+'&longitude='+p.lon+'&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&hourly=temperature_2m,precipitation_probability,wind_speed_10m&timezone='+encodeURIComponent(p.tz)+'&forecast_days=16'+UNITS; }
function histURL(p,y,md){ return 'https://archive-api.open-meteo.com/v1/archive?latitude='+p.lat+'&longitude='+p.lon+'&start_date='+y+'-'+md+'&end_date='+y+'-'+md+'&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max&hourly=temperature_2m,wind_speed_10m&timezone='+encodeURIComponent(p.tz)+UNITS; }

function emoji(code, rain){
  if(code==null) return '🌡️';
  if(code<=1) return '☀️'; if(code===2) return '⛅'; if(code===3) return '☁️';
  if(code===45||code===48) return '🌫️';
  if(code>=95) return '⛈️';
  if((code>=71&&code<=77)||code===85||code===86) return '🌨️';
  if(code>=51) return '🌧️';
  return '🌡️';
}
function desc(code){
  if(code==null) return '';
  if(code===0) return 'Clear'; if(code===1) return 'Mostly clear'; if(code===2) return 'Partly cloudy'; if(code===3) return 'Overcast';
  if(code===45||code===48) return 'Fog'; if(code>=95) return 'Thunderstorms';
  if((code>=71&&code<=77)||code===85||code===86) return 'Snow';
  if(code>=80&&code<=82) return 'Showers'; if(code>=51&&code<=57) return 'Drizzle'; if(code>=61&&code<=67) return 'Rain';
  return '';
}
function mode(arr){ var c={},best=null,bn=0; arr.forEach(function(v){ if(v==null) return; c[v]=(c[v]||0)+1; if(c[v]>bn){bn=c[v];best=v;} }); return best; }
function avg(a){ a=a.filter(function(v){return v!=null&&isFinite(v);}); return a.length ? a.reduce(function(x,y){return x+y;},0)/a.length : null; }
function r0(v){ return v==null ? '–' : Math.round(v)+'°'; }
function isoOf(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }

/* Build the list of trip days with the place whose weather matters that day (where the day ends / is spent). */
function tripDays(it, m, S){
  var stopId = PLACES[S.stop] ? S.stop : 'hattiesburg';
  var out = [], days = it.days, nDays = days.length, dEach = m.dEach;
  days.forEach(function(d, i){
    var place, label;
    var isDown1 = i===0, isReturnLast = i===nDays-1;
    if(dEach===2){
      if(i===0){ place=stopId; label='Depart Tulsa'; }
      else if(i===nDays-2){ place=stopId; label='Return · '+PLACES[stopId].name; }
      else if(isReturnLast){ place='tulsa'; label='Home'; }
      else { place='orlando'; label='Orlando'; }
    } else {
      if(isDown1){ place='orlando'; label='Drive · Orlando'; }
      else if(isReturnLast){ place='tulsa'; label='Home'; }
      else { place='orlando'; label='Orlando'; }
    }
    var dt = d.date;
    out.push({ date: isoOf(dt), wd: dt.toLocaleDateString('en-US',{weekday:'short'}), md: dt.toLocaleDateString('en-US',{month:'numeric',day:'numeric'}),
      place: place, label: (d.tag==='DISNEY' && place==='orlando') ? 'Magic Kingdom' : label, game: d.tag==='GAME', mk: d.tag==='DISNEY' });
  });
  return out;
}

function liveFor(p, date){
  return getJSON(fcURL(p)).then(function(d){
    var i = d.daily.time.indexOf(date); if(i<0) return null;
    var res = { typical:false, code:d.daily.weather_code[i], hi:d.daily.temperature_2m_max[i], lo:d.daily.temperature_2m_min[i],
      rain:d.daily.precipitation_probability_max[i], wind:d.daily.wind_speed_10m_max[i] };
    var h = d.hourly.time.indexOf(date+'T17:00');
    if(h>=0){ res.kick = d.hourly.temperature_2m[h]; res.kickRain = d.hourly.precipitation_probability[h]; }
    var e = d.hourly.time.indexOf(date+'T18:00'); if(h>=0 && e>=0) res.kick = (d.hourly.temperature_2m[h]+d.hourly.temperature_2m[e])/2; // ~5:30 PM
    return res;
  });
}
function typicalFor(p, date){
  var md = date.slice(5);
  return Promise.all(YEARS.map(function(y){ return getJSON(histURL(p,y,md)).catch(function(){ return null; }); })).then(function(list){
    list = list.filter(function(d){ return d && d.daily && d.daily.time.length; });
    if(list.length < 2) throw new Error('no history');
    var hi=[],lo=[],codes=[],wet=0,wind=[],kick=[];
    list.forEach(function(d){
      hi.push(d.daily.temperature_2m_max[0]); lo.push(d.daily.temperature_2m_min[0]); codes.push(d.daily.weather_code[0]);
      if((d.daily.precipitation_sum[0]||0) >= 0.04) wet++;
      wind.push(d.daily.wind_speed_10m_max[0]);
      var h = d.hourly.time.indexOf(d.daily.time[0]+'T17:00'), e = d.hourly.time.indexOf(d.daily.time[0]+'T18:00');
      if(h>=0) kick.push(e>=0 ? (d.hourly.temperature_2m[h]+d.hourly.temperature_2m[e])/2 : d.hourly.temperature_2m[h]);
    });
    return { typical:true, years:list.length, code:mode(codes), hi:avg(hi), lo:avg(lo), rain:Math.round(wet/list.length*100), wind:avg(wind), kick:avg(kick) };
  });
}
function wxFor(day){
  var p = PLACES[day.place];
  return getJSON(fcURL(p)).then(function(d){
    if(d.daily.time.indexOf(day.date) >= 0) return liveFor(p, day.date);
    return typicalFor(p, day.date);
  }, function(){ return typicalFor(p, day.date); });
}

function chipHTML(day, w){
  var cls = 'wx-chip' + (w.typical?' typical':'') + (day.game?' game':'') + (day.mk?' mk':'');
  return '<button type="button" role="listitem" class="'+cls+'" data-k="'+day.date+'" aria-pressed="false" title="'+day.label+'">'
    + '<span class="wd">'+day.wd+' '+day.md+(day.game?' 🏈':'')+(day.mk?' 🏰':'')+'</span>'
    + '<span class="ic" aria-hidden="true">'+emoji(w.code)+'</span>'
    + '<span class="hl">'+r0(w.hi)+' <small>/ '+r0(w.lo)+'</small></span>'
    + '<span class="pl">'+day.label+'</span>'
    + (w.typical?'<span class="avg">avg</span>':'')
    + '</button>';
}
function detailHTML(day, w){
  var p = PLACES[day.place];
  var parts = ['<b>'+day.wd+' '+day.md+' · '+day.label+'</b>', (desc(w.code)||'')];
  if(w.rain!=null) parts.push((w.typical?'rain on ':'rain ')+Math.round(w.rain)+'%'+(w.typical?' of past years':''));
  if(w.wind!=null) parts.push('wind up to '+Math.round(w.wind)+' mph');
  if(day.game && w.kick!=null) parts.push('🏈 kickoff 4:30 PM CT / 5:30 PM ET: ~'+Math.round(w.kick)+'°'+(w.kickRain!=null?' , '+Math.round(w.kickRain)+'% rain':''));
  if(day.mk) parts.push('🏰 Magic Kingdom day: park open about 9 AM–10 PM, so dress for the cool morning and warm afternoon');
  parts.push(w.typical ? '<span class="wx-legend">typical for this date ('+w.years+'-yr avg); live forecast appears ~16 days out</span>' : '<span class="wx-legend">live forecast</span>');
  return parts.filter(Boolean).join(' · ');
}
function showDetail(k){
  var item = null; lastDays.forEach(function(x){ if(x.day.date===k) item = x; });
  if(!item){ detail.innerHTML = legend(); return; }
  selected = k;
  detail.innerHTML = detailHTML(item.day, item.w);
  Array.prototype.forEach.call(strip.querySelectorAll('.wx-chip'), function(c){ c.setAttribute('aria-pressed', String(c.dataset.k===k)); });
}
function legend(){
  var anyTyp = lastDays.some(function(x){ return x.w.typical; }), anyLive = lastDays.some(function(x){ return !x.w.typical; });
  var s = 'Tap a day for rain, wind'+(lastDays.some(function(x){return x.day.game;})?' and kickoff temperature':'')+'.';
  if(anyTyp) s += ' <span class="wx-legend">Dotted “avg” = typical weather for that date.</span>';
  return '<span class="wx-legend">'+s+'</span>';
}
strip.addEventListener('click', function(e){ var c = e.target.closest('.wx-chip'); if(!c) return; if(selected===c.dataset.k){ selected=null; detail.innerHTML=legend(); Array.prototype.forEach.call(strip.querySelectorAll('.wx-chip'), function(x){ x.setAttribute('aria-pressed','false'); }); } else showDetail(c.dataset.k); });
strip.addEventListener('mouseover', function(e){ var c = e.target.closest('.wx-chip'); if(c && !selected) { var item=null; lastDays.forEach(function(x){ if(x.day.date===c.dataset.k) item=x; }); if(item) detail.innerHTML = detailHTML(item.day, item.w); } });
strip.addEventListener('mouseleave', function(){ if(!selected) detail.innerHTML = legend(); });

var seq = 0;
function update(it, m, S){
  var days = tripDays(it, m, S);
  var sig = JSON.stringify(days);
  if(sig === lastSig) return;
  lastSig = sig;
  var my = ++seq;
  Promise.all(days.map(function(d){ return wxFor(d).then(function(w){ return {day:d, w:w}; }, function(){ return null; }); })).then(function(res){
    if(my !== seq) return;
    if(res.some(function(x){ return !x; })){ box.hidden = true; return; }
    lastDays = res; selected = null;
    strip.innerHTML = res.map(function(x){ return chipHTML(x.day, x.w); }).join('');
    detail.innerHTML = legend();
    box.hidden = false;
    box.setAttribute('data-loaded','1');
  }, function(){ if(my===seq) box.hidden = true; });
}
window.TravelWeather = { update: update };
// initial render happened before this script loaded; trigger it by re-dispatching an input event
try{ var el = document.getElementById('nights'); if(el) el.dispatchEvent(new Event('input', {bubbles:true})); }catch(e){}
})();
