/* =============================================================
   SOUL SPRY BY SHIIMPY — appointment.js
   Luxury booking form: live validation, elegant success sequence
   and a pre-filled WhatsApp hand-off (no backend required).
   ============================================================= */
(function () {
  'use strict';

  var form = document.getElementById('booking-form');
  if (!form) return;

  var SS = window.SS || {};
  var veil = document.getElementById('booking-success');
  var waLink = document.getElementById('wa-continue');
  var submitBtn = form.querySelector('[type="submit"]');

  /* ---------- Date guard: no past dates, 6-month window ---------- */
  var dateEl = form.querySelector('#pdate');
  if (dateEl) {
    var t = new Date();
    var iso = function (d) { return d.toISOString().split('T')[0]; };
    dateEl.min = iso(t);
    var max = new Date(t.getTime()); max.setMonth(max.getMonth() + 6);
    dateEl.max = iso(max);
  }

  /* ---------- Validators ---------- */
  var RULES = {
    name: function (v) { return v.trim().length >= 2 || 'Please enter your full name.'; },
    phone: function (v) {
      var d = v.replace(/[^0-9]/g, '');
      return (d.length >= 10 && d.length <= 13) || 'Enter a valid 10-digit mobile number.';
    },
    email: function (v) { return (!v.trim() || /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim())) || 'Enter a valid email address.'; },
    pdate: function (v) { return !!v || 'Choose your preferred date.'; },
    ptime: function (v) { return !!v || 'Choose your preferred time.'; },
    treatment: function (v) { return !!v || 'Select the treatment you are interested in.'; }
  };

  function setErr(el, msg) {
    var field = el.closest('.field');
    var slot = field.querySelector('.err');
    if (msg) { field.classList.add('invalid'); if (slot) slot.textContent = msg; }
    else { field.classList.remove('invalid'); if (slot) slot.textContent = ''; }
  }

  function validate(el) {
    var rule = RULES[el.id];
    if (!rule) return true;
    var res = rule(el.value);
    setErr(el, res === true ? '' : res);
    return res === true;
  }

  Object.keys(RULES).forEach(function (id) {
    var el = form.querySelector('#' + id);
    if (!el) return;
    el.addEventListener('blur', function () { validate(el); });
    el.addEventListener('input', function () { if (el.closest('.field').classList.contains('invalid')) validate(el); });
    el.addEventListener('change', function () { validate(el); });
  });

  /* ---------- Pretty date formatting ---------- */
  function prettyDate(v) {
    if (!v) return '';
    var d = new Date(v + 'T00:00:00');
    if (isNaN(d)) return v;
    return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }
  function prettyTime(v) {
    if (!v) return '';
    var p = v.split(':'); var h = parseInt(p[0], 10); var m = p[1];
    var ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12;
    return h + ':' + m + ' ' + ap;
  }

  /* ---------- Submit ---------- */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    Object.keys(RULES).forEach(function (id) {
      var el = form.querySelector('#' + id);
      if (el && !validate(el)) ok = false;
    });
    if (!ok) {
      var bad = form.querySelector('.field.invalid input, .field.invalid select, .field.invalid textarea');
      if (bad) { bad.focus(); bad.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      return;
    }

    var g = function (id) { var el = form.querySelector('#' + id); return el ? el.value.trim() : ''; };

    var msg =
      '✦ NEW APPOINTMENT REQUEST ✦\n' +
      'Soul Spry By Shiimpy — Luxury Skin Clinic, Noida\n' +
      '——————————————\n' +
      'Name: ' + g('name') + '\n' +
      'Phone: ' + g('phone') + '\n' +
      (g('email') ? 'Email: ' + g('email') + '\n' : '') +
      'Treatment: ' + g('treatment') + '\n' +
      'Preferred Date: ' + prettyDate(g('pdate')) + '\n' +
      'Preferred Time: ' + prettyTime(g('ptime')) + '\n' +
      (g('message') ? 'Message: ' + g('message') + '\n' : '') +
      '——————————————\n' +
      'Sent from soulsprybyshiimpy.com';

    var url = (SS.wa ? SS.wa(msg) : 'https://wa.me/919811000000?text=' + encodeURIComponent(msg));

    if (submitBtn) { submitBtn.disabled = true; submitBtn.querySelector('span').textContent = 'Confirming…'; }

    // Success sequence, then hand off to WhatsApp
    setTimeout(function () {
      if (veil) {
        var nameOut = veil.querySelector('[data-out="name"]');
        var sumOut = veil.querySelector('[data-out="summary"]');
        if (nameOut) nameOut.textContent = g('name').split(' ')[0];
        if (sumOut) sumOut.textContent = g('treatment') + ' · ' + prettyDate(g('pdate')) + ' · ' + prettyTime(g('ptime'));
        if (waLink) waLink.href = url;
        veil.classList.add('on');
        requestAnimationFrame(function () { veil.classList.add('show'); });
      }
      var w = window.open(url, '_blank');
      if (!w) { window.location.href = url; }
      if (submitBtn) { submitBtn.disabled = false; submitBtn.querySelector('span').textContent = 'Confirm Appointment'; }
      form.reset();
    }, 620);
  });

  /* ---------- Close success ---------- */
  var closeBtn = document.getElementById('success-close');
  if (closeBtn && veil) {
    closeBtn.addEventListener('click', function () {
      veil.classList.remove('show');
      setTimeout(function () { veil.classList.remove('on'); }, 500);
    });
  }

  /* ---------- Quick-slot chips ---------- */
  document.querySelectorAll('[data-slot]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      var el = form.querySelector('#ptime');
      if (el) { el.value = chip.getAttribute('data-slot'); validate(el); }
      document.querySelectorAll('[data-slot]').forEach(function (c) { c.classList.remove('on'); });
      chip.classList.add('on');
    });
  });
})();
