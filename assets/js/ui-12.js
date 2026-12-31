
document.addEventListener("click",function(e){
 var s=e.target.closest(".mc-faq summary");if(!s)return;e.preventDefault();
 function toggle(d,open){
  var from=d.offsetHeight;if(d.mcA)d.mcA.cancel();
  d.open=true;var closed=d.firstElementChild.offsetHeight+2,to=open?d.offsetHeight:closed;
  d.classList.toggle("on",open);
  d.mcA=d.animate([{height:from+"px"},{height:to+"px"}],{duration:450,easing:"cubic-bezier(.25,.8,.25,1)"});
  d.mcA.onfinish=function(){d.open=open;d.mcA=null};
 }
 var d=s.parentElement,open=!d.classList.contains("on");
 d.parentElement.querySelectorAll("details.on").forEach(function(o){if(o!==d)toggle(o,false)});
 toggle(d,open);
});
