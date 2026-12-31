
(function(){
/* اتصال به بات: آدرس سرور یا Worker خودت رو اینجا بذار (توکن بات رو هرگز داخل این فایل ننویس) */
var ENDPOINT="https://mincut-form.aminfelerzai.workers.dev/";
var d=document.getElementById("mc-order"),f=d.querySelector("form"),btn=document.getElementById("mc-send"),err=d.querySelector(".err"),det=d.querySelector(".detail"),toast=document.getElementById("mc-toast"),busy=false,timer;
var ch=[["تلگرام", "var(--primary)", "آیدی تلگرام یا شماره", "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\"/><path d=\"m21.854 2.147-10.94 10.939\"/></svg>"], ["واتساپ", "var(--primary)", "شماره واتساپ", "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 20l1.3-4A8.500 8.500 0 1 1 8 18.700z\"/><path d=\"M9 8.500c0 3.500 3 6.500 6.500 6.500l1-1.500-2.200-1-1 1c-1.200-.5-2.300-1.600-2.800-2.800l1-1-1-2.200z\"/></svg>"], ["بله", "var(--primary)", "آیدی بله یا شماره", "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11a9 9 0 0 1-9 9H3l2-5a9 9 0 1 1 16-4\"/><path d=\"m8 10 3 3 5-5\"/></svg>"], ["ایتا", "var(--primary)", "آیدی ایتا یا شماره", "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><mask id=\"mc-eitaa-f\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\" style=\"mask-type:alpha\"><image href=\"assets/images/backgrounds/bg-01.webp\" x=\"1\" y=\"1\" width=\"22\" height=\"22\"/></mask><rect width=\"24\" height=\"24\" fill=\"currentColor\" mask=\"url(#mc-eitaa-f)\"/></svg>"], ["تماس", "var(--primary)", "شماره تماس", "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z\"/></svg>"]];
d.querySelector(".mc-ch").innerHTML=ch.map(function(c,i){return '<label style="--c:'+c[1]+'"><input type="radio" name="channel" value="'+c[0]+'" data-i="'+i+'"><span>'+c[3]+c[0]+'</span></label>'}).join("");
var fs=f.querySelector("fieldset"),face=d.querySelector(".mc-face"),ALL="انتخاب نام، محتوای کاری و مسیر ارتباطی واجب است";
function box(n){return n==="channel"?fs:f.elements[n].closest("label")}
function clear(n){box(n).classList.remove("bad","shake");if(!f.querySelector(".bad"))err.textContent=""}
f.addEventListener("input",function(e){var n=e.target.name;if(n==="channel"||(["name","content","contact"].indexOf(n)>-1&&e.target.value.trim()))clear(n)});
f.addEventListener("change",function(e){if(e.target.name!=="channel")return;clear("channel");clear("contact");var i=+e.target.dataset.i,inp=f.elements.contact;det.hidden=false;det.querySelector("b").textContent=ch[i][2]+" *";inp.value=(i===1||i===4)?f.elements.phone.value:""});
function shut(done){if(!d.open||d.classList.contains("closing"))return;d.classList.add("closing");setTimeout(function(){d.close();d.classList.remove("closing");done&&done()},280)}
d.addEventListener("cancel",function(e){e.preventDefault();if(!busy)shut()});
window.mcOrder=function(t){err.textContent="";if(typeof t==="string")f.elements.content.value=t;d.showModal()};
d.querySelector(".x").onclick=function(){if(!busy)shut()};
function reset(){face.className="mc-face";busy=false;btn.disabled=false;btn.className="";btn.textContent="ارسال فرم سفارش"}
f.addEventListener("submit",function(e){
 e.preventDefault();if(busy)return;
 var v={};new FormData(f).forEach(function(x,k){v[k]=x.trim()});
 var need=["name","content","channel"];if(v.channel)need.push("contact");
 var miss=need.filter(function(n){return !v[n]});
 if(miss.length){err.textContent=miss.join()==="contact"?"شماره یا آیدی خودتون رو بنویسید.":ALL;
  miss.forEach(function(n){var b=box(n);b.classList.remove("shake");void b.offsetWidth;b.classList.add("bad","shake")});
  box(miss[0]).scrollIntoView({block:"nearest",behavior:"smooth"});return}
 if(!ENDPOINT){
  var msg="درخواست جدید از سایت\nنام: "+v.name+"\nشماره تماس: "+(v.phone||"-")+"\nآدرس پیج: "+(v.page||"-")+"\nمحتوای کاری: "+v.content+"\nراه ارتباطی: "+v.channel+" - "+v.contact;
  var url="https://wa.me/989963157570?text="+encodeURIComponent(msg);
  var w=window.open(url,"_blank");if(w)w.opener=null;else location.href=url;
 }
 err.textContent="";busy=true;btn.disabled=true;btn.className="busy";btn.textContent="در حال ارسال";face.className="mc-face on";
 var wait=new Promise(function(r){setTimeout(r,1400)});
 var send=ENDPOINT?fetch(ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(v)}).then(function(r){if(!r.ok)throw 0}):Promise.resolve();
 Promise.all([send,wait]).then(function(){
  btn.className="done";btn.textContent=ENDPOINT?"✓ ارسال شد":"✓ آماده در واتساپ";face.className="mc-face on ok";
  setTimeout(function(){shut(function(){f.reset();det.hidden=true;reset();
   toast.innerHTML=ENDPOINT?"<strong>درخواست شما با موفقیت ثبت شد!</strong>ممنون که MIN CUT رو برای همکاری انتخاب کردید.به‌زودی از طریق راه ارتباطی انتخابی‌تون با شما تماس می‌گیریم تا درباره جزئیات پروژه صحبت کنیم.":"<strong>یک قدم مانده!</strong>برای ثبت درخواست، دکمه ارسال را در واتساپ بزنید.";
   toast.classList.add("show");clearTimeout(timer);timer=setTimeout(function(){toast.classList.remove("show")},5000)})},1500);
 },function(){reset();err.textContent="ارسال انجام نشد. اینترنت رو بررسی کنید و دوباره بفرستید."});
});
})();
