/* =============================================================
   SOUL SPRY BY SHIIMPY — gallery.js
   Masonry gallery (10 photographs + 10 films) with filters and a
   premium lightbox (keyboard, swipe and click navigation).
   Local files in /images/gallery + /videos are used first; the
   bundled remote placeholders load only if a local file is missing.
   ============================================================= */
(function () {
  'use strict';

  var host = document.getElementById('gallery-grid');
  var preview = document.getElementById('gallery-preview');
  if (!host && !preview) return;

  var SS = window.SS || {};
  var base = SS.base || '';
  var px = SS.px || function (id, w, h) {
    return 'https://images.pexels.com/photos/' + id + '/pexels-photo-' + id + '.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=' + w + '&h=' + h;
  };
  var vid = function (id) {
    var map = {
      4264878: 'https://videos.pexels.com/video-files/4264878/4264878-uhd_3840_2160_30fps.mp4',
      7423537: 'https://videos.pexels.com/video-files/7423537/7423537-uhd_3840_2160_30fps.mp4',
      7581433: 'https://videos.pexels.com/video-files/7581433/7581433-uhd_4096_2160_25fps.mp4',
      4264881: 'https://videos.pexels.com/video-files/4264881/4264881-uhd_3840_2160_30fps.mp4',
      7423554: 'https://videos.pexels.com/video-files/7423554/7423554-uhd_3840_2160_30fps.mp4',
      3763974: 'https://videos.pexels.com/video-files/3763974/3763974-uhd_2160_3840_25fps.mp4',
      8056004: 'https://videos.pexels.com/video-files/8056004/8056004-uhd_2160_3840_30fps.mp4',
      10198572: 'https://videos.pexels.com/video-files/10198572/10198572-hd_2160_4096_30fps.mp4',
      7477895: 'https://videos.pexels.com/video-files/7477895/7477895-uhd_2160_3840_24fps.mp4',
      8995594: 'https://videos.pexels.com/video-files/8995594/8995594-uhd_2160_3840_25fps.mp4'
    };
    return map[id];
  };

  var PHOTO_META = [
    [3985361, 'Purifying Ritual', 'Medi-Facial Suite'],
    [30797174, 'The Glow Standard', 'Post-Treatment Result'],
    [4586726, 'Precision Laser', 'Laser Bay'],
    [3985344, 'Quiet Luxury', 'Treatment Room'],
    [12115045, 'Clinical Detail', 'Sterile Protocol'],
    [10521230, 'The Clinic', 'Noida Flagship'],
    [3762405, 'Skin, Perfected', 'Client Result'],
    [32260065, 'Advanced Dermatology', 'Consultation'],
    [5619462, 'Certified Technology', 'Device Suite'],
    [16131214, 'Signature Facial', 'Aesthetic Lounge']
  ];
  var VIDEO_META = [
    [4264878, 'Hydra Glow Session', 'Film'],
    [7423537, 'Radiance Therapy', 'Film'],
    [7581433, 'Aesthetic Care', 'Film'],
    [4264881, 'The Soul Spry Touch', 'Film'],
    [7423554, 'Cosmetology in Motion', 'Film'],
    [3763974, 'Detox Mask Ritual', 'Film'],
    [8056004, 'Lip Artistry', 'Film'],
    [10198572, 'Eye Renewal', 'Film'],
    [7477895, 'Facial Massage', 'Film'],
    [8995594, 'Daily Skin Ritual', 'Film']
  ];

  var ITEMS = [];
  PHOTO_META.forEach(function (m, i) {
    ITEMS.push({
      type: 'photo', title: m[1], sub: m[2],
      thumb: px(m[0], 800, [1000, 700, 900, 1150, 760, 880, 1080, 720, 940, 820][i]),
      full: px(m[0], 1600, 1100),
      local: base + 'images/gallery/photo-' + String(i + 1).padStart(2, '0') + '.jpg'
    });
  });
  VIDEO_META.forEach(function (m, i) {
    ITEMS.push({
      type: 'video', title: m[1], sub: m[2],
      thumb: vid(m[0]), full: vid(m[0]),
      poster: px(PHOTO_META[i][0], 800, 900),
      local: base + 'videos/gallery/film-' + String(i + 1).padStart(2, '0') + '.mp4'
    });
  });

  // Interleave photos and films for an editorial rhythm
  var ORDER = [];
  for (var i = 0; i < 10; i++) { ORDER.push(ITEMS[i]); ORDER.push(ITEMS[i + 10]); }

  var PLAY = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';

  function itemHTML(it, idx) {
    var media = it.type === 'photo'
      ? '<img loading="lazy" decoding="async" src="' + it.local + '" data-fb="' + it.thumb + '" alt="' + it.title + ' — Soul Spry By Shiimpy" onerror="this.onerror=null;this.src=this.dataset.fb">'
      : '<video data-autoplay muted loop playsinline preload="metadata" poster="' + it.poster + '">' +
          '<source src="' + it.local + '" type="video/mp4"><source src="' + it.thumb + '" type="video/mp4"></video>';
    return '<figure class="m-item" data-type="' + it.type + '" data-i="' + idx + '" tabindex="0" role="button" aria-label="Open ' + it.title + '">' +
      media +
      (it.type === 'video' ? '<span class="m-play">' + PLAY + '</span>' : '') +
      '<figcaption class="m-cap"><b>' + it.title + '</b><small>' + it.sub + '</small></figcaption>' +
      '</figure>';
  }

  if (host) { host.innerHTML = ORDER.map(itemHTML).join(''); }
  if (preview) { preview.innerHTML = ORDER.slice(0, 6).map(itemHTML).join(''); }

  /* ---------- Filters ---------- */
  var fbar = document.getElementById('gal-filter');
  if (fbar && host) {
    fbar.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      fbar.querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      var f = b.getAttribute('data-f');
      host.querySelectorAll('.m-item').forEach(function (it) {
        it.style.display = (f === 'all' || it.getAttribute('data-type') === f) ? '' : 'none';
      });
    });
  }

  /* ---------- Lightbox ---------- */
  var lb = document.getElementById('lightbox');
  if (!lb) return;
  var stage = lb.querySelector('.lb-stage');
  var cap = lb.querySelector('.lb-cap');
  var current = 0;
  var listRef = ORDER;

  function open(idx) {
    current = idx;
    render();
    lb.classList.add('on');
    document.body.classList.add('is-locked');
    requestAnimationFrame(function () { lb.classList.add('show'); });
    if (window.lenis) window.lenis.stop();
  }
  function close() {
    lb.classList.remove('show');
    document.body.classList.remove('is-locked');
    setTimeout(function () { lb.classList.remove('on'); stage.innerHTML = ''; }, 420);
    if (window.lenis) window.lenis.start();
  }
  function step(d) {
    var n = listRef.length;
    current = (current + d + n) % n;
    render();
  }
  function render() {
    var it = listRef[current];
    stage.innerHTML = it.type === 'photo'
      ? '<img src="' + it.local + '" data-fb="' + it.full + '" alt="' + it.title + '" onerror="this.onerror=null;this.src=this.dataset.fb">'
      : '<video controls autoplay playsinline poster="' + it.poster + '"><source src="' + it.local + '" type="video/mp4"><source src="' + it.full + '" type="video/mp4"></video>';
    cap.textContent = it.title + ' — ' + it.sub;
  }

  [host, preview].forEach(function (h) {
    if (!h) return;
    h.addEventListener('click', function (e) {
      var f = e.target.closest('.m-item'); if (!f) return;
      open(parseInt(f.getAttribute('data-i'), 10));
    });
    h.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var f = e.target.closest('.m-item'); if (!f) return;
      e.preventDefault(); open(parseInt(f.getAttribute('data-i'), 10));
    });
  });

  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', function () { step(-1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('on')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  // Touch swipe
  var sx = 0;
  lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1);
  }, { passive: true });

  if (window.ssObserve) window.ssObserve();
})();
