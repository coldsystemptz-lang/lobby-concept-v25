/* v25: bottom nav = real 100xbet.live nav (markup + computed styles captured from the live site).
   Same rule as the live layout chunk: the WALLET item is replaced by the BETSLIP button only when the player is in Sport
   (live: route /sports; lobby: Sport tab open) AND the BetBy betslip has >= 1 selection (here: odds taps logged by bets22.js).
   Closed-betslip look (yellow #ffda44 58px circle + white counter) is the live markup in research/live25/nav-live-slip-closed.html. */
(function(){
var nav=document.getElementById('bnav'),tpl=document.getElementById('navSlip');if(!nav||!tpl)return;
var row=nav.firstElementChild,wallet=row.children[2];
var t=document.createElement('div');t.innerHTML=tpl.innerHTML;var slip=t.querySelector('nav').firstElementChild.children[2];
var badge=null;[].forEach.call(slip.querySelectorAll('span'),function(s){if(/^\d+$/.test(s.textContent.trim()))badge=s});
var mode='wallet';
function count(){var L=window.__bt22log||[],u={};L.forEach(function(e){u[e.url]=1});return Object.keys(u).length}
function upd(){var k=count(),sport=!!document.querySelector('#tpS.on'),m=(k>=1&&sport)?'slip':'wallet';
 if(badge)badge.textContent=k>99?'99+':k;
 if(m!==mode){mode=m;row.replaceChild(m==='slip'?slip:wallet,m==='slip'?wallet:slip)}}
upd();setInterval(upd,200);window.lobbyNavState=function(){return {mode:mode,count:count()}};
})();
