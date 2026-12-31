
/* mc-perf: two levels: full / perf. Test with ?fx=full or ?fx=perf */
(function(){
var d=document.documentElement,n=navigator,m=location.search.match(/[?&]fx=(full|perf)/),forced=m&&m[1];
function set(v){d.setAttribute('data-fx',v);window.mcLite=v!=='full';if(v!=='full')try{document.startViewTransition=void 0}catch(e){}}
var ios=/iP(hone|ad|od)/.test(n.userAgent)||(n.platform==='MacIntel'&&n.maxTouchPoints>1);
var touch=window.matchMedia&&matchMedia('(pointer:coarse)').matches,mem=n.deviceMemory,cpu=n.hardwareConcurrency;
var weak=(mem&&(mem<4||(touch&&mem<=4)))||(!ios&&cpu&&cpu<=4)||(n.connection&&n.connection.saveData)||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
set(forced||(weak?'perf':'full'));
if(location.pathname==='/'&&location.search)try{history.replaceState(history.state,'','/'+location.hash)}catch(e){}
if(forced||weak||!window.requestAnimationFrame)return;
window.addEventListener('load',function(){setTimeout(function(){
var t=[],last=0;
function step(now){
if(document.hidden)return;
if(last)t.push(now-last);last=now;
if(t.length<60){requestAnimationFrame(step);return}
t.sort(function(a,b){return a-b});
if(t[30]>28||t[50]>50)set('perf');
}
requestAnimationFrame(step)},600)});
})();
