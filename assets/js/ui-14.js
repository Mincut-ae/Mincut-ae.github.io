
(function(){
if(!window.IntersectionObserver||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var next=0,io=new IntersectionObserver(function(es){es.forEach(function(e){
 if(!e.isIntersecting)return;io.unobserve(e.target);
 var now=performance.now(),at=Math.max(now,next);next=at+170;
 setTimeout(function(){e.target.dataset.rv="1"},at-now);
})},{threshold:.15});
function scan(){document.querySelectorAll(".mc-why-card:not([data-rv])").forEach(function(c){c.dataset.rv="0";io.observe(c)})}
new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});scan();
})();
