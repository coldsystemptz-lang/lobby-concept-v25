/* v23: Sport/Casino pills (default Casino; ?bonus=sport|sports -> Sport), Aviator demo multiplier, 3-game category swiper, rewards demo */
(function(){
var TW=[],TICK=[];function tw(d,f,done,e){TW.push({t0:performance.now(),d:d,f:f,done:done,e:e||EO})}
function EO(x){return 1-Math.pow(1-x,3)}function EIO(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}function EB(x){var c1=1.2,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)}
function lerp(a,b,t){return a+(b-a)*t}function $(i){return document.getElementById(i)}
(function Lp(now){for(var i=TW.length-1;i>=0;i--){var w=TW[i];var p=Math.min(1,(now-w.t0)/w.d);w.f(w.e(p));if(p>=1){TW.splice(i,1);w.done&&w.done()}}TICK.forEach(function(f){f(now)});requestAnimationFrame(Lp)})(performance.now());
var Q=new URLSearchParams(location.search),toast=window.lobbyToast||function(){};
/* --- tabs: 0 = Sport, 1 = Casino --- */
var b=(Q.get('bonus')||'').toLowerCase(),t=(Q.get('tab')||'').toLowerCase();
var cur=1;if(b==='sport'||b==='sports')cur=0;if(t==='sport')cur=0;if(t==='casino')cur=1;
window.__bonusPref=(b==='sport'||b==='sports')?'sports':(b||'casino');
var th=$('th'),tabs=$('tabs'),tp=[$('tpS'),$('tpC')];
function paint(k){$('s0').classList.toggle('on',k==0);$('s1').classList.toggle('on',k==1);$('s0').setAttribute('aria-selected',k==0);$('s1').setAttribute('aria-selected',k==1)}
function place(k){var w=$('seg').offsetWidth/2-4;th.style.transform='translateX('+(k*w)+'px)'}
paint(cur);place(cur);tp[cur].classList.add('on');tp[1-cur].classList.remove('on');
window.addEventListener('resize',function(){place(cur)});
function setSeg(k,anim){if(k===cur)return;var from=cur;cur=k;paint(k);var w=$('seg').offsetWidth/2-4;
 tw(anim?520:1,function(x){th.style.transform='translateX('+lerp(from*w,k*w,x)+'px)'},null,EB);
 var pi=tp[k],po=tp[from],h0=po.offsetHeight,dir=k?1:-1;
 pi.classList.add('on');po.classList.remove('on');po.style.position='absolute';po.style.left=po.style.right='0';po.style.top='0';po.style.visibility='visible';
 var h1=pi.offsetHeight;tabs.style.height=h0+'px';tabs.style.overflow='clip';
 tw(anim?640:1,function(x){po.style.opacity=1-Math.min(1,x*1.6);po.style.transform='translateX('+(-dir*28*x)+'px)';pi.style.opacity=x;pi.style.transform='translateX('+(dir*28*(1-x))+'px)';tabs.style.height=lerp(h0,h1,x)+'px'},
  function(){po.style.cssText='';pi.style.transform='';pi.style.opacity='';tabs.style.height='';tabs.style.overflow='';window.dispatchEvent(new Event('resize'))},EIO)}
$('s0').onclick=function(){setSeg(0,true)};$('s1').onclick=function(){setSeg(1,true)};
window.lobbyTab=function(k,anim){setSeg(k,anim!==false)};
/* --- banners: a drag on the frame must not open the link --- */
var fr=$('frame'),fx=0,moved=false;fr.addEventListener('pointerdown',function(e){fx=e.clientX;moved=false});fr.addEventListener('pointermove',function(e){if(Math.abs(e.clientX-fx)>10)moved=true});
fr.addEventListener('click',function(e){if(moved){e.preventDefault();moved=false}});fr.addEventListener('dragstart',function(e){e.preventDefault()});
/* --- Aviator: illustrative multiplier animation (not real round data) --- */
var rs=performance.now(),crash=2.47,flown=false,hold=0;
TICK.push(function(now){if(cur!==1||now<hold)return;var s=(now-rs)/1000,m=Math.exp(.16*s);
 if(m>=crash){/* v26b: round over -> final multiplier shown in green as the win (no red), a few seconds, then a new round */
  if(!flown){flown=true;$('mx').textContent=crash.toFixed(2)+'x';$('mx').classList.add('win');$('avb').classList.add('win');$('cst').textContent='Last win · next round soon';hold=now+3200}
  else{crash=crash==2.47?1.86:(crash==1.86?3.12:2.47);rs=now;flown=false;$('mx').classList.remove('win','fl');$('avb').classList.remove('win');$('cst').textContent='Round in progress'}return}
 $('mx').textContent=m.toFixed(2)+'x';var tm=Math.log(crash)/.16,p=Math.min(1,s/Math.max(tm,5.6)),pts=[];
 for(var i=0;i<=24;i++){var u=i/24*p,x=u*210+4,y=86-Math.pow(u,2.1)*72;pts.push(x.toFixed(1)+','+y.toFixed(1))}
 $('crv').setAttribute('d','M'+pts.join(' L'));$('crvF').setAttribute('d','M4,90 L'+pts.join(' L')+' L'+(p*210+4).toFixed(1)+',90 Z')});
window.lobbyAviator=function(x,win){hold=1e15;$('mx').classList.toggle('win',!!win);$('avb').classList.toggle('win',!!win);setTimeout(function(){if(win)$('cst').textContent='Last win · next round soon'},0);$('mx').textContent=x.toFixed(2)+'x';$('mx').classList.remove('fl');$('cst').textContent='Round in progress';var p=.62,pts=[];for(var i=0;i<=24;i++){var u=i/24*p;pts.push((u*210+4).toFixed(1)+','+(86-Math.pow(u,2.1)*72).toFixed(1))}$('crv').setAttribute('d','M'+pts.join(' L'));$('crvF').setAttribute('d','M4,90 L'+pts.join(' L')+' L'+(p*210+4).toFixed(1)+',90 Z')};
/* --- 3-game swiper: active slide + dots --- */
var sc=$('trs'),SL=[].slice.call(sc.querySelectorAll('.tr-sl')),DT=[].slice.call($('trd').children),ai=0;
function act(){var x=sc.scrollLeft,best=0,bd=1e9;SL.forEach(function(s,i){var d=Math.abs(s.offsetLeft-SL[0].offsetLeft-x);if(d<bd){bd=d;best=i}});if(best===ai)return;ai=best;
 SL.forEach(function(s,i){s.classList.toggle('on',i===best)});DT.forEach(function(d,i){d.classList.toggle('on',i===best)})}
sc.addEventListener('scroll',act,{passive:true});
DT.forEach(function(d,i){d.addEventListener('click',function(){sc.scrollTo({left:SL[i].offsetLeft-SL[0].offsetLeft,behavior:'smooth'})})});
window.lobbyTrio=function(i,smooth){sc.scrollTo({left:SL[i].offsetLeft-SL[0].offsetLeft,behavior:smooth?'smooth':'auto'})};
/* --- rewards demo --- */
function claim(btn,amtId,subId,txt){if(btn.classList.contains('dn')){toast('Already claimed (demo)');return}
 btn.classList.add('dn');btn.textContent='Claimed ✓';$(amtId).innerHTML='<em>K</em>0.00';$(subId).textContent=txt;toast('Added to balance (demo)')}
$('cbC').onclick=function(){claim(this,'cbA','cbS','added to balance')};
$('vaC').onclick=function(){claim(this,'vaA','vaS','vault emptied · +1 emerald')};
if($('spinW'))$('spinW').onclick=function(e){e.preventDefault();var w=document.querySelector('.r3w-wh svg');w.classList.remove('spin');void w.getBoundingClientRect();w.classList.add('spin');toast('Demo spin — no real prizes')};
})();
