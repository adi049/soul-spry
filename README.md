# Soul Spry By Shiimpy — Luxury Skin Clinic Website

Pure **HTML5 + CSS3 + Vanilla JavaScript**. No React, no build tools, no npm.
Open `index.html` directly, or upload the folder to **GitHub Pages / Hostinger** as-is.

---

## 📁 Folder structure

```
SoulSpry/
├── index.html              Home (cinematic preloader + video hero + previews)
├── robots.txt
├── sitemap.xml
├── pages/
│   ├── about.html          Founder · Doctor · Philosophy · Why Choose Us
│   ├── services.html       All 52 treatments (search + filters)
│   ├── gallery.html        Masonry gallery: 10 photos + 10 films + lightbox
│   ├── appointment.html    Luxury glass booking form → WhatsApp
│   └── contact.html        Video hero · info cards · Google Map
├── css/
│   ├── style.css           Design system, layout, all components
│   ├── animations.css      Keyframes, reveals, text-splitting, tilt
│   └── responsive.css      Desktop → laptop → tablet → phone
├── js/
│   ├── main.js             Config, nav + footer injection, cursor, transitions
│   ├── loader.js           Preloader timeline + full-site asset preloading
│   ├── animations.js       Lenis · GSAP/ScrollTrigger · AOS · IO reveals
│   ├── services.js         52-treatment catalogue + renderer + filters
│   ├── gallery.js          Masonry builder + premium lightbox
│   └── appointment.js      Validation + success animation + WhatsApp hand-off
├── images/
│   ├── logo.png
│   ├── doctor/  founder.jpg  founder-2.jpg  founder-3.jpg  founder-4.jpg  doctor.jpg
│   ├── clinic/  about-1.jpg  about-hero.jpg  services-hero.jpg  gallery-hero.jpg
│   │            book-hero.jpg  book-aside.jpg  vision.jpg  cta.jpg
│   ├── services/ 01.jpg … 52.jpg
│   ├── gallery/ photo-01.jpg … photo-10.jpg
│   ├── whychooseus/ 1.jpg … 10.jpg
│   └── icons/
└── videos/
    ├── hero.mp4
    ├── contact.mp4
    └── gallery/ film-01.mp4 … film-10.mp4
```

## 🖼 Adding your own media

Every image and video already points at the **local path first**.
Drop a file with the matching name into the folder and it instantly replaces the
bundled premium placeholder — no code changes needed.

* Founder photos → `images/doctor/founder.jpg`, `founder-2/3/4.jpg`
* Dr. Paridhi Saxena → `images/doctor/doctor.jpg`
* Logo → `images/logo.png`
* Hero film → `videos/hero.mp4` · Contact film → `videos/contact.mp4`

## ⚙️ Changing clinic details

All contact data lives in **one place** — the top of `js/main.js`:

```js
SS.contact = {
  phoneDisplay, phoneDial, whatsapp, email,
  instagram, addressLine1, addressLine2, hours
}
```

Update it once and the navbar, footer, floating buttons, contact page,
WhatsApp links and booking hand-off all follow.

## 🎬 What's included

* Preloader — “Soul” from the left, “Spry” from the right, collide → “By Shiimpy” → scale + zoom-back, with real asset preloading and a progress bar.
* Glass-morphism navbar that transforms on scroll, hides on scroll-down, full-screen mobile drawer.
* Lenis smooth scroll + GSAP ScrollTrigger parallax + AOS + a framework-free IntersectionObserver reveal system (mask, blur, zoom, slide, stagger, word & character text reveals).
* Custom cursor with glow ring, magnetic buttons, 3D tilt cards, mouse-reactive ambient orbs, animated counters, page-transition curtain.
* Floating WhatsApp / Call / Instagram / Back-to-top buttons and a dismissible “Need Help?” box.
* Lazy loading, viewport-gated video playback, `prefers-reduced-motion` support, semantic HTML, Open Graph, Twitter cards, JSON-LD schema, robots.txt and sitemap.xml.

## 🌐 External dependencies (CDN only)

Google Fonts · AOS · GSAP + ScrollTrigger · Lenis.
If any CDN fails, the site still works — every enhancement degrades gracefully.
