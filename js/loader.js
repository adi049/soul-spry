/* =============================================================
   SOUL SPRY BY SHIIMPY — loader.js
   Cinematic preloader + full-site asset preloading.
   "Soul" enters from the left, "Spry" from the right, they collide,
   "By Shiimpy" appears, the lockup scales up then zooms backward.
   ============================================================= */
(function () {
  'use strict';

  var body = document.body;
  var mode = body.getAttribute('data-loader') || 'curtain';
  var pl = document.getElementById('preloader');
  var MIN_TIME = 2650;           // minimum on-screen time for the animation
  var MAX_TIME = 7000;           // hard safety cap
  var start = Date.now();
  var done = false;

  function finish() {
    if (done) return; done = true;
    if (pl) {
      pl.classList.add('pl-out');
      setTimeout(function () {
        body.classList.add('loaded');
        document.dispatchEvent(new CustomEvent('ss:loaded'));
        setTimeout(function () { if (pl && pl.parentNode) pl.parentNode.removeChild(pl); }, 1000);
      }, 780);
    } else {
      body.classList.add('loaded');
      document.dispatchEvent(new CustomEvent('ss:loaded'));
    }
  }

  /* -----------------------------------------------------------
     Sub-pages: no full loader, just wait for load then reveal
  ----------------------------------------------------------- */
  if (mode !== 'full' || !pl) {
    if (document.readyState === 'complete') { finish(); }
    else { window.addEventListener('load', finish); setTimeout(finish, 2200); }
    return;
  }

  body.classList.add('is-locked');
  pl.classList.add('pl-run');

  /* -----------------------------------------------------------
     Asset manifest — everything that must be warm before reveal
  ----------------------------------------------------------- */
  var M = (window.SS && window.SS.media) || {};
  var px = (window.SS && window.SS.px) || function (id, w, h) {
    return 'https://images.pexels.com/photos/' + id + '/pexels-photo-' + id + '.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=' + w + '&h=' + h;
  };

  var urls = [];
  // 1. every <img> already in the document
  document.querySelectorAll('img').forEach(function (im) {
    var s = im.currentSrc || im.getAttribute('src');
    if (s) urls.push(s);
  });
  // 2. inline background images flagged for preload
  document.querySelectorAll('[data-preload]').forEach(function (el) {
    urls.push(el.getAttribute('data-preload'));
  });
  // 3. hero imagery used by other pages (warms the cache for instant navigation)
  (M.clinic || []).slice(0, 8).forEach(function (id) { urls.push(px(id, 1200, 800)); });
  (M.beauty || []).slice(0, 3).forEach(function (id) { urls.push(px(id, 800, 1100)); });

  urls = urls.filter(function (v, i, a) { return v && a.indexOf(v) === i; });

  var total = urls.length + 1; // +1 for the hero video
  var loaded = 0;
  var bar = pl.querySelector('.pl-bar i');
  var pct = pl.querySelector('.pl-pct');
  var shown = 0;

  function tick() {
    loaded++;
    var real = Math.min(100, Math.round((loaded / total) * 100));
    if (real > shown) { shown = real; }
    if (bar) bar.style.width = shown + '%';
    if (pct) pct.textContent = String(shown).padStart(3, '0') + '%';
    if (loaded >= total) { gate(); }
  }

  urls.forEach(function (u) {
    var im = new Image();
    im.onload = im.onerror = tick;
    im.src = u;
    if (im.complete) { /* cached */ }
  });

  /* Hero video — resolve as soon as it can play through the first frames */
  (function warmVideo() {
    var v = document.querySelector('video[data-hero]');
    if (!v) { tick(); return; }
    var settled = false;
    var ok = function () { if (!settled) { settled = true; tick(); } };
    v.addEventListener('loadeddata', ok, { once: true });
    v.addEventListener('canplay', ok, { once: true });
    v.addEventListener('error', ok, { once: true });
    setTimeout(ok, 3200);
    try { v.load(); } catch (e) { /* noop */ }
  })();

  /* Fonts */
  if (document.fonts && document.fonts.ready) { document.fonts.ready.catch(function () {}); }

  function gate() {
    var elapsed = Date.now() - start;
    var wait = Math.max(0, MIN_TIME - elapsed);
    if (bar) bar.style.width = '100%';
    if (pct) pct.textContent = '100%';
    setTimeout(finish, wait);
  }

  // Hard safety net so the site can never get stuck behind the loader
  setTimeout(function () { gate(); setTimeout(finish, 400); }, MAX_TIME);

  /* -----------------------------------------------------------
     Optional GSAP-refined timeline (falls back to pure CSS)
  ----------------------------------------------------------- */
  document.addEventListener('ss:gsap', function () {
    if (!window.gsap) return;
    var g = window.gsap;
    pl.classList.remove('pl-run');
    var tl = g.timeline({ defaults: { ease: 'power4.out' } });
    tl.fromTo('.pl-soul', { x: '-46vw', rotate: -7, opacity: 0, filter: 'blur(8px)' },
                          { x: 0, rotate: 0, opacity: 1, filter: 'blur(0px)', duration: 1.25 }, 0.15)
      .fromTo('.pl-spry', { x: '46vw', rotate: 7, opacity: 0, filter: 'blur(8px)' },
                          { x: 0, rotate: 0, opacity: 1, filter: 'blur(0px)', duration: 1.25 }, 0.15)
      .to('.pl-word', { scale: 1.045, duration: .22, yoyo: true, repeat: 1, ease: 'power2.inOut' }, 1.3)
      .to('.pl-by', { opacity: 1, y: 0, letterSpacing: '0.62em', duration: .85 }, 1.35)
      .to('.pl-rule', { width: 'clamp(120px,22vw,260px)', duration: 1 }, 1.4);
  });

  document.addEventListener('ss:loaded', function () { body.classList.remove('is-locked'); });
})();
