(function () {
  if (window.__plazaParallax) return; window.__plazaParallax = true;
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var els = [], ticking = false;
  function collect() { els = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]')); }
  function update() {
    ticking = false;
    var reduce = mq && mq.matches, vh = window.innerHeight || 800;
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el.isConnected) continue;
      if (reduce) { el.style.transform = ''; continue; }
      var host = el.parentElement || el, r = host.getBoundingClientRect();
      // 0 cuando el bloque entra por abajo, 1 cuando sale por arriba
      var p = (vh - r.top) / (vh + r.height); p = Math.max(0, Math.min(1, p));
      var amp = parseFloat(el.getAttribute('data-parallax')) || 60;
      el.style.transform = 'translate3d(0,' + ((0.5 - p) * 2 * amp).toFixed(1) + 'px,0)';
    }
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  function start() {
    collect(); req();
    window.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', req);
    if (mq && mq.addEventListener) mq.addEventListener('change', req);
    new MutationObserver(function () { collect(); req(); }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})();
