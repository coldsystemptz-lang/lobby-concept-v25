/* v22: tap on any odds = BetBy deeplink into the brand sportsbook Betslip.
   + real BetBy Line banners (placeholders operator_page*, view "auto_events") rendered by BetBy's own bt-renderer.min.js
     (the script 100xbet.live already loads); onOutcomeClick gives "<event path>?btBets=<selection>". */
(function(){
var Q=new URLSearchParams(location.search),GO=Q.get('go')!=='0',BR='2639040711848235010';
function $(i){return document.getElementById(i)}
function SB(path){return 'https://100xbet.live/sports?bt-path='+encodeURIComponent(path)}
function selFromPath(p){try{var q=p.split('?')[1]||'',m=/(?:^|&)btBets=([^&]*)/.exec(q);if(!m)return null;var s=decodeURIComponent(m[1]);try{s=decodeURIComponent(s)}catch(e){}return JSON.parse(s)[0]}catch(e){return null}}
var sh=document.createElement('div');sh.className='bs22';sh.innerHTML='<div class="bs22-c"><div class="bs22-h"><span class="bs22-ok">✓</span><b>Added to Betslip</b><em id="bsK"></em></div><div class="bs22-s" id="bsS"></div><div class="bs22-g"><i></i><span id="bsG">Opening 100xbet sportsbook · Betslip ready</span></div><div class="bs22-u" id="bsU"></div></div>';document.body.appendChild(sh);
var tmr=null;
window.__bt22log=[];function show(name,k,url,el){window.__bt22log.push({name:name,k:k,url:url});if(el){document.querySelectorAll('.bt.sel').forEach(function(x){x.classList.remove('sel')});el.classList.add('sel')}
 $('bsS').textContent=name;$('bsK').textContent=k?(+k).toFixed(2):'';$('bsU').textContent=url.replace('https://','').slice(0,64)+'…';
 sh.classList.add('on');clearTimeout(tmr);
 if(GO)tmr=setTimeout(function(){location.href=url},1100);else tmr=setTimeout(function(){sh.classList.remove('on')},6000)}
window.bt22show=show;
document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a[data-bt]');if(!a)return;ev.preventDefault();ev.stopPropagation();
 show(a.getAttribute('data-sel'),a.getAttribute('data-k'),a.href,a)},true);
// ---- BetBy Line banners (real render) ----
var PH=[].slice.call(document.querySelectorAll('.bb-c'));if(!PH.length)return;
function deep(root,sel){var out=[];(function walk(n){if(!n)return;if(n.querySelectorAll){out.push.apply(out,[].slice.call(n.querySelectorAll(sel)));[].slice.call(n.querySelectorAll('*')).forEach(function(x){if(x.shadowRoot)walk(x.shadowRoot)})}})(root);return out}
function fallback(){var F=window.BB22||{};PH.forEach(function(c){var ph=c.getAttribute('data-ph'),f=F[ph];var t=c.querySelector('.bb-t');
  if(!f||!f.plates||!f.plates.length){c.style.display='none';return}
  t.innerHTML='<img src="'+f.img+'" alt="BetBy line banner (captured render)">'+f.plates.map(function(p){var b=p.box,s=selFromPath(p.url)||{};return '<a class="bb-hs bt" data-bt="1" href="'+SB(p.url)+'" data-sel="BetBy banner · '+(p.text||'').replace(/"/g,'')+'" data-k="'+(s.k||'')+'" style="left:'+b.x+'px;top:'+b.y+'px;width:'+b.width+'px;height:'+b.height+'px"></a>'}).join('');
  c.classList.add('snap')});var n=$('bbN');if(n)n.textContent='captured '+(F.at||'')}
var failed=false;
window.bb22fail=function(){if(failed)return;failed=true;PH.forEach(function(c){c.style.display=''});fallback()};
window.bb22out=function(ph,e){var s=selFromPath(e.url)||{};show('BetBy banner · outcome '+(s.outcomeId||'')+' · market '+(s.marketId||''),s.k,SB(e.url))};
window.bb22nav=function(u){if(!u||!GO)return;location.href=/^https?:/.test(u)?u:SB(u)};
function blocked(){return PH.some(function(c){var f=c.querySelector('iframe');try{return /forbidden|not available/i.test(f.contentDocument.body.innerText)}catch(e){return false}})}
function plates(c){var f=c.querySelector('iframe');try{return f&&f.contentDocument?deep(f.contentDocument,'[data-editor-id="bannerOutcomePlate"]').length:0}catch(e){return 0}}
function live(){PH.forEach(function(c){var f=document.createElement('iframe');f.src='bb22.html?ph='+encodeURIComponent(c.getAttribute('data-ph'));f.className='bb-f';f.setAttribute('scrolling','no');f.title='BetBy banner';c.querySelector('.bb-t').appendChild(f)});
  // keep only banners that have bettable outcomes right now; if BetBy never renders (geo-blocked), show the captured render
  var tries=0;(function chk(){if(failed)return;tries++;var any=false;PH.forEach(function(c){var n=plates(c);if(n){any=true;c.style.display='';c.classList.add('live')}else if(c.classList.contains('live')||tries>18)c.style.display='none'});
   var nn=$('bbN');if(any&&nn)nn.textContent='live · BetBy';
   if(!any&&(tries===24||blocked())){window.bb22fail();return}
   setTimeout(chk,any?10000:5000)})()}
if(Q.get('bb')==='snap')fallback();else live();
})();
