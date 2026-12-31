
document.addEventListener("click",function(e){
 var b=e.target.closest(".mc-toggle");if(!b||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 b.animate([{scale:1},{scale:.92,offset:.2},{scale:1.06,offset:.55},{scale:1}],{duration:600,easing:"ease-out"});
 b.animate([{boxShadow:"0 0 0 0 rgba(223,53,63,.55)"},{boxShadow:"0 0 0 18px rgba(223,53,63,0)"}],{duration:700,easing:"ease-out"});
 requestAnimationFrame(function(){var s=b.querySelector("span");if(s)s.animate([{opacity:0,translate:"0 10px"},{opacity:1,translate:"0 0"}],{duration:400,easing:"ease-out"})});
});
