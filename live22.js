/* v22: only bettable sport elements.
   Every odds button carries the BetBy selection (eventId / marketId / specifier / outcomeId / k).
   Tap = BetBy deeplink: 100xbet.live/sports?bt-path=<path>?btBets=<selection>  -> the brand's sportsbook opens with the
   selection already in the Betslip (same format BetBy's own external banners/widgets hand to onOutcomeClick).
   Live: brand feed v4 (same public feed the sportsbook reads). Starting soon: BetBy Promo Feed (official feed for
   showing odds outside the sportsbook). If a feed is unreachable, the baked snapshot (with real ids) stays, labelled. */
(function(){
var BR='2639040711848235010',Q=new URLSearchParams(location.search),API='https://api.invisiblesport.com/api/';
var AO=Q.get('api')||(window.LIVE22_API||'');if(/^(https:\/\/|\.\/)[^\s"'<>]+\/$/.test(AO))API=AO;
var LIVE_MS=+(Q.get('poll')||15000),PF_MS=600000,FRESH=20*60;
var LV={top:{},rest:{}},VER={},S={},C={},T={},ST={},OLD={},ok=false,lastOk=0,fails=0,UP=null,upAt=0;
var STA={1:'P1',2:'P2',3:'P3',6:'1H',7:'2H',13:'Q1',14:'Q2',15:'Q3',16:'Q4',31:'HT',40:'OT',445:'Break',8:'Set 1',9:'Set 2',10:'Set 3'};
var SPN={'Soccer':'Football'},ORDER=['Soccer','Basketball','Tennis','Ice Hockey','Cricket','Volleyball','Table Tennis','American Football','Handball','Baseball'];
var TOPT={'Premier League':1,'LaLiga':1,'Serie A':1,'Bundesliga':1,'Ligue 1':1,'UEFA Champions League':1,'UEFA Europa League':1,'National Hockey League':1,'NBA':1,'NFL':1,'Eredivisie':1,'FA Cup':1};
function $(i){return document.getElementById(i)}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fo(k){return (+k).toFixed(2)}
function J(u,nc){return fetch(API+u,nc?{cache:'no-store'}:{}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json()})}
function meta(d){Object.assign(S,d.sports||{});Object.assign(C,d.categories||{});Object.assign(T,d.tournaments||{})}
function merge(D,ev){for(var k in (ev||{})){var e=ev[k];if(e===null){delete D[k];continue}if(e.desc)D[k]=e;else if(D[k]){for(var f in e)D[k][f]=e[f]}}}
function sync(kind,store,idx){var jobs=[];['top','rest'].forEach(function(sub){var vs=idx[sub+'_events_versions']||[],key=kind+sub,had=VER[key]||[];
  var reset=!had.length||had[0]!==vs[0];var todo=reset?vs:vs.filter(function(v){return had.indexOf(v)<0});
  if(!todo.length)return;var tgt=reset?{}:store[sub],empty=false;
  jobs.push(todo.reduce(function(p,v,i){return p.then(function(){return J('v4/'+kind+'/brand/'+BR+'/en/'+v).then(function(d){meta(d);if(reset&&i===0&&!d.events)empty=true;merge(tgt,d.events)})})},Promise.resolve()).then(function(){
   if(reset&&empty)return;store[sub]=tgt;VER[key]=vs.slice()}))});
 return Promise.all(jobs)}
function all(store){var o={};for(var s in store)for(var k in store[s])o[k]=store[s][k];return o}
function sp(e){return (S[e.desc.sport]||{}).name||''}
function cat(e){return (C[e.desc.category]||{}).name||''}
function tour(e){return (T[e.desc.tournament]||{}).name||''}
function odds(e){var m=(((e.markets||{})['1']||{})['']||{});var o=['1','2','3'].map(function(k){var x=m[k]||{};return x.b?null:x.k});return o.every(function(k){return k&&+k>1})?o:null}
function bad(nm,o){if(/AQA|Test1|Test2|Betflow|4042|^Team[A-Za-z0-9]{5}\b|Lottery|\bPl1\b/.test(nm))return true;return !!(o&&o[0]===o[1]&&o[1]===o[2])}
function cts(cl){var t=cl.timestamp||0;return t>1e11?t/1000:t}
function fresh(e,now){var st=e.state||{},cl=st.clock;if(st.status===3)return false;if(cl&&cl.timestamp)return now-cts(cl)<FRESH;return true}
function clock(e,now){var st=e.state||{},cl=st.clock,s=STA[st.match_status]||(ST[st.match_status]||'');var t='';
 if(cl&&cl.match_time){var p=cl.match_time.split(':'),sec=(+p[0])*60+(+p[1]||0);if(!cl.stopped&&cl.timestamp)sec+=Math.max(0,Math.min(600,now-cts(cl)));
  var s2=sp(e);t=(s2==='Soccer'||s2==='FIFA'||s2==='FC 26'||/eSoccer/.test(cat(e)))?Math.floor(sec/60)+"'":Math.floor(sec/60)+':'+('0'+Math.floor(sec%60)).slice(-2)}
 return t?(s?t+' · '+s:t):(s||'Live')}
function lg(s,c,t){t=(t||'').split(' (')[0];if(/^Test Series/.test(t))t='Test Series';t=t==='National Hockey League'?'NHL':t;return (/^e/.test(c)?c:(SPN[s]||s))+' · '+t}
function rank(e){var s=sp(e),i=ORDER.indexOf(s);return (e.desc.virtual?100:0)+(/^e|\(E\)/.test(cat(e)+e.desc.competitors[0].name)?50:0)+(i<0?40:i)}
function sc(e,i){var s=e.score||{};var v=i?s.away_score:s.home_score;return v==null?'':String(v)}
// normalised match: {id,lg,ck,h,a,hs,as,o:[k1,kx,k2]}
function normLive(e,now){var c=e.desc.competitors;return {id:e.desc.id||e._k,lg:lg(sp(e),cat(e),tour(e)),ck:clock(e,now),h:c[0].name,a:c[1].name,hs:sc(e,0),as:sc(e,1),o:odds(e)}}
// BetBy selection deeplink (bt-path is what 100xbet.live/sports hands to BTRenderer as `url`)
function link(id,oc,k){var sel=[{eventId:String(id),marketId:'1',specifier:'',outcomeId:oc,k:String(k)}];
 var path='/?btBets='+encodeURIComponent(encodeURIComponent(JSON.stringify(sel)));return 'https://100xbet.live/sports?bt-path='+encodeURIComponent(path)}
window.bt22link=link;
function obtn(m,cls){var prev=OLD[m.id]||[];return ['1','X','2'].map(function(l,i){var oc=String(i+1),k=m.o[i];
  var d=prev[i]?(+k>+prev[i]?' up':(+k<+prev[i]?' dn':'')):'';var nm=i===0?m.h:(i===1?'Draw':m.a);
  return '<a class="'+cls+d+' bt" href="'+esc(link(m.id,oc,k))+'" data-bt="1" data-sel="'+esc(nm+' · '+m.h+' – '+m.a)+'" data-k="'+fo(k)+'" data-t="Odds '+l+' '+fo(k)+'"><small>'+l+'</small>'+fo(k)+'</a>'}).join('')}
function rowLive(m){var prevS=OLD['s'+m.id]||'',cur=m.hs+':'+m.as,chg=prevS&&prevS!==cur?' class="chg"':'';
 return '<div class="sl-r" data-t="'+esc(m.h)+' – '+esc(m.a)+'"><div class="sl-mh"><span class="sl-lg">'+esc(m.lg)+'</span><span class="sl-ck"><i class="sl-rd"></i>'+esc(m.ck)+'</span></div><div class="sl-mb"><div class="sl-tm"><div><span>'+esc(m.h)+'</span><b'+chg+'>'+esc(m.hs)+'</b></div><div><span>'+esc(m.a)+'</span><b'+chg+'>'+esc(m.as)+'</b></div></div><div class="sl-od">'+obtn(m,'sl-o')+'</div></div></div>'}
function rowSw(m,i){return '<div class="lsw-m" data-i="'+i+'"><div class="lsw-mh"><span class="lsw-lv">LIVE</span><span class="lsw-lg">'+esc(m.lg)+'</span><span class="lsw-ck">'+esc(m.ck)+'</span></div><div class="lsw-mb"><div class="lsw-tm"><div><span>'+esc(m.h)+'</span><b>'+esc(m.hs)+'</b></div><div><span>'+esc(m.a)+'</span><b>'+esc(m.as)+'</b></div></div><div class="lsw-od">'+obtn(m,'lsw-o')+'</div></div></div>'}
function rowUp(m){return '<div class="up-c" data-t="'+esc(m.h)+' – '+esc(m.a)+'"><div class="up-h"><span>'+esc(m.lg)+'</span><b>'+when(m.ts)+'</b></div><div class="up-tm"><span>'+esc(m.h)+'</span><span>'+esc(m.a)+'</span></div><div class="up-od">'+obtn(m,'sl-o')+'</div></div>'}
function paint(live,up,full){
 if(live.length){if(full){$('stk').innerHTML=live.slice(0,3).map(rowSw).join('');window.lobbyShowM&&lobbyShowM()}
  $('lvL').innerHTML=live.slice(0,5).map(rowLive).join('')}
 if(up&&up.length)$('upL').innerHTML=up.slice(0,6).map(rowUp).join('');
 live.concat(up||[]).forEach(function(m){OLD[m.id]=m.o;OLD['s'+m.id]=m.hs+':'+m.as})}
function render(full){var now=Date.now()/1000,L=all(LV),live=[];if(!Object.keys(L).length)return;
 for(var k in L){var e=L[k];if(!e||!e.desc)continue;e._k=k;var o=odds(e);if(!o||!fresh(e,now))continue;
  if(bad(e.desc.competitors.map(function(c){return c.name}).join(' ')+tour(e)+cat(e)+sp(e),o))continue;live.push(e)}
 live.sort(function(a,b){return rank(a)-rank(b)||a.desc.scheduled-b.desc.scheduled});
 var M=live.map(function(e){return normLive(e,now)});paint(M,full?UP:null,full);
 window.__snap22={live:M.slice(0,5),up:(UP||[]).slice(0,6)};window.__live22={live:M.length,rows:M.slice(0,5).map(function(m){return m.h+' '+m.hs+':'+m.as+' '+m.ck+' '+m.o.join('/')}),up:(UP||[]).slice(0,6).map(function(m){return m.h+' '+m.o.join('/')})}}
// Promo Feed -> "Starting soon" (prematch, main market 1X2)
function promo(d){var D={},MK={},now=Date.now()/1000,out=[];(d.items||[]).forEach(function(x){var id=x[0][0];if(x[0][1]==='desc')D[id]=x[1];else if(x[0][1]==='market'&&x[0][2]==='1')MK[id]=x[1]});
 for(var id in D){var e=D[id],m=(MK[id]||{})[''];if(!m)continue;var o=['1','2','3'].map(function(k){return (m[k]||{}).k});if(!o.every(function(k){return k&&+k>1}))continue;
  var s=e.sport.name,c=e.category.name,t=e.tournament.name;if(ORDER.indexOf(s)<0||/^e|Virtual|Simulated/.test(c+' '+t)||/\(E\)|\(/.test(e.competitors[0].name))continue;
  if(e.scheduled<now+120||bad(e.competitors.map(function(x){return x.name}).join(' ')+t,o))continue;
  out.push({id:id,lg:lg(s,c,t),ts:e.scheduled,h:e.competitors[0].name,a:e.competitors[1].name,hs:'',as:'',o:o,top:!!TOPT[t]})}
 var top=out.filter(function(m){return m.top}).sort(function(a,b){return a.ts-b.ts});
 if(top.length<6)top=top.concat(out.filter(function(m){return !m.top&&/^Football/.test(m.lg)}).sort(function(a,b){return a.ts-b.ts}));return top.slice(0,6)}
function when(ts){var f=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Lusaka',weekday:'short',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false});
 var d=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Lusaka'});var a=d.format(new Date(ts*1000)),b=d.format(new Date());
 var hm=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Lusaka',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(ts*1000));
 var dd=Math.round((Date.parse(a)-Date.parse(b))/864e5);return (dd===0?'Today':dd===1?'Tomorrow':f.format(new Date(ts*1000)).split(',')[0])+', '+hm}
function status(){var el=$('fst'),t=$('fstT'),sn=(window.SNAP22||{}).at||'';if(ok){var ago=Math.round((Date.now()-lastOk)/1000);el.className='fst ok';t.textContent='Live odds · updated '+new Date(lastOk).toLocaleTimeString('en-GB',{timeZone:'Africa/Lusaka'})+' CAT ('+ago+' s ago) · tap = bet slip'}
 else if(!fails){el.className='fst';t.textContent='Connecting to live feed… · snapshot '+sn}else{el.className='fst off';t.textContent='Snapshot '+sn+' · live feed unavailable here'}}
function tick(){var now=Date.now();
 if(now-upAt>PF_MS){upAt=now;J('v1/promofeed/brand/'+BR+'/en').then(function(d){var u=promo(d);if(u.length){UP=u;if(!ok)paint([],UP,true);else render(true)}}).catch(function(){upAt=now-PF_MS+60000})}
 J('v4/live/brand/'+BR+'/en/0',true).then(function(idx){return sync('live',LV,idx)})
 .then(function(){if(Object.keys(all(LV)).length){ok=true;lastOk=Date.now();render(true)}fails=0;status()}).catch(function(err){fails++;console.warn('live22',err&&err.message);status()})
 .then(function(){setTimeout(tick,fails?Math.min(300000,LIVE_MS*Math.pow(2,fails)):(ok?LIVE_MS:4000))})}
// baked snapshot with real selection ids (fallback)
if(window.SNAP22){paint(SNAP22.live||[],SNAP22.up||[],true)}
J('v1/descriptions/statuses/en').then(function(d){ST=d||{}}).catch(function(){});
setInterval(function(){status();if(ok)render(false)},5000);
if(!Q.get('nolive'))tick();status();
})();
