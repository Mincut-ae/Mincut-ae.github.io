
(function(){
  function addBtsCover(){
    document.querySelectorAll('.mcv-mosaic').forEach(function(mosaic){
      if (mosaic.querySelector('.mcv-bts-cover')) return;
      var cover = document.createElement('div');
      cover.className = 'mcv-bts-cover';
      cover.setAttribute('role','button');
      cover.setAttribute('tabindex','0');
      cover.setAttribute('aria-label','مشاهده گالری پشت صحنه');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mcv-bts-cover-btn';
      btn.textContent = 'مشاهده';
      cover.appendChild(btn);
      function open(){
        cover.classList.add('is-open');
        var first = mosaic.querySelector('button.t1, button');
        // فقط کاور برداشته شود؛ کلیک بعدی روی عکس‌ها دیالوگ را باز می‌کند
      }
      cover.addEventListener('click', open);
      cover.addEventListener('keydown', function(e){
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
      btn.addEventListener('click', function(e){ e.stopPropagation(); open(); });
      mosaic.appendChild(cover);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addBtsCover);
  else addBtsCover();
  // SPA: بعد از ناوبری دوباره اضافه کن
  var obs = new MutationObserver(function(){ addBtsCover(); });
  obs.observe(document.documentElement, {childList:true, subtree:true});
})();
