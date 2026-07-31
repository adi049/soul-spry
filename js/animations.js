/* =============================================================
   SOUL SPRY BY SHIIMPY — animations.js
   Lenis smooth scroll · GSAP/ScrollTrigger · AOS · IntersectionObserver
   reveals · text splitting · parallax · counters · 3D tilt · magnetics
   Every enhancement degrades gracefully if a CDN is unavailable.
   ============================================================= */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isTouch = window.matchMedia('(hover:none)').matches;

  /* -----------------------------------------------------------
     1. LENIS SMOOTH SCROLL
  ----------------------------------------------------------- */
  if (window.Lenis && !reduce) {
    var lenis = new window.Lenis({
      duration: 1.15,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6
    });
    window.lenis = lenis;
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    // anchor links
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var t = document.querySelector(id);
      if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -90, duration: 1.5 }); }
    });
  }

  /* -----------------------------------------------------------
     2. GSAP + SCROLLTRIGGER
  ----------------------------------------------------------- */
  var hasGSAP = !!(window.gsap && window.ScrollTrigger) && !reduce;
  if (hasGSAP) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    if (window.lenis) {
      window.lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add(function (t) { window.lenis.raf(t * 1000); });
      window.gsap.ticker.lagSmoothing(0);
    }
  }
  if (window.gsap) document.dispatchEvent(new CustomEvent('ss:gsap'));

  /* -----------------------------------------------------------
     3. AOS
  ----------------------------------------------------------- */
  if (window.AOS) {
    window.AOS.init({ duration: 1100, easing: 'ease-out-cubic', once: true, offset: 90, disable: reduce });
  }

  /* -----------------------------------------------------------
     4. TEXT SPLITTING  (data-split="word" | "char")
  ----------------------------------------------------------- */
  function splitText(el) {
    var kind = el.getAttribute('data-split');
    var stepAttr = parseFloat(el.getAttribute('data-split-step'));
    var step = isNaN(stepAttr) ? (kind === 'char' ? 26 : 70) : stepAttr;
    var text = el.textContent.trim();
    var i = 0, html = '';
    if (kind === 'char') {
      el.classList.add('tr-char');
      text.split('').forEach(function (c) {
        html += c === ' ' ? ' ' : '<span class="split-char" style="--cd:' + (i++ * step) + 'ms">' + c + '</span>';
      });
    } else {
      el.classList.add('tr-mask');
      text.split(/\s+/).forEach(function (w) {
        html += '<span class="split-line"><span class="split-word" style="--wd:' + (i++ * step) + 'ms">' + w + '</span></span> ';
      });
    }
    el.innerHTML = html;
  }
  document.querySelectorAll('[data-split]').forEach(splitText);

  /* -----------------------------------------------------------
     5. INTERSECTION OBSERVER REVEALS (core, framework-free)
  ----------------------------------------------------------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target;
      el.classList.add('in');
      if (el.hasAttribute('data-stagger')) {
        var gap = parseInt(el.getAttribute('data-stagger'), 10) || 110;
        Array.prototype.forEach.call(el.children, function (c, i) {
          c.style.transitionDelay = (i * gap) + 'ms';
        });
      }
      if (el.hasAttribute('data-count')) runCounter(el);
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  function observeAll() {
    document.querySelectorAll('[data-reveal]:not(.in),[data-stagger]:not(.in),[data-split]:not(.in),[data-count]:not(.in)')
      .forEach(function (el) { io.observe(el); });
  }
  observeAll();
  window.ssObserve = observeAll; // re-run after dynamic injection

  /* -----------------------------------------------------------
     6. COUNTERS
  ----------------------------------------------------------- */
  function runCounter(el) {
    var target = parseFloat(el.getAttribute('data-count')) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var dur = 1800, t0 = null;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur);
      var eased = 1 - Math.pow(1 - p, 4);
      var val = target * eased;
      el.textContent = (target % 1 === 0 ? Math.round(val) : val.toFixed(1)) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* -----------------------------------------------------------
     7. PARALLAX  (data-parallax="0.18")
  ----------------------------------------------------------- */
  var pxEls = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  if (pxEls.length && !reduce) {
    if (hasGSAP) {
      pxEls.forEach(function (el) {
        var amt = parseFloat(el.getAttribute('data-parallax')) || 0.15;
        window.gsap.fromTo(el, { yPercent: -amt * 50 }, {
          yPercent: amt * 50, ease: 'none',
          scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: true }
        });
      });
    } else {
      var raf2 = false;
      window.addEventListener('scroll', function () {
        if (raf2) return; raf2 = true;
        requestAnimationFrame(function () {
          var vh = window.innerHeight;
          pxEls.forEach(function (el) {
            var r = el.getBoundingClientRect();
            if (r.bottom < -200 || r.top > vh + 200) return;
            var amt = parseFloat(el.getAttribute('data-parallax')) || 0.15;
            var prog = (r.top + r.height / 2 - vh / 2) / vh;
            el.style.transform = 'translate3d(0,' + (prog * amt * 100).toFixed(2) + 'px,0)';
          });
          raf2 = false;
        });
      }, { passive: true });
    }
  }

  /* -----------------------------------------------------------
     8. HERO ENTRANCE (runs once the preloader is gone)
  ----------------------------------------------------------- */
  function heroIn() {
    var hero = document.querySelector('[data-hero-scope]');
    if (!hero) return;
    var items = hero.querySelectorAll('[data-hero-item]');
    if (hasGSAP) {
      window.gsap.fromTo(items, { y: 46, opacity: 0, filter: 'blur(10px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.25, stagger: 0.11, ease: 'power4.out', delay: 0.1 });
      var media = hero.querySelector('.hero-media video, .hero-media img');
      if (media) {
        window.gsap.fromTo(media, { scale: 1.22 }, { scale: 1.08, duration: 2.4, ease: 'power3.out' });
        window.gsap.to(media, {
          yPercent: 12, ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }
        });
      }
      window.gsap.to(hero.querySelector('.hero-inner'), {
        y: -60, opacity: .25, ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }
      });
    } else {
      items.forEach(function (el, i) {
        el.style.opacity = 0; el.style.transform = 'translateY(40px)';
        el.style.transition = 'opacity 1s var(--ease) ' + (i * 110) + 'ms, transform 1s var(--ease) ' + (i * 110) + 'ms';
        requestAnimationFrame(function () { el.style.opacity = 1; el.style.transform = 'none'; });
      });
    }
  }
  if (document.body.classList.contains('loaded')) heroIn();
  else document.addEventListener('ss:loaded', heroIn);

  /* -----------------------------------------------------------
     9. SCROLLTRIGGER SECTION POLISH
  ----------------------------------------------------------- */
  if (hasGSAP) {
    document.querySelectorAll('[data-gsap="rise"]').forEach(function (el) {
      window.gsap.fromTo(el, { y: 70, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }
      });
    });
    document.querySelectorAll('[data-gsap="grid"]').forEach(function (el) {
      window.gsap.fromTo(el.children, { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1.05, stagger: 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 86%' }
      });
    });
    window.addEventListener('load', function () { window.ScrollTrigger.refresh(); });
  }

  /* -----------------------------------------------------------
     10. 3D TILT CARDS
  ----------------------------------------------------------- */
  if (!isTouch && !reduce) {
    document.addEventListener('pointermove', function (e) {
      var card = e.target.closest('.tilt');
      if (!card) return;
      var r = card.getBoundingClientRect();
      var px2 = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      var max = parseFloat(card.getAttribute('data-tilt')) || 9;
      card.style.transform = 'perspective(1000px) rotateY(' + (px2 * max) + 'deg) rotateX(' + (-py * max) + 'deg) translateY(-8px) scale(1.015)';
      card.style.setProperty('--gx', ((px2 + 0.5) * 100) + '%');
      card.style.setProperty('--gy', ((py + 0.5) * 100) + '%');
    });
    document.addEventListener('pointerout', function (e) {
      var card = e.target.closest('.tilt');
      if (card && !card.contains(e.relatedTarget)) { card.style.transform = ''; }
    });

    /* 11. MAGNETIC BUTTONS */
    document.querySelectorAll('.magnetic').forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.28;
        var y = (e.clientY - r.top - r.height / 2) * 0.42;
        btn.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
      });
      btn.addEventListener('pointerleave', function () { btn.style.transform = ''; });
    });

    /* 12. MOUSE-DRIVEN AMBIENT ORBS */
    var orbs = document.querySelectorAll('.orb');
    if (orbs.length) {
      document.addEventListener('mousemove', function (e) {
        var cx = (e.clientX / window.innerWidth - 0.5);
        var cy = (e.clientY / window.innerHeight - 0.5);
        orbs.forEach(function (o, i) {
          var d = (i + 1) * 14;
          o.style.marginLeft = (cx * d) + 'px';
          o.style.marginTop = (cy * d) + 'px';
        });
      }, { passive: true });
    }
  }

  /* -----------------------------------------------------------
     13. LAZY VIDEO — only play what is on screen (battery + FPS)
  ----------------------------------------------------------- */
  var vio = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var v = en.target;
      if (en.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else { v.pause(); }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('video[data-autoplay]').forEach(function (v) { vio.observe(v); });

  /* -----------------------------------------------------------
     14. NATIVE LAZY LOAD FALLBACK
  ----------------------------------------------------------- */
  if (!('loading' in HTMLImageElement.prototype)) {
    var lio = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (e.isIntersecting) { var im = e.target; if (im.dataset.src) im.src = im.dataset.src; lio.unobserve(im); }
      });
    });
    document.querySelectorAll('img[data-src]').forEach(function (im) { lio.observe(im); });
  }
})();
