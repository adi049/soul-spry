/* =============================================================
   SOUL SPRY BY SHIIMPY — services.js
   The complete 52-treatment catalogue + card renderer + filters.
   "More Information" opens a trusted informational page (Wikipedia)
   in a new tab for that specific treatment.
   ============================================================= */
(function () {
  'use strict';

  var W = 'https://en.wikipedia.org/wiki/';
  var px = (window.SS && window.SS.px) || function (id, w, h) {
    return 'https://images.pexels.com/photos/' + id + '/pexels-photo-' + id + '.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=' + w + '&h=' + h;
  };
  var POOL = [3985361, 3985344, 12115045, 3985358, 3985323, 4586726, 32260065, 4586728,
              12115047, 5619462, 3985332, 10521230, 16131214, 7581573, 30797174, 3762405, 3762758];

  /* name, category, short description, wikipedia slug */
  var RAW = [
    ['HydraFacial Glow', 'Skin', 'Vortex cleansing, gentle exfoliation and antioxidant infusion for instant red-carpet radiance.', 'Facial'],
    ['Signature Medi-Facial', 'Skin', 'A dermatologist-designed facial customised to your skin type, season and sensitivity.', 'Skin_care'],
    ['Chemical Peel', 'Skin', 'Medical-grade acid resurfacing that lifts dullness, tan, blemishes and uneven texture.', 'Chemical_peel'],
    ['Microdermabrasion', 'Skin', 'Crystal-tip exfoliation that polishes the surface and refines fine lines and scars.', 'Microdermabrasion'],
    ['Acne Treatment', 'Skin', 'Clinical protocols combining peels, extractions and medication to calm active breakouts.', 'Acne'],
    ['Acne Scar Revision', 'Skin', 'Layered microneedling, RF and laser work to smooth pitted and rolling acne scars.', 'Scar'],
    ['Pigmentation Correction', 'Skin', 'Targeted brightening for sun spots, patchiness and post-inflammatory marks.', 'Hyperpigmentation'],
    ['Melasma Management', 'Skin', 'A gentle, long-term programme that fades stubborn hormonal pigmentation safely.', 'Melasma'],
    ['Skin Brightening', 'Skin', 'Antioxidant and glutathione-led therapy for an even, luminous complexion.', 'Skin_whitening'],
    ['Open Pore Refinement', 'Skin', 'Tightening treatments that visibly minimise enlarged pores and oiliness.', 'Human_skin'],
    ['Dark Circle Therapy', 'Skin', 'Under-eye brightening with peels, boosters and medical-grade home care.', 'Periorbital_dark_circles'],
    ['Under-Eye Bag Management', 'Skin', 'Non-surgical de-puffing and firming for a rested, lifted eye contour.', 'Periorbital_puffiness'],
    ['Skin Tag Removal', 'Skin', 'Quick, scar-conscious radio-frequency removal of benign skin tags.', 'Skin_tag'],
    ['Wart Removal', 'Skin', 'Precise cautery or cryotherapy for warts on the face and body.', 'Wart'],
    ['Mole Removal', 'Skin', 'Aesthetic mole reduction performed under dermatological supervision.', 'Melanocytic_nevus'],
    ['Vitiligo Care', 'Skin', 'Phototherapy and medical management to stabilise and repigment patches.', 'Vitiligo'],
    ['Psoriasis Management', 'Skin', 'Long-term relief plans blending topical, systemic and lifestyle care.', 'Psoriasis'],
    ['Eczema & Dermatitis Care', 'Skin', 'Barrier repair therapy for itchy, reactive and inflamed skin.', 'Dermatitis'],
    ['Fungal Infection Treatment', 'Skin', 'Evidence-based antifungal protocols for lasting, recurrence-free results.', 'Dermatophytosis'],
    ['Rosacea Management', 'Skin', 'Calming redness, flushing and visible capillaries with gentle clinical care.', 'Rosacea'],

    ['Botulinum Toxin (Botox)', 'Anti-Ageing', 'Micro-dosed injections that soften expression lines while keeping you natural.', 'Botulinum_toxin'],
    ['Dermal Fillers', 'Anti-Ageing', 'Hyaluronic acid artistry to restore volume, balance and youthful contour.', 'Injectable_filler'],
    ['Lip Fillers', 'Anti-Ageing', 'Definition, hydration and subtle fullness designed around your facial harmony.', 'Lip_augmentation'],
    ['Under-Eye Fillers', 'Anti-Ageing', 'Tear-trough correction that erases hollowness and shadowing.', 'Hyaluronic_acid'],
    ['Bio Fillers (PRF)', 'Anti-Ageing', 'Your own platelet-rich fibrin used as a 100% natural volumising filler.', 'Platelet-rich_fibrin'],
    ['Skin Boosters', 'Anti-Ageing', 'Deep dermal hydration that rebuilds collagen and creates inner glow.', 'Collagen'],
    ['Thread Lift', 'Anti-Ageing', 'Absorbable PDO threads that reposition and lift without surgery.', 'Thread_lift'],
    ['HIFU Face Lift', 'Anti-Ageing', 'Focused ultrasound energy that tightens the deep SMAS layer.', 'High-intensity_focused_ultrasound'],
    ['MNRF Skin Tightening', 'Anti-Ageing', 'Microneedling radio-frequency for firmer, scar-free, resilient skin.', 'Radio_frequency'],
    ['Microneedling / Dermapen', 'Anti-Ageing', 'Controlled collagen induction that refines texture, pores and scars.', 'Collagen_induction_therapy'],
    ['Mesotherapy', 'Anti-Ageing', 'Nutrient cocktails delivered into the dermis for glow and firmness.', 'Mesotherapy'],
    ['Vampire Facial', 'Anti-Ageing', 'PRP combined with microneedling for regenerative, luminous skin.', 'Vampire_facial'],
    ['Anti-Wrinkle Programme', 'Anti-Ageing', 'A curated multi-modality plan for lines, laxity and sun damage.', 'Wrinkle'],
    ['Non-Surgical Face Lift', 'Anti-Ageing', 'Energy devices plus injectables for a lifted look with zero downtime.', 'Rhytidectomy'],

    ['Laser Hair Removal', 'Laser', 'Comfortable, permanent hair reduction on every skin tone with cooled lasers.', 'Laser_hair_removal'],
    ['Diode Laser Therapy', 'Laser', 'Gold-standard 808nm diode technology for fast, full-body sessions.', 'Laser_diode'],
    ['Q-Switch Nd:YAG Laser', 'Laser', 'Pigment-selective toning for tan, melasma and dull complexions.', 'Nd:YAG_laser'],
    ['Fractional CO2 Laser', 'Laser', 'Deep resurfacing for scars, wrinkles, stretch marks and texture.', 'Laser_resurfacing'],
    ['Carbon Laser Peel', 'Laser', 'The famous "Hollywood peel" for instant clarity, glow and pore refinement.', 'Q-switching'],
    ['Tattoo Removal', 'Laser', 'Progressive laser fading of unwanted ink with minimal skin trauma.', 'Tattoo_removal'],

    ['Hair Loss Treatment', 'Hair', 'Root-cause diagnostics with medical, nutritional and in-clinic therapy.', 'Hair_loss'],
    ['PRP Hair Restoration', 'Hair', 'Platelet-rich plasma to awaken follicles and thicken thinning hair.', 'Platelet-rich_plasma'],
    ['GFC Hair Therapy', 'Hair', 'Concentrated growth factors for advanced follicular regeneration.', 'Growth_factor'],
    ['Hair Transplantation', 'Hair', 'Natural hairline design with FUE / FUT by certified surgeons.', 'Hair_transplantation'],
    ['Dandruff & Scalp Care', 'Hair', 'Medicated scalp detox that restores a healthy, balanced microbiome.', 'Dandruff'],
    ['Trichology Consultation', 'Hair', 'Detailed scalp analysis, blood work review and a personalised roadmap.', 'Trichology'],

    ['Body Contouring', 'Wellness', 'Non-invasive sculpting that refines the waist, arms, thighs and abdomen.', 'Body_contouring'],
    ['Cryolipolysis Fat Reduction', 'Wellness', 'Controlled cooling that permanently reduces stubborn fat pockets.', 'Cryolipolysis'],
    ['Weight Management', 'Wellness', 'Dietitian-led, sustainable transformation without crash dieting.', 'Weight_management'],
    ['Clinical Nutrition & Diet Plans', 'Wellness', 'Personalised nutrition therapy for skin, hormones, gut and energy.', 'Clinical_nutrition'],

    ['Microblading', 'Artistry', 'Hair-stroke brow artistry that frames the face with natural precision.', 'Microblading'],
    ['Permanent Makeup & Lip Blush', 'Artistry', 'Soft, semi-permanent pigment for effortlessly defined lips and eyes.', 'Permanent_makeup']
  ];

  var SERVICES = RAW.map(function (s, i) {
    return {
      id: i + 1,
      name: s[0],
      cat: s[1],
      desc: s[2],
      url: W + s[3],
      img: px(POOL[i % POOL.length], 900, 620),
      local: 'images/services/' + String(i + 1).padStart(2, '0') + '.jpg'
    };
  });
  window.SS = window.SS || {};
  window.SS.SERVICES = SERVICES;

  var base = (window.SS && window.SS.base) || '';
  var ARROW = (window.SS && window.SS.icon && window.SS.icon.arrow) ||
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function cardHTML(s, showIndex) {
    return '' +
      '<article class="card svc-card tilt" data-tilt="7" data-cat="' + s.cat + '" data-reveal="up">' +
        '<div class="card-media">' +
          '<img loading="lazy" decoding="async" src="' + base + s.local + '" data-fb="' + s.img + '" alt="' + s.name + ' at Soul Spry By Shiimpy, Noida" ' +
          'onerror="this.onerror=null;this.src=this.dataset.fb">' +
          '<span class="tag">' + s.cat + '</span>' +
          (showIndex ? '<span class="svc-index">' + String(s.id).padStart(2, '0') + '</span>' : '') +
        '</div>' +
        '<div class="card-body tilt-inner">' +
          '<h3>' + s.name + '</h3>' +
          '<p>' + s.desc + '</p>' +
          '<a class="link-u" href="' + s.url + '" target="_blank" rel="noopener noreferrer" aria-label="More information about ' + s.name + '">More Information ' + ARROW + '</a>' +
        '</div>' +
      '</article>';
  }

  /* ---------- Full catalogue page ---------- */
  var grid = document.getElementById('svc-grid');
  if (grid) {
    grid.innerHTML = SERVICES.map(function (s) { return cardHTML(s, true); }).join('');

    var cats = ['All'].concat(SERVICES.map(function (s) { return s.cat; })
      .filter(function (v, i, a) { return a.indexOf(v) === i; }));
    var bar = document.getElementById('svc-filter');
    if (bar) {
      bar.innerHTML = cats.map(function (c, i) {
        return '<button type="button" class="' + (i === 0 ? 'on' : '') + '" data-f="' + c + '">' + c + '</button>';
      }).join('');
      bar.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        bar.querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        var f = b.getAttribute('data-f');
        grid.querySelectorAll('.svc-card').forEach(function (c) {
          var show = (f === 'All' || c.getAttribute('data-cat') === f);
          c.style.display = show ? '' : 'none';
        });
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      });
    }

    var search = document.getElementById('svc-search');
    if (search) {
      search.addEventListener('input', function () {
        var q = search.value.trim().toLowerCase();
        grid.querySelectorAll('.svc-card').forEach(function (c) {
          var t = c.textContent.toLowerCase();
          c.style.display = (!q || t.indexOf(q) > -1) ? '' : 'none';
        });
      });
    }

    var countEl = document.getElementById('svc-count');
    if (countEl) countEl.textContent = SERVICES.length;
    if (window.ssObserve) window.ssObserve();
  }

  /* ---------- Home preview (first 6) ---------- */
  var prev = document.getElementById('svc-preview');
  if (prev) {
    var picks = [0, 20, 34, 40, 46, 50];
    prev.innerHTML = picks.map(function (i) { return cardHTML(SERVICES[i], false); }).join('');
    if (window.ssObserve) window.ssObserve();
  }

  /* ---------- Treatment dropdown (appointment page) ---------- */
  var sel = document.getElementById('treatment');
  if (sel) {
    var groups = {};
    SERVICES.forEach(function (s) { (groups[s.cat] = groups[s.cat] || []).push(s.name); });
    var html = '<option value="">Select a treatment</option><option value="Not sure — please advise">Not sure — please advise</option>';
    Object.keys(groups).forEach(function (g) {
      html += '<optgroup label="' + g + '">' +
        groups[g].map(function (n) { return '<option>' + n + '</option>'; }).join('') + '</optgroup>';
    });
    sel.innerHTML = html;
  }
})();
