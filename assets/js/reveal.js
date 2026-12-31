(()=>{if(!window.IntersectionObserver||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("mcx-in");io.unobserve(e.target)}}),{threshold:.2});
const seen=new WeakSet,scan=()=>document.querySelectorAll(".mc-kit-box,.mc-steps ol,.mcv-mosaic,.mcp-flow").forEach(el=>{if(!seen.has(el)){seen.add(el);el.classList.add("mcx-wait");io.observe(el)}});
new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});scan()})()