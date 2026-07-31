/* =============================================================
   SOUL SPRY BY SHIIMPY — main.js
   Global config, shared UI chrome (nav / footer / floating widgets),
   navigation behaviour, custom cursor, page transitions.
   ============================================================= */
(function () {
  'use strict';

  /* -----------------------------------------------------------
     1. GLOBAL CONFIG  —  edit clinic details in ONE place
  ----------------------------------------------------------- */
  var BASE = window.SS_BASE === undefined ? '' : window.SS_BASE; // '' on root, '../' inside /pages

  var SS = window.SS = {
    base: BASE,
    brand: { name: 'Soul Spry', by: 'By Shiimpy', full: 'Soul Spry By Shiimpy' },
    contact: {
      phoneDisplay: '+91 98110 00000',      // ← replace with the clinic number
      phoneDial: '+919811000000',
      whatsapp: '919811000000',
      email: 'care@soulsprybyshiimpy.com',
      instagram: 'https://www.instagram.com/soulsprybyshiimpy',
      addressLine1: 'Soul Spry By Shiimpy — Skin, Hair & Aesthetics',
      addressLine2: 'Sector 50, Noida, Uttar Pradesh 201301, India',
      hours: [
        ['Monday – Friday', '10:00 AM – 8:00 PM'],
        ['Saturday', '10:00 AM – 8:30 PM'],
        ['Sunday', '11:00 AM – 5:00 PM'],
        ['Public Holidays', 'By Appointment']
      ]
    },
    nav: [
      { label: 'Home', href: 'index.html', key: 'home' },
      { label: 'About', href: 'pages/about.html', key: 'about' },
      { label: 'Services', href: 'pages/services.html', key: 'services' },
      { label: 'Gallery', href: 'pages/gallery.html', key: 'gallery' },
      { label: 'Book Appointment', href: 'pages/appointment.html', key: 'appointment' },
      { label: 'Contact', href: 'pages/contact.html', key: 'contact' }
    ]
  };

  /* Remote premium placeholders — swap for /images + /videos files anytime.
     Local paths are always tried FIRST (see markup), these are the fallbacks. */
  SS.px = function (id, w, h) {
    return 'https://images.pexels.com/photos/' + id + '/pexels-photo-' + id +
      '.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=' + w + '&h=' + h;
  };
  SS.media = {
    heroVideo: 'https://videos.pexels.com/video-files/4264878/4264878-uhd_3840_2160_30fps.mp4',
    contactVideo: 'https://videos.pexels.com/video-files/7581433/7581433-uhd_4096_2160_25fps.mp4',
    galleryVideos: [4264878, 7423537, 7581433, 4264881, 7423554, 3763974, 8056004, 10198572, 7477895, 8995594],
    clinic: [3985361, 3985344, 12115045, 3985358, 3985323, 4586726, 32260065, 4586728, 12115047, 5619462, 3985332, 10521230, 16131214, 7581573],
    beauty: [30797174, 3762405, 34460007, 34615421, 3762758]
  };
  SS.wa = function (text) {
    return 'https://wa.me/' + SS.contact.whatsapp + '?text=' + encodeURIComponent(text || 'Hello Soul Spry By Shiimpy, I would like to know more about your treatments.');
  };
  SS.maps = function () {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(SS.contact.addressLine1 + ', ' + SS.contact.addressLine2);
  };
  SS.url = function (p) { return BASE + p; };

  /* -----------------------------------------------------------
     2. ICON LIBRARY (inline SVG — zero requests)
  ----------------------------------------------------------- */
  var ICON = SS.icon = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15s-.77.96-.94 1.16c-.17.2-.35.22-.64.08-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.470s1.06 2.86 1.21 3.06c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 004.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2z"/></svg>',
    call: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.8 19.8 0 012.12 4.2 2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0122 16.92z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r="1.2" fill="currentColor" stroke="none"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>',
    arrow: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 10c0 6.5-9 13-9 13s-9-6.5-9-13a9 9 0 1118 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    mail: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="M3 7l9 6 9-6"/></svg>',
    clock: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>'
  };

  /* -----------------------------------------------------------
     3. BUILD SHARED CHROME
  ----------------------------------------------------------- */
  var page = document.body.getAttribute('data-page') || 'home';

  function navLinks(cls) {
    return SS.nav.map(function (n) {
      return '<a class="' + (n.key === page ? 'active ' : '') + (cls || '') + '" href="' + SS.url(n.href) + '">' + n.label + '</a>';
    }).join('');
  }

  var navHost = document.getElementById('site-nav');
  if (navHost) {
    navHost.className = 'site-nav';
    navHost.innerHTML =
      '<div class="nav-inner">' +
        '<a class="brand" href="' + SS.url('index.html') + '" aria-label="Soul Spry By Shiimpy — Home">' +
          '<img class="brand-mark" src="' + SS.url('images/logo.png') + '" alt="Soul Spry By Shiimpy logo" onerror="this.style.display=\'none\'">' +
          '<span class="brand-text"><b>Soul Spry</b><small>By Shiimpy</small></span>' +
        '</a>' +
        '<nav class="nav-links" aria-label="Primary">' +
          SS.nav.slice(0, 4).map(function (n) {
            return '<a class="' + (n.key === page ? 'active' : '') + '" href="' + SS.url(n.href) + '">' + n.label + '</a>';
          }).join('') +
          '<a class="' + (page === 'contact' ? 'active' : '') + '" href="' + SS.url('pages/contact.html') + '">Contact</a>' +
        '</nav>' +
        '<a class="btn btn-sm nav-cta magnetic" href="' + SS.url('pages/appointment.html') + '"><span>Book Appointment</span></a>' +
        '<button class="nav-toggle" aria-label="Open menu" aria-expanded="false"><i></i><i></i><i></i></button>' +
      '</div>';

    var drawer = document.createElement('div');
    drawer.className = 'nav-drawer';
    drawer.innerHTML = navLinks() +
      '<div class="dr-foot">' +
        '<a class="btn btn-sm" href="' + SS.url('pages/appointment.html') + '"><span>Book Now</span></a>' +
        '<a class="btn btn-sm btn-ghost" href="tel:' + SS.contact.phoneDial + '"><span>Call Clinic</span></a>' +
      '</div>';
    document.body.appendChild(drawer);

    var toggle = navHost.querySelector('.nav-toggle');
    toggle.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      document.body.classList.toggle('is-locked', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    drawer.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { document.body.classList.remove('menu-open', 'is-locked'); }
    });
  }

  /* ---- Footer ---- */
  var footHost = document.getElementById('site-footer');
  if (footHost) {
    footHost.className = 'site-footer';
    footHost.innerHTML =
      '<div class="container"><div class="f-grid">' +
        '<div class="f-col f-brand" data-reveal="up">' +
          '<b>Soul Spry</b><small>By Shiimpy</small>' +
          '<p style="margin-top:1rem">A luxury skin, hair &amp; wellness destination in Noida — where advanced dermatology, clinical nutrition and quiet elegance meet.</p>' +
          '<div class="f-social">' +
            '<a href="' + SS.wa() + '" target="_blank" rel="noopener" aria-label="WhatsApp"><span style="width:18px;height:18px;display:block">' + ICON.wa + '</span></a>' +
            '<a href="' + SS.contact.instagram + '" target="_blank" rel="noopener" aria-label="Instagram"><span style="width:18px;height:18px;display:block">' + ICON.ig + '</span></a>' +
            '<a href="tel:' + SS.contact.phoneDial + '" aria-label="Call"><span style="width:18px;height:18px;display:block">' + ICON.call + '</span></a>' +
          '</div>' +
        '</div>' +
        '<div class="f-col" data-reveal="up" style="--d:80ms"><h4>Explore</h4><ul>' +
          SS.nav.map(function (n) { return '<li><a href="' + SS.url(n.href) + '">' + n.label + '</a></li>'; }).join('') +
        '</ul></div>' +
        '<div class="f-col" data-reveal="up" style="--d:160ms"><h4>Signature</h4><ul>' +
          ['HydraFacial Glow', 'Botox &amp; Fillers', 'Laser Hair Removal', 'Acne Scar Revision', 'PRP Hair Restoration', 'Weight &amp; Diet Plans']
            .map(function (s) { return '<li><a href="' + SS.url('pages/services.html') + '">' + s + '</a></li>'; }).join('') +
        '</ul></div>' +
        '<div class="f-col" data-reveal="up" style="--d:240ms"><h4>Visit Us</h4>' +
          '<p style="margin-bottom:.9rem">' + SS.contact.addressLine1 + '<br>' + SS.contact.addressLine2 + '</p>' +
          '<ul>' +
            '<li><a href="tel:' + SS.contact.phoneDial + '">' + SS.contact.phoneDisplay + '</a></li>' +
            '<li><a href="mailto:' + SS.contact.email + '">' + SS.contact.email + '</a></li>' +
            '<li><a href="' + SS.maps() + '" target="_blank" rel="noopener">Get Directions →</a></li>' +
          '</ul>' +
        '</div>' +
      '</div>' +
      '<div class="f-bottom"><span>© ' + new Date().getFullYear() + ' Soul Spry By Shiimpy. All rights reserved.</span>' +
      '<span>Crafted with care in Noida · Skin · Hair · Aesthetics · Nutrition</span></div></div>';
  }

  /* ---- Floating action buttons ---- */
  var stack = document.createElement('div');
  stack.className = 'float-stack';
  stack.innerHTML =
    '<a class="fbtn wa" data-label="WhatsApp Us" href="' + SS.wa() + '" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><span class="pulse-ring"></span>' + ICON.wa + '</a>' +
    '<a class="fbtn call" data-label="Call Clinic" href="tel:' + SS.contact.phoneDial + '" aria-label="Call the clinic">' + ICON.call + '</a>' +
    '<a class="fbtn ig" data-label="Instagram" href="' + SS.contact.instagram + '" target="_blank" rel="noopener" aria-label="Instagram">' + ICON.ig + '</a>' +
    '<button class="fbtn top" data-label="Back To Top" aria-label="Back to top">' + ICON.up + '</button>';
  document.body.appendChild(stack);

  var topBtn = stack.querySelector('.fbtn.top');
  topBtn.addEventListener('click', function () {
    if (window.lenis) { window.lenis.scrollTo(0, { duration: 1.4 }); }
    else { window.scrollTo({ top: 0, behavior: 'smooth' }); }
  });

  /* ---- Floating "Need Help?" box (open by default, closable) ---- */
  var help = document.createElement('aside');
  help.className = 'help-box';
  help.setAttribute('aria-label', 'Need help? Contact us');
  help.innerHTML =
    '<span class="hb-dot"></span>' +
    '<button class="hb-close" aria-label="Close help box">' + ICON.close + '</button>' +
    '<b>Need Help?</b>' +
    '<p>Speak with our aesthetic advisor and find the right treatment for your skin.</p>' +
    '<a class="btn btn-sm" href="' + SS.url('pages/contact.html') + '"><span>Contact Us</span>' + ICON.arrow + '</a>';
  document.body.appendChild(help);
  if (sessionStorage.getItem('ss-help-closed') === '1') { help.classList.add('hidden'); }
  help.querySelector('.hb-close').addEventListener('click', function () {
    help.classList.add('hidden');
    sessionStorage.setItem('ss-help-closed', '1');
  });

  /* -----------------------------------------------------------
     4. NAVBAR SCROLL STATE + BACK TO TOP
  ----------------------------------------------------------- */
  var lastY = 0, ticking = false;
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (navHost) {
      navHost.classList.toggle('scrolled', y > 60);
      navHost.classList.toggle('hide', y > 520 && y > lastY && !document.body.classList.contains('menu-open'));
    }
    topBtn.classList.toggle('on', y > 700);
    lastY = y;
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* -----------------------------------------------------------
     5. CUSTOM CURSOR (desktop only)
  ----------------------------------------------------------- */
  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches && window.innerWidth > 900) {
    var dot = document.createElement('div'); dot.className = 'cursor-dot';
    var ring = document.createElement('div'); ring.className = 'cursor-ring';
    document.body.append(dot, ring);
    var mx = window.innerWidth / 2, my = window.innerHeight / 2, rx = mx, ry = my;
    document.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; });
    (function loop() {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      dot.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)';
      ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
      requestAnimationFrame(loop);
    })();
    document.addEventListener('mouseover', function (e) {
      var hot = e.target.closest('a,button,.card,.m-item,input,select,textarea');
      document.body.classList.toggle('cursor-active', !!hot);
    });
  }

  /* -----------------------------------------------------------
     6. PAGE TRANSITIONS (curtain wipe between pages)
  ----------------------------------------------------------- */
  var curtain = document.getElementById('curtain');
  if (curtain) {
    var reveal = function () { requestAnimationFrame(function () { curtain.classList.add('up'); }); };
    if (document.body.getAttribute('data-loader') === 'full') {
      document.addEventListener('ss:loaded', reveal);
    } else {
      window.addEventListener('load', reveal);
      setTimeout(reveal, 900); // safety
    }

    document.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (!a) return;
      var href = a.getAttribute('href') || '';
      if (a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (!href || href.charAt(0) === '#' || /^(mailto|tel|https?):/.test(href)) return;
      e.preventDefault();
      document.body.classList.remove('menu-open', 'is-locked');
      curtain.classList.remove('up');
      curtain.classList.add('down');
      setTimeout(function () { window.location.href = href; }, 560);
    });
    // Restore on browser back/forward
    window.addEventListener('pageshow', function (ev) { if (ev.persisted) { curtain.classList.remove('down'); curtain.classList.add('up'); } });
  }

  /* -----------------------------------------------------------
     7. YEAR STAMPS + EXTERNAL LINK HARDENING
  ----------------------------------------------------------- */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  document.querySelectorAll('a[target="_blank"]').forEach(function (a) {
    if (!a.rel) a.rel = 'noopener noreferrer';
  });

  /* -----------------------------------------------------------
     8. TEMPLATED CONTACT VALUES  (data-ss="phone|wa|ig|mail|maps|address")
  ----------------------------------------------------------- */
  document.querySelectorAll('[data-ss]').forEach(function (el) {
    var k = el.getAttribute('data-ss');
    if (k === 'phone') { el.textContent = SS.contact.phoneDisplay; if (el.tagName === 'A') el.href = 'tel:' + SS.contact.phoneDial; }
    if (k === 'mail') { el.textContent = SS.contact.email; if (el.tagName === 'A') el.href = 'mailto:' + SS.contact.email; }
    if (k === 'wa') { el.href = SS.wa(el.getAttribute('data-msg')); }
    if (k === 'ig') { el.href = SS.contact.instagram; }
    if (k === 'maps') { el.href = SS.maps(); }
    if (k === 'address') { el.innerHTML = SS.contact.addressLine1 + '<br>' + SS.contact.addressLine2; }
  });

  document.dispatchEvent(new CustomEvent('ss:chrome'));
})();
