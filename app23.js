(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var toastEl=$('#toast'),tt;
function toast(m){toastEl.textContent=m;toastEl.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toastEl.classList.remove('show')},2200)}
window.lobbyToast=toast;
var balance=1240.50,shown=true;
function fmt(n){return n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}
function renderBal(){$('#amt').textContent=shown?fmt(balance):'\u2022\u2022\u2022\u2022\u2022\u2022';$$('.dd .r1 .v').forEach(function(e){e.textContent=shown?fmt(balance):'\u2022\u2022\u2022\u2022\u2022\u2022'});$('#eye').setAttribute('aria-label',shown?'Hide balance':'Show balance')}
/* balance dropdown */
var pill=$('#pill'),dd=$('#dd');
function ddToggle(f){var o=typeof f==='boolean'?f:!dd.classList.contains('open');dd.classList.toggle('open',o);pill.setAttribute('aria-expanded',o)}
pill.addEventListener('click',function(){ddToggle()});
pill.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();ddToggle()}});
$('#eye').addEventListener('click',function(e){e.stopPropagation();shown=!shown;renderBal()});
document.addEventListener('click',function(e){if(!dd.contains(e.target)&&!pill.contains(e.target))ddToggle(false)});
$('#dep').addEventListener('click',function(){toast('Concept: Deposit opens the Wallet')});
/* top match: live countdown, stake, outcome, potential win */
var left=5*3600+14*60+26;var tb=$$('.tm .tmr b');
function tick(){left=Math.max(0,left-1);var d=Math.floor(left/86400),h=Math.floor(left%86400/3600),m=Math.floor(left%3600/60),s=left%60;
 [d,h,m,s].forEach(function(v,i){if(tb[i])tb[i].textContent=('0'+v).slice(-2)})}
setInterval(tick,1000);
var odds=[1.51,4.7,5.6],stake=10,sel=0;
function pot(){var w=$('.tm .pw b');if(w)w.textContent='K '+(stake*odds[sel]).toFixed(2);var i=$('.tm .inp');if(i)i.textContent='K '+stake}
$$('.tm .stk span').forEach(function(s){s.addEventListener('click',function(){$$('.tm .stk span').forEach(function(x){x.classList.remove('on')});s.classList.add('on');stake=+s.textContent;pot()})});
$$('.tm .op').forEach(function(o,i){o.addEventListener('click',function(){$$('.tm .op').forEach(function(x){x.classList.remove('on')});o.classList.add('on');sel=i;pot()})});
pot();
/* rewards: spin / claim demo */
var claimed=false;
function onCta(t,txt){
 if(/Spin now/.test(txt)){var w=$('.whl svg.wh,.rc.w svg.wh');if(w){w.classList.remove('spin');void w.getBoundingClientRect();w.classList.add('spin')}toast('Demo spin \u2014 no real prizes');return true}
 if(/Claim/.test(txt)){var c=t.closest('.rc');if(claimed){toast('Already claimed (demo)');return true}claimed=true;balance+=46.20;renderBal();
  var big=c.querySelector('.big');if(big){big.textContent='K 0.00';big.style.color='#fff'}var p=c.querySelector('p');if(p)p.textContent='added to balance';t.textContent='Claimed \u2713';t.classList.add('g');toast('K 46.20 added to balance (demo)');return true}
 return false}
/* generic clickable elements */
document.addEventListener('click',function(e){
 var el=e.target.closest('.go,.cta,.plb,.gc,.qd,.h2 a,.prov span,.tab .in>div,.ti,.rc,.lgw,.phd a,[data-t]');if(!el)return;
 if(el.closest("#rz"))return;
 if(el.closest('#dd')&&!el.matches('[data-t]'))return;
 var txt=(el.textContent||'').trim().replace(/\s+/g,' ');
 var tab=el.closest('.tab .in>div');if(tab){$$('.tab .in>div').forEach(function(x){x.classList.remove('cur')});if(!tab.classList.contains('cc'))tab.classList.add('cur');toast('Concept: '+txt.toLowerCase().replace(/^./,function(c){return c.toUpperCase()})+' \u2014 not part of this mockup');return}
 var cta=el.closest('.cta,.go');if(cta&&onCta(cta,cta.textContent))return;
 if(el.matches('.rc')){var k=el.querySelector('.k');toast('Concept: '+(k?k.textContent.toLowerCase().replace(/^./,function(c){return c.toUpperCase()}):'Open'))+'';return}
 toast('Concept: '+(el.dataset.t||txt.slice(0,40)||'opens in the live product'));
});
renderBal();
})();

/* Blocks: promo ambient spotlight, cover flow, random game reel, online counter. Source: blocks/ (built by build_site.py). */
(function(){

var TW=[],TICK=[];function tw(d,f,done,e,delay){TW.push({t0:performance.now()+(delay||0),d:d,f:f,done:done,e:e||EO})}
function EO(x){return 1-Math.pow(1-x,3)}function EIO(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}function EB(x){var c1=1.3,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)}
function lerp(a,b,t){return a+(b-a)*t}
(function L(now){for(var i=TW.length-1;i>=0;i--){var w=TW[i],p=Math.max(0,Math.min(1,(now-w.t0)/w.d));if(now>=w.t0||p===0)w.f(w.e(p));if(p>=1){TW.splice(i,1);w.done&&w.done()}}TICK.forEach(function(f){f(now)});requestAnimationFrame(L)})(performance.now());
var RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function onScreen(el){var o={v:true};if('IntersectionObserver' in window)new IntersectionObserver(function(e){o.v=e[0].isIntersecting},{threshold:.15}).observe(el);return o}
function swipe(el,onL,onR,onTap){var x0=null,y0=0;el.addEventListener('pointerdown',function(e){x0=e.clientX;y0=e.clientY});window.addEventListener('pointercancel',function(){x0=null});window.addEventListener('pointerup',function(e){if(x0==null)return;var d=e.clientX-x0;var X=x0;x0=null;if(d<-40)onL();else if(d>40)onR();else if(onTap)onTap(X,el.getBoundingClientRect())})}

/* --- promo slider (v26): finger-following swipe + smooth autoplay; bars and 0X/04 counter follow the slide --- */
(function(){
var D=5200,N=4,cur=0,tShow=performance.now(),G=[].slice.call(document.querySelectorAll('#glow img')),BS=[].slice.call(document.querySelectorAll('#bars b')),
 fr=document.getElementById('frame'),trk=document.getElementById('trk'),sh=document.getElementById('sh'),num=document.getElementById('num'),pos=1,drag=null,EASE='transform .55s cubic-bezier(.22,.8,.24,1)';
function W(){return fr.clientWidth}
function place(px,anim){trk.style.transition=anim?EASE:'none';trk.style.transform='translate3d('+px+'px,0,0)'}
function ui(i){num.innerHTML='<b>0'+(i+1)+'</b> / 0'+N;if(window.BAN23)fr.href=BAN23[i];BS.forEach(function(b,k){b.style.width=k<i?'100%':'0%'});
 G.forEach(function(g,k){g.style.transition='opacity .9s,transform 1.2s';g.style.opacity=k===i?1:0;g.style.transform='scale('+(k===i?1.15:1.3)+')'})}
function go(p){/* safety: if a clone is still showing (transitionend missed), jump to the real slide first */if(pos===N+1&&p>N){place(-W(),false);trk.offsetWidth;p=p-N}else if(pos===0&&p<1){place(-N*W(),false);trk.offsetWidth;p=p+N}
 pos=p;cur=((p-1)%N+N)%N;tShow=performance.now();place(-pos*W(),true);ui(cur);
 if(!RM)tw(1100,function(t){sh.style.transform='translateX('+lerp(-130,130,t)+'%)'},null,EIO,250)}
trk.addEventListener('transitionend',function(){if(pos===0||pos===N+1){pos=pos===0?N:1;place(-pos*W(),false)}});
window.addEventListener('resize',function(){place(-pos*W(),false)});
/* drag (v26b): Touch Events for iOS Safari/Android (horizontal drag locks, vertical page scroll stays native), Pointer Events only for mouse/pen */
function start(x,y){if(pos===0||pos===N+1){pos=pos===0?N:1}var m=getComputedStyle(trk).transform,tx=m&&m!=='none'?parseFloat(m.split(',')[4]):-pos*W();
 drag={x0:x,y0:y,b:tx,dx:0,lock:0,t:performance.now()};place(tx,false)}
function move(x,y){if(!drag)return false;var dx=x-drag.x0,dy=y-drag.y0;if(!drag.lock&&(Math.abs(dx)>6||Math.abs(dy)>6))drag.lock=Math.abs(dx)>Math.abs(dy)?1:2;
 if(drag.lock!==1)return false;drag.dx=dx;place(drag.b+dx,false);return true}
var dragged=0;
function end(){if(!drag)return;var d=drag;drag=null;if(d.lock!==1){go(pos);return}dragged=performance.now();var v=d.dx/Math.max(1,performance.now()-d.t),th=W()*.18;
 var base=Math.round(-d.b/W());if(d.dx<-th||v<-.35)go(base+1);else if(d.dx>th||v>.35)go(base-1);else go(base)}
fr.addEventListener('touchstart',function(e){var t=e.touches[0];if(e.touches.length===1)start(t.clientX,t.clientY)},{passive:true});
fr.addEventListener('touchmove',function(e){var t=e.touches[0];if(move(t.clientX,t.clientY)&&e.cancelable)e.preventDefault()},{passive:false});
fr.addEventListener('touchend',end);fr.addEventListener('touchcancel',end);
fr.addEventListener('pointerdown',function(e){if(e.pointerType==='touch'||e.button)return;start(e.clientX,e.clientY);window.addEventListener('pointermove',pm);window.addEventListener('pointerup',pu)});
function pm(e){move(e.clientX,e.clientY)}function pu(){window.removeEventListener('pointermove',pm);window.removeEventListener('pointerup',pu);end()}
fr.addEventListener('click',function(e){if(performance.now()-dragged<400)e.preventDefault()});
var VS=onScreen(document.getElementById('amb')),lastT=performance.now();
TICK.push(function(now){var dt=now-lastT;lastT=now;if(document.hidden||!VS.v||drag){tShow+=dt;return}var p=Math.max(0,Math.min(1,(now-tShow)/D));BS[cur].style.width=p*100+'%';if(p>=1)go(pos+1)});
window.lobbyBanner=function(i){go(i+1);tShow=performance.now()+1e9};window.lobbyBannerState=function(){return {cur:cur,pos:pos,num:num.textContent,bars:BS.map(function(b){return b.style.width})}};
place(-W(),false);ui(0);
})();
/* --- random game reel --- */
(function(){
var POOL=[{"n": "Aztec Gems", "p": "PragmaticPlay", "img": "img/724e117e6ac44b8abba34c3b34db8794.webp", "label": "Popular", "f": "slots"}, {"n": "Joker’s Jewels Wild", "p": "PragmaticPlay", "img": "img/1cfb216b4eda8808697da4c449ecf729d89e1298.webp", "label": "Popular", "f": "slots"}, {"n": "Sweet Bonanza 1000", "p": "PragmaticPlay", "img": "img/df61abd27adc941e19df1accbe88208ba21e4f70.webp", "label": "Popular", "f": "slots"}, {"n": "Gold Party", "p": "PragmaticPlay", "img": "img/c1beef818ada827c3f4926d3775349b4970ed70d.webp", "label": "Popular", "f": "slots"}, {"n": "Royal Roulette 500X", "p": "BGaming", "img": "img/0df2fa921fd94bf9962556e18dc16c8d.webp", "label": "Popular", "f": "slots"}, {"n": "Buffalo King Megaways", "p": "PragmaticPlay", "img": "img/6dc00f3b4d2c1c761d48e952c44bc65fc5e3f84f.webp", "label": "Popular", "f": "slots"}, {"n": "Aviator", "p": "Spribe", "img": "img/cd3380ed05f94f1da361bc705b4881dd.webp", "label": "Crash", "f": "crash"}, {"n": "Spaceman", "p": "PragmaticPlay", "img": "img/3411729144840da3eef10f613c4f140f9c1db699.webp", "label": "Crash", "f": "crash"}, {"n": "10K Dice", "p": "Mascot", "img": "img/e89e63e72b9e47f0ab292cbdd0debba0.webp", "label": "Crash", "f": "crash"}, {"n": "Aero", "p": "Turbogames", "img": "img/a0613ce4d9c2aee3db4f8321741e187cb35f599c.webp", "label": "Crash", "f": "crash"}, {"n": "Big Bass Crash", "p": "PragmaticPlay", "img": "img/1209a101a43b49918232c26301c147c8.webp", "label": "Crash", "f": "crash"}, {"n": "ChiX", "p": "OnlyPlay", "img": "img/2edf2b4b410cc92b678c820374e8e37e88c8b403.webp", "label": "Crash", "f": "crash"}, {"n": "W VIP BlackJack", "p": "XProgaming", "img": "img/f412795560bd232970d0ce85d7dc493760f2c9f4.webp", "label": "Live casino", "f": "live"}, {"n": "6+ Poker", "p": "Betgames", "img": "img/5687990baddbb934621c0b80b0f5f989f521d1a5.webp", "label": "Live casino", "f": "live"}, {"n": "Baccarat", "p": "Betgames", "img": "img/1566861abf92c6f502d0f2c2a4d47461ff626d7c.webp", "label": "Live casino", "f": "live"}, {"n": "Bet-on-Poker", "p": "Betgames", "img": "img/75f5ca9e9d9cd3566bb7d95ee214dfebbf62b29b.webp", "label": "Live casino", "f": "live"}, {"n": "Dice Duel", "p": "Betgames", "img": "img/b5bf9542babb2f4f5e470d0af800fb70d4ca5966.webp", "label": "Live casino", "f": "live"}, {"n": "Keno", "p": "Spribe", "img": "img/be94db56c8bb4a22b9dbdba4513008ec.webp", "label": "Instant", "f": "instant"}, {"n": "Plinko BB", "p": "BarbaraBang", "img": "img/f21f59660bae478c89567cee58309678.webp", "label": "Instant", "f": "instant"}, {"n": "Chicken Plinko", "p": "OnlyPlay", "img": "img/c7e7f66c2ec74c6591806836e1ff0450.webp", "label": "Instant", "f": "instant"}, {"n": "Sugar Rush 1000", "p": "PragmaticPlay", "img": "img/f1ea0268c65d44babe977efe24e26c4e.webp", "label": "Drops & Wins", "f": "slots"}],W=100,P=108,DUR=4200,NIT=30;
var reel=document.getElementById('reel'),strip=document.getElementById('strip'),nt=document.getElementById('nt'),ns=document.getElementById('ns'),nm=document.getElementById('nm'),acts=document.getElementById('acts'),mbs=document.getElementById('mbs');
var items=[],list=[],filt='all',busy=false,lastN=null,raf=0;
function pl(){return POOL.filter(function(g){return filt==='all'||g.f===filt})}
function rnd(l,not){var g,k=0;do{g=l[Math.floor(Math.random()*l.length)];k++}while(l.length>1&&not&&g.n===not&&k<20);return g}
function build(arr){list=arr;strip.innerHTML=arr.map(function(g){return '<div class="it"><img src="'+g.img+'" alt=""></div>'}).join('');items=[].slice.call(strip.children)}
function render(pos,blur){var C=reel.clientWidth;strip.style.transform='translateX('+(C/2-W/2-pos)+'px)';
 for(var i=0;i<items.length;i++){var d=Math.abs(i*P-pos)/P;if(d>3.8){items[i].style.visibility='hidden';continue}items[i].style.visibility='';var s=Math.max(.8,1-.1*d);items[i].style.transform='scale('+s+')';items[i].style.opacity=Math.max(.45,1-.17*d)}
 mbs.setAttribute('stdDeviation',(blur||0).toFixed(1)+' 0');strip.style.filter=blur>.6?'url(#mb)':'none'}
function idle(){var l=pl(),a=[],p=null;for(var i=0;i<9;i++){var g=rnd(l,p&&p.n);a.push(g);p=g}build(a);render(4*P,0)}
function ease(x){return 1-Math.pow(1-x,3)}
function centerName(pos){var g=list[Math.max(0,Math.min(list.length-1,Math.round(pos/P)))];nt.textContent=g.n;ns.textContent=g.p}
function setRolling(){reel.classList.remove('done');nm.classList.remove('done');acts.innerHTML='<button class="go" disabled>'+'<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.5" cy="8.5" r="1.3" fill="#000"/><circle cx="15.5" cy="15.5" r="1.3" fill="#000"/><circle cx="12" cy="12" r="1.3" fill="#000"/><circle cx="15.5" cy="8.5" r="1.3" fill="#000"/><circle cx="8.5" cy="15.5" r="1.3" fill="#000"/></svg>'+'<span>Rolling\u2026</span></button>'}
function finish(t){reel.classList.add('done');nm.classList.add('done');nt.textContent=t.n;ns.textContent=t.label.toUpperCase()+' \u00b7 '+t.p.toUpperCase();
 items[NIT].style.transform='scale(1.04)';items[NIT].style.opacity=1;
 acts.innerHTML='<button class="go" id="playb">Play \u203a</button><button class="go g" id="again">'+'<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.5" cy="8.5" r="1.3" fill="#fff"/><circle cx="15.5" cy="15.5" r="1.3" fill="#fff"/><circle cx="12" cy="12" r="1.3" fill="#fff"/><circle cx="15.5" cy="8.5" r="1.3" fill="#fff"/><circle cx="8.5" cy="15.5" r="1.3" fill="#fff"/></svg>'+'<span>Spin again</span></button>';document.getElementById('again').onclick=function(){roll()};document.getElementById('playb').onclick=function(){if(window.lobbyToast)lobbyToast('Concept: opens '+t.n)};busy=false}
function prep(forced){var l=pl(),t=forced||rnd(l,lastN&&lastN.n),cur=list[4]||rnd(l),a=[cur],p=cur;
 for(var i=1;i<NIT;i++){var g=rnd(l,p.n);a.push(g);p=g}a.push(t);for(var j=0;j<5;j++){var g2=rnd(l,p.n);a.push(g2);p=g2}
 a[NIT]=t;build(a);lastN=t;return t}
function frameAt(f,t){var dist=NIT*P,pos=ease(f)*dist,v=3*Math.pow(1-f,2)*dist/(DUR/1000);render(pos,Math.min(9,v/460));if(f<1)centerName(pos);return pos}
function roll(forced,freeze){if(busy)return;busy=true;var t=prep(forced);setRolling();
 if(freeze!=null){frameAt(freeze,t);busy=false;return}
 var t0=performance.now();(function step(now){var f=Math.min(1,(now-t0)/DUR);frameAt(f,t);if(f<1)raf=requestAnimationFrame(step);else{render(NIT*P,0);finish(t)}})(t0)}
document.querySelectorAll('#chips button').forEach(function(b){b.onclick=function(){if(busy)return;document.querySelectorAll('#chips button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');filt=b.dataset.f;idle()}});
idle();document.getElementById('spin').onclick=function(){roll()};
acts.addEventListener('click',function(e){e.stopPropagation()});

})();
/* --- online counter --- */
(function(){var n=4694,el=document.getElementById('on');function f(x){return String(x).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')}
if(!RM)setInterval(function(){n+=Math.round(Math.random()*6-2);el.textContent=f(n)},1600);el.textContent=f(n)
})();
})();