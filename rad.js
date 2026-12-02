/* RAD Layer page: shared runtime.
   Images live in Webflow assets (folder: "rad-layer – used by code, do not delete").
   RL.assets maps each image name used by this script to its Webflow link. */
(function () {
  var RL = window.RL = window.RL || {};
  RL.assets = {
    'hero/background.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e06cba3cc35b55fe96385_hero-background.webp',
    'hero/banner.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e0481631893b721d95aaf_hero-banner.webp',
    'hero/layers.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e06cbcb438c04ac173ba5_hero-layers.webp',
    'hero/scrap.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e06cb6d22fb9512c980e5_hero-scrap.webp',
    'hero/uiparts.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e06cb414cf71a6cdadd5c_hero-uiparts.webp',
    'how/banner.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e06cc6d22fb9512c98116_how-banner.webp',
    'how/edit.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e06cc903890f9c2e30253_how-edit.webp',
    'how/espiritu.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e06cccb438c04ac173c3c_how-espiritu.webp',
    'how/export.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e06cca00fd60e5dee2685_how-export.webp',
    'how/extract.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e06cc1e6152de97ad7f42_how-extract.webp',
    'how/upload.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e06cc6d22fb9512c9817c_how-upload.webp',
    'ramen/barcode.png': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e06f26d22fb9512c9917a_ramen-barcode.png',
    'ramen/bg.jpg': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e06f21ae70acec4f933be_ramen-bg.jpg',
    'ramen/bowl.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e06f228fe60470f1519f7_ramen-bowl.webp',
    'ramen/chop1.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e06f2567668e3b161da0c_ramen-chop1.webp',
    'ramen/chop2.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e06f21ae70acec4f933e6_ramen-chop2.webp',
    'ramen/design-initial.jpg': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e06f228fe60470f151a07_ramen-design-initial.jpg',
    'ramen/egg.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e06f28680e95f8606bdd9_ramen-egg.webp',
    'ramen/eggcut.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e06f2ced11a5f21fa9c87_ramen-eggcut.webp',
    'ramen/mushcut.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e06f31ae70acec4f93421_ramen-mushcut.webp',
    'ramen/mushroom-ai.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e06f31fb206be877e7f50_ramen-mushroom-ai.webp',
    'ramen/mushroom.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e06f34ac63f890e514ca7_ramen-mushroom.webp',
    'ramen/naruto1.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e07178680e95f8606cee3_ramen-naruto1.webp',
    'ramen/naruto2.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e0717d554fc741b0b5bcb_ramen-naruto2.webp',
    'ramen/noodles.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e07170a1f71dfdcf3337e_ramen-noodles.webp',
    'ramen/onion1.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e0717b673813c98a49646_ramen-onion1.webp',
    'ramen/onion10.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e07177ce6d27864483e58_ramen-onion10.webp',
    'ramen/onion11.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e0718546f2ec3f3125e02_ramen-onion11.webp',
    'ramen/onion2.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e07181e6152de97ad968e_ramen-onion2.webp',
    'ramen/onion3.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e0718a92a57bfb1fa22f3_ramen-onion3.webp',
    'ramen/onion4.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e0718265420b79040eea2_ramen-onion4.webp',
    'ramen/onion5.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e071839db7cf499a28c70_ramen-onion5.webp',
    'ramen/onion6.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e0718111bd4d0ad00a0fd_ramen-onion6.webp',
    'ramen/onion7.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e07188680e95f8606cfbc_ramen-onion7.webp',
    'ramen/onion8.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e0719f7b6cbda880a575b_ramen-onion8.webp',
    'ramen/repair-eggcut.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e0719265420b79040ef6b_ramen-repair-eggcut.webp',
    'ramen/repair-mushcut.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e07198d1dd60b7a574721_ramen-repair-mushcut.webp',
    'ramen/repair-shrimpcut.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e073d1e6152de97ada3f8_ramen-repair-shrimpcut.webp',
    'ramen/seaweed.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e073d1e6152de97ada416_ramen-seaweed.webp',
    'ramen/shrimp.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e073d39db7cf499a2982d_ramen-shrimp.webp',
    'ramen/shrimpcut.webp': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e073ece1db37b7449806e_ramen-shrimpcut.webp',
    'ramen/word-crave.png': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e073e990fba60fddd78cc_ramen-word-crave.png',
    'ramen/word-spice.png': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e073e4270bd691f7f2cdc_ramen-word-spice.png',
    'ramen/word-sweet.png': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e073e6d22fb9512c9af47_ramen-word-sweet.png',
    'ramen/word-tangy.png': 'https://cdn.prod.website-files.com/6b0a039ca7726285c63226c2/6b0e073ed162ce463d2c4616_ramen-word-tangy.png'
  };
  RL.img = function (p) { var A = window.RL_ASSETS; return (A && A[p]) || RL.assets[p] || p; };
  RL.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('rl-js');
  // add .is-in when an element scrolls into view, remove it once it is fully out of view,
  // so every reveal replays in both scroll directions. --rl-dir is -1 when it enters from above.
  RL.reveal = function (els, opts) {
    els = [].slice.call(els);
    if (!els.length) return;
    if (!('IntersectionObserver' in window) || RL.reduce) { els.forEach(function (e) { e.classList.add('is-in'); }); return; }
    var inIO = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (!e.isIntersecting || e.target.classList.contains('is-in')) return;
        e.target.classList.add('is-in');
        if (e.target._rlOn) e.target._rlOn(true);
      });
    }, opts || { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    var outIO = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        var t = e.target;
        if (e.isIntersecting) return;
        // set the direction for the next entry while it is still off screen
        t.style.setProperty('--rl-dir', e.boundingClientRect.top < 0 ? -1 : 1);
        if (t.classList.contains('is-in')) { t.classList.remove('is-in'); if (t._rlOn) t._rlOn(false); }
      });
    }, { threshold: 0 });
    els.forEach(function (e) { inIO.observe(e); outIO.observe(e); });
  };
})();

;
(function () {
  // Paste the Webflow asset URL for each image here
  var RX_IMAGES = {
    banner: RL.img('hero/banner.webp'), background: RL.img('hero/background.webp'), scrap: RL.img('hero/scrap.webp'),
    layers: RL.img('hero/layers.webp'), uiparts: RL.img('hero/uiparts.webp')
  };
  // Smoothing: 0.12 = eased, 1 = follows the scrollbar exactly (use 1 with Lenis / smooth-scroll scripts)
  var RX_SMOOTH = 0.12;

  var root = document.getElementById('rx'); if (!root) return;
  var pin = document.getElementById('rx-pin'), scene = document.getElementById('rx-scene');
  var panel = document.getElementById('rx-panel'), tbar = document.getElementById('rx-tbar');
  var I = RX_IMAGES;

  // ---------- sprite atlases ----------
  var ATL = {
    layers: { W: 1600, H: 1374, r: {"bag":[0,0,462,628],"notes":[466,0,512,541],"stationary":[982,0,425,407],"bottle2":[1411,0,174,380],"bottle1":[0,632,182,375],"lo2":[186,632,163,232],"ll":[353,632,155,229],"back_bg":[512,632,531,202],"back_text":[1047,632,531,202],"time_bg":[0,1011,528,195],"time_text":[532,1011,528,195],"lh":[1064,1011,163,193],"ls":[1231,1011,145,185],"lo1":[1380,1011,169,172],"sale":[0,1210,328,164],"lc":[332,1210,136,135],"star1":[472,1210,127,122],"star2":[603,1210,127,122],"logo":[734,1210,230,101]} },
    uiparts: { W: 1100, H: 513, r: {"toolbar":[0,0,658,113],"p_logo":[662,0,400,76],"p_bag":[0,117,400,76],"p_bottle1":[404,117,400,76],"p_bottle2":[0,197,400,76],"p_time":[404,197,400,76],"p_back":[0,277,400,76],"p_note":[404,277,400,76],"p_star":[0,357,400,76],"p_stationary":[404,357,400,76],"p_letters":[0,437,400,76]} }
  };
  function sprite(atlas, name) {
    var A = ATL[atlas], r = A.r[name];
    return 'background-image:url(' + I[atlas] + ');background-size:' + (A.W / r[2] * 100) + '% ' + (A.H / r[3] * 100) + '%;background-position:' +
      (r[0] / (A.W - r[2]) * 100) + '% ' + (r[1] / (A.H - r[3]) * 100) + '%';
  }

  // ---------- layers ----------
  // box: position in the banner (% of width / height). z: lift (px at 820px scene width). spread: outward move (%).
  var LAYERS = [
    { id: 'scrap',      label: 'image_scrap',      box: [0, 32.435, 100, 67.565],         z: 0,   spread: [0, 3], src: 'scrap', cls: 'rx-below rx-tagmid', base: .6 },
    { id: 'notes',      label: 'image_notes',      box: [-7.72, 64.547, 36.598, 58.297], z: 70,  spread: [-7, 6] },
    { id: 'stationary', label: 'image_stationary', box: [-13.796, 36.961, 30.379, 43.858], z: 100, spread: [-11, -3] },
    { id: 'star1',      label: 'image_star_1',     box: [13.939, 26.94, 9.078, 13.147],  z: 140, spread: [-6, -10] },
    { id: 'star2',      label: 'image_star_2',     box: [70.979, 71.444, 9.078, 13.147], z: 140, spread: [5, 12] },
    { id: 'bag',        label: 'image_bag',        box: [76.412, -28.017, 33.024, 67.672], z: 110, spread: [11, -8] },
    { id: 'bottle2',    label: 'image_bottle_2',   box: [87.348, 65.841, 12.437, 40.948], z: 85,  spread: [12, 4] },
    { id: 'bottle1',    label: 'image_bottle_1',   box: [82.059, 77.263, 13.009, 40.409], z: 125, spread: [7, 12], cls: 'rx-below' },
    { id: 'time',       label: 'Editable Text',    box: [25.518, 12.608, 37.741, 21.013], z: 250, spread: [-12, -21], text: true },
    { id: 'logo',       label: 'vector_logo',      box: [53.681, 5.065, 16.44, 10.884],  z: 260, spread: [-2, -26] },
    { id: 'back',       label: 'Editable Text',    box: [34.239, 27.155, 37.956, 21.767], z: 220, spread: [3, -4], text: true, sel: true },
    { id: 'ls',         label: 'image_letter_s',   box: [21.944, 46.228, 10.365, 19.935], z: 175, spread: [-8, 4] },
    { id: 'lc',         label: 'image_letter_c',   box: [30.879, 53.556, 9.721, 14.547], z: 185, spread: [-5, 9], cls: 'rx-below' },
    { id: 'lh',         label: 'image_letter_h',   box: [39.028, 52.047, 11.651, 20.797], z: 195, spread: [-1, 6] },
    { id: 'lo1',        label: 'image_letter_o',   box: [49.249, 50.647, 12.08, 18.534], z: 185, spread: [2, 9], cls: 'rx-below' },
    { id: 'lo2',        label: 'image_letter_o',   box: [60.543, 47.414, 11.651, 25.0],  z: 175, spread: [6, 4] },
    { id: 'll',         label: 'image_letter_l',   box: [70.693, 44.289, 11.079, 24.677], z: 165, spread: [10, 1] },
    { id: 'sale',       label: 'image_sale',       box: [39.814, 69.828, 23.445, 17.672], z: 205, spread: [0, 16], cls: 'rx-below' }
  ];
  // per-character reveal edges for the two Helvetica text layers (% of the text image), plus caret positions
  var TYPE = {
    time: { deg: -3.38, n: 13, stops: [[6.7,8.88],[10.49,12.67],[16.07,18.25],[18.86,21.04],[27.99,30.17],[31.54,33.72],[39.91,42.09],[44.22,46.4],[55.12,57.31],[64.76,66.94],[66.79,68.97],[72.11,74.3],[82.51,84.7],[89.68,91.86]], caret: [[7.91,55.76],[11.69,55.16],[17.25,54.27],[20.03,53.83],[29.13,52.37],[32.67,51.81],[41.01,50.47],[45.3,49.79],[56.17,48.05],[65.78,46.51],[67.8,46.19],[73.1,45.34],[83.47,43.69],[90.61,42.55]], color: '#fff' },
    back: { deg: 2.28, n: 11, stops: [[8.7,7.19],[13.65,12.13],[23.99,22.47],[33.57,32.05],[35.08,33.56],[46.42,44.91],[55.5,53.98],[64.32,62.8],[73.9,72.38],[74.91,73.39],[81.21,79.69],[92.41,90.89]], caret: [[7.91,52.03],[12.85,52.54],[23.17,53.63],[32.74,54.63],[34.25,54.79],[45.57,55.98],[54.63,56.93],[63.44,57.85],[73.01,58.85],[74.01,58.96],[80.31,59.62],[91.49,60.79]], color: '#111' }
  };

  function addLayer(html, box, cls) {
    var el = document.createElement('div');
    el.className = 'rx-layer ' + (cls || '');
    el.style.cssText = 'left:' + box[0] + '%;top:' + box[1] + '%;width:' + box[2] + '%;height:' + box[3] + '%';
    el.innerHTML = html; scene.appendChild(el); return el;
  }
  var BOX = '<i></i><i></i><i></i><i></i>';
  var bg = addLayer('<img alt="" src="' + I.background + '"><div class="rx-bx"><span class="rx-tag">background</span></div>', [0, 0, 100, 100]);
  var flat = addLayer('<img alt="" src="' + I.banner + '">', [0, 0, 100, 100]);
  LAYERS.forEach(function (L, i) {
    var inner = L.text
      ? '<div class="rx-img" style="' + sprite('layers', L.id + '_bg') + '"></div><div class="rx-txt" style="' + sprite('layers', L.id + '_text') + '"></div><span class="rx-caret" style="--rx-caret:' + TYPE[L.id].color + '"></span>' +
        (L.id === 'time' ? '<div class="rx-live"><span></span><b></b></div>' : '')
      : '<div class="rx-img" style="' + (L.src ? 'background-image:url(' + I[L.src] + ');background-size:100% 100%' : sprite('layers', L.id)) + '"></div>';
    inner += '<div class="rx-bx">' + (L.sel ? BOX : '') + '<span class="rx-tag">' + L.label + '</span></div>';
    L.el = addLayer(inner, L.box, (L.cls || '') + (L.sel ? ' rx-sel' : '') + (L.id === 'time' ? ' rx-tl' : ''));
    L.img = L.el.querySelectorAll('.rx-img, .rx-txt'); L.bx = L.el.querySelector('.rx-bx');
    L.txt = L.el.querySelector('.rx-txt'); L.caret = L.el.querySelector('.rx-caret'); L.live = L.el.querySelector('.rx-live');
    L.order = i;
    var b = L.box; // parts sticking out of the banner are hidden until the layer lifts
    L.clip = [Math.max(0, -b[1]) / b[3] * 100, Math.max(0, b[0] + b[2] - 100) / b[2] * 100, Math.max(0, b[1] + b[3] - 100) / b[3] * 100, Math.max(0, -b[0]) / b[2] * 100];
  });
  var bgBx = bg.querySelector('.rx-bx');
  tbar.style.cssText = sprite('uiparts', 'toolbar');
  var NEW_TEXT = 'ready for'; // what "it's time for" is retyped as
  // scan band above the stack
  var band = document.createElement('div'); band.className = 'rx-band';
  band.innerHTML = '<div><div class="rx-copy"><img alt="" src="' + I.banner + '"></div></div>';
  scene.appendChild(band);
  var bandIn = band.firstChild, copy = band.querySelector('.rx-copy');

  // ---------- layers grid (flat, below the stack; each row appears as its layer lifts) ----------
  var PANEL = [['p_logo', 'logo', 76], ['p_bag', 'bag', 76], ['p_bottle1', 'bottle1', 76], ['p_bottle2', 'bottle2', 76], ['p_time', 'time', 76],
    ['p_back', 'back', 76], ['p_note', 'notes', 76], ['p_star', 'star1', 76], ['p_stationary', 'stationary', 76], ['p_letters', 'ls', 76]];
  var byId = {}; LAYERS.forEach(function (L) { byId[L.id] = L; });
  PANEL.forEach(function (P) {
    var d = document.createElement('div'); d.className = 'rx-pi';
    d.style.cssText = sprite('uiparts', P[0]) + ';aspect-ratio:400/' + P[2];
    if (P[1] === 'time') { d.innerHTML = '<span></span>'; d.firstChild.textContent = NEW_TEXT; P.txt = d.firstChild; }
    panel.appendChild(d); P.el = d;
  });

  // ---------- helpers ----------
  function clamp(v, a, b) { return Math.min(b === undefined ? 1 : b, Math.max(a || 0, v)); }
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function seg(p, s, l) { return ease(clamp((p - s) / l)); }
  function lin(p, s, l) { return clamp((p - s) / l); }
  function mix(a, b, k) { return a + (b - a) * k; }
  // ---------- layout ----------
  var G = {};
  function layout() {
    var W = pin.clientWidth, H = pin.clientHeight, narrow = W <= 760;
    // layers grid along the bottom, the stack centred in the space above it
    var pw = narrow ? W * .78 : Math.min(800, W * .64);
    var cols = narrow ? 2 : 5, rows = Math.ceil(PANEL.length / cols), gap = narrow ? 5 : 8;
    var ph = rows * ((pw - (cols - 1) * (narrow ? 6 : 10)) / cols * 76 / 400) + (rows - 1) * gap;
    var pb = H * (narrow ? .03 : .05);
    panel.style.width = pw + 'px'; panel.style.left = (W - pw) / 2 + 'px'; panel.style.top = (H - pb - ph) + 'px';
    var room = H - pb - ph - 20;
    var sw = narrow ? W * .74 : Math.min(700, W * .46, room * 1.2), sh = sw * 928 / 1399;
    var cx = W * .5, cy = room * (narrow ? .52 : .47) + 10;
    scene.style.width = sw + 'px'; scene.style.left = (cx - sw / 2) + 'px'; scene.style.top = (cy - sh / 2) + 'px';
    // flat banner to start: fills most of the screen, centred
    var fw = Math.min(W * (narrow ? .92 : .72), (H - 120) * 1399 / 928, 1200);
    // toolbar: bottom of the screen, just above the layers grid
    var tw = narrow ? W * .52 : Math.min(300, W * .3), th = tw * 113 / 658;
    tbar.style.width = tw + 'px'; tbar.style.left = (W - tw) / 2 + 'px'; tbar.style.top = (H - pb - ph - th - (narrow ? 8 : 12)) + 'px';
    G = { narrow: narrow, sw: sw, sh: sh, dx: 0, dy: H / 2 - cy, k: fw / sw };
  }

  // ---------- timeline (share of the section's scroll) ----------
  var T = { scan: [.04, .2], lift: [.27, .14], sep: [.33, .2], stagger: .009, time: [.64, .05, .7, .07], back: [.8, .04, .85, .06], hold: .92 };

  function typeState(p, t, n, keep) {
    // returns visible character count for delete-then-retype between t[0]..t[2]+t[3]
    if (p < t[0]) return n;
    if (p < t[0] + t[1]) return Math.round(mix(n, keep, lin(p, t[0], t[1])));
    if (p < t[2]) return keep;
    return Math.round(mix(keep, n, lin(p, t[2], t[3])));
  }

  function render(p) {
    var narrow = G.narrow, k = G.sw / 820;
    // 1. scan across the flat banner
    var sp = lin(p, T.scan[0], T.scan[1]);
    var w = scene.offsetWidth, h = scene.offsetHeight, B = .37, lead = sp * (1 + B), left = (lead - B) * w;
    bandIn.style.width = B * w + 'px'; bandIn.style.transform = 'translateX(' + left + 'px)';
    bandIn.style.opacity = sp > 0 && sp < 1 ? 1 : 0;
    copy.style.width = w + 'px'; copy.style.height = h + 'px'; copy.style.transform = 'translateX(' + (-left) + 'px)';
    var edge = lead - B * .55;

    // 2. the banner shrinks back and tilts into depth
    var lift = seg(p, T.lift[0], T.lift[1]), hold = clamp((p - T.hold) / (1 - T.hold));
    var ry = mix(0, narrow ? 18 : 30, lift) + hold * 6, rx = mix(0, narrow ? 8 : 10, lift) + hold * 2, rz = mix(0, -3, lift);
    scene.style.transform = 'translate(' + mix(G.dx, 0, lift).toFixed(1) + 'px,' + mix(G.dy, 0, lift).toFixed(1) + 'px) scale(' + mix(G.k, narrow ? .92 : .86, lift).toFixed(4) +
      ') rotateY(' + ry.toFixed(2) + 'deg) rotateX(' + rx.toFixed(2) + 'deg) rotateZ(' + rz.toFixed(2) + 'deg)';
    var swap = seg(p, T.lift[0] + .02, .06); // flat banner -> separate layers
    flat.firstChild.style.opacity = (1 - swap).toFixed(3);
    flat.style.transform = 'translateZ(.5px)';

    // background box
    bgBx.style.opacity = clamp((edge - .92) / .08);
    bg.style.setProperty('--tg', seg(p, T.sep[0], .05).toFixed(2));

    // 3. layers separate
    var sx = narrow ? .5 : 1, sy = narrow ? 1.6 : 1, zl = narrow ? .6 : 1;
    var reveal = seg(p, T.lift[0] + .02, .035);
    LAYERS.forEach(function (L) {
      var s = seg(p, T.sep[0] + L.order * T.stagger, T.sep[1]);
      // the scrap stays just above the background (base .6); every other layer starts above it at 1 and lifts from there
      var dx = (L.spread[0] * sx * s) / 100 * w, dy = (L.spread[1] * sy * s) / 100 * h, z = (L.base || 1) + L.z * k * zl * s;
      L.el.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,' + z.toFixed(1) + 'px)';
      // the parts that hang outside the banner are revealed in one quick wipe as the tilt starts, not half-way through the lift
      var op = swap.toFixed(3), c = L.clip, rel = 1 - reveal;
      var cp = 'inset(' + (c[0] * rel).toFixed(2) + '% ' + (c[1] * rel).toFixed(2) + '% ' + (c[2] * rel).toFixed(2) + '% ' + (c[3] * rel).toFixed(2) + '%)';
      for (var j = 0; j < L.img.length; j++) { L.img[j].style.opacity = op; L.img[j].style.clipPath = cp; }
      L.bx.style.clipPath = rel > .001 ? cp : 'none';
      L.bx.style.opacity = clamp((edge - L.box[0] / 100) / .08);
      L.el.style.setProperty('--tg', clamp((s - .4) / .4).toFixed(2));
      L.el.style.setProperty('--sq', L.sel ? seg(p, T.sep[0] + .08, .05).toFixed(2) : 0);
      L.img[0].style.filter = s > .02 ? 'drop-shadow(0 ' + (10 * s).toFixed(1) + 'px ' + (16 * s).toFixed(1) + 'px rgba(0,0,0,' + (.45 * s).toFixed(2) + '))' : 'none';
      L.s = s;
    });

    // 4. at the end, "it's time for" is deleted and retyped as NEW_TEXT; then "the back to" is edited
    var blink = (Date.now() / 500 | 0) % 2;
    (function () {
      var L = byId.time, Ty = T.time, D = TYPE.time;
      var del = lin(p, Ty[0], Ty[1]), typ = lin(p, Ty[2], Ty[3]);
      var n = p < Ty[0] ? D.n : Math.round(mix(D.n, 0, del));
      L.txt.style.clipPath = 'polygon(0 0,' + D.stops[n][0] + '% 0,' + D.stops[n][1] + '% 100%,0 100%)';
      L.txt.style.visibility = p < Ty[2] ? 'visible' : 'hidden';
      var c = D.caret[n], deleting = p > Ty[0] - .015 && p < Ty[2];
      L.caret.style.left = c[0] + '%'; L.caret.style.top = c[1] + '%'; L.caret.style.transform = 'rotate(' + D.deg + 'deg)';
      L.caret.style.opacity = deleting ? (p > Ty[0] && p < Ty[0] + Ty[1] || blink ? 1 : 0) : 0;
      var k2 = p < Ty[2] ? 0 : Math.round(mix(0, NEW_TEXT.length, typ));
      var span = L.live.firstChild; if (span._k !== k2) { span._k = k2; span.textContent = NEW_TEXT.slice(0, k2); }
      var typingNow = p >= Ty[2] && p < Ty[2] + Ty[3] + .03;
      L.live.style.setProperty('--ck', typingNow ? (typ < 1 || blink ? 1 : 0) : 0);
      PANEL.forEach(function (P) { if (P.txt) P.txt.style.opacity = k2 === NEW_TEXT.length ? 1 : 0; });
    })();
    (function () {
      var L = byId.back, Ty = T.back, D = TYPE.back;
      var n = typeState(p, Ty, D.n, 4), st = D.stops[n];
      L.txt.style.clipPath = 'polygon(0 0,' + st[0] + '% 0,' + st[1] + '% 100%,0 100%)';
      var on = p > Ty[0] - .015 && p < Ty[2] + Ty[3] + .015, c = D.caret[n];
      L.caret.style.left = c[0] + '%'; L.caret.style.top = c[1] + '%'; L.caret.style.transform = 'rotate(' + D.deg + 'deg)';
      var typing = p > Ty[0] && p < Ty[2] + Ty[3] && !(p > Ty[0] + Ty[1] && p < Ty[2]);
      L.caret.style.opacity = on ? (typing || blink ? 1 : 0) : 0;
    })();
    var ta = seg(p, T.sep[0] + .1, .06);
    tbar.style.opacity = ta.toFixed(2); tbar.style.transform = 'translateY(' + ((1 - ta) * 12).toFixed(1) + 'px)';

    // 5. layers panel cascades in as each layer lifts
    var pa = seg(p, T.sep[0] - .02, .06);
    panel.style.opacity = pa.toFixed(3);
    panel.style.transform = 'none';
    PANEL.forEach(function (P, i) {
      // rows come in one at a time, left to right
      var v = seg(p, T.sep[0] + .02 + i * .022, .03);
      P.el.style.opacity = v.toFixed(3);
      P.el.style.transform = 'translateX(' + ((1 - v) * -18).toFixed(1) + 'px)';
      if (P[1] === 'back') P.el.classList.toggle('rx-on', byId.back.s > .6);
    });
  }

  // ---------- scroll ----------
  var target = 0, cur = 0, raf = null;
  function progress() {
    var r = root.getBoundingClientRect();
    return clamp(-r.top / ((r.height - window.innerHeight) || 1));
  }
  function tick() {
    raf = null;
    cur += (target - cur) * RX_SMOOTH;
    if (Math.abs(target - cur) < .0003) cur = target;
    render(cur);
    // keep ticking while moving, or while a caret is blinking
    if (cur !== target || (cur > .62 && cur < .95)) raf = requestAnimationFrame(tick);
  }
  function onScroll() { target = progress(); if (!raf) raf = requestAnimationFrame(tick); }
  layout();
  window.addEventListener('resize', function () { layout(); onScroll(); });
  window.addEventListener('scroll', onScroll, { passive: true });
  target = cur = progress(); render(cur);
})();

;
(function () {
  // Paste the Webflow asset URL for each image here
  var RH_IMAGES = {
    upload: RL.img('how/upload.webp'), extract: RL.img('how/extract.webp'), edit: RL.img('how/edit.webp'),
    export: RL.img('how/export.webp'), banner: RL.img('how/banner.webp'), espiritu: RL.img('how/espiritu.webp'), zip: ''
  };

  var root = document.getElementById('rh');
  if (!root) return;
  var stage = document.getElementById('rh-stage');
  var steps = [].slice.call(root.querySelectorAll('.rh-step'));
  var I = RH_IMAGES;

  // ---------- helpers ----------
  function clamp(v, a, b) { return Math.min(b === undefined ? 1 : b, Math.max(a || 0, v)); }
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function seg(t, s, l) { return ease(clamp((t - s) / l)); }
  function lin(t, s, l) { return clamp((t - s) / l); }
  function mix(a, b, k) { return a + (b - a) * k; }
  function $(sc, s) { return sc.querySelector(s); }
  function pos(el, x, y) { el.style.left = x + '%'; el.style.top = y + '%'; }
  var CURSOR = '<svg class="rh-cursor" viewBox="0 0 24 24"><path d="M4 2l15 9-6.5 1.6L16 20l-3 1.4-3.6-7.4L4 18z" fill="#111" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg><span class="rh-ring"></span>';
  var BOX = '<i></i><i></i><i></i><i></i>';
  var SPIN = '<span class="rh-ic"><svg class="rh-spin" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6.25" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="29 10"/></svg><svg class="rh-ok" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7.25" fill="#0088CC"/><path d="M5 8.2l2 2 4-4.2" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
  var ZIP = '<svg viewBox="0 0 40 48"><path d="M4 2h22l10 10v32a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#0088CC"/><path d="M26 2v10h10" fill="#7CC4EA"/><path d="M14 8h4v3h-4zm4 3h4v3h-4zm-4 3h4v3h-4zm4 3h4v3h-4zm-4 3h4v3h-4z" fill="#fff"/><rect x="13" y="27" width="10" height="8" rx="1.5" fill="#fff"/><text x="20" y="43" fill="#fff" font-size="7" font-weight="700" text-anchor="middle" font-family="Arial,sans-serif">ZIP</text></svg>';
  function cursorAt(sc, x, y, click) {
    var c = $(sc, '.rh-cursor'), r = $(sc, '.rh-ring');
    pos(c, x, y); pos(r, x, y);
    r.style.opacity = click > 0 && click < 1 ? (1 - click).toFixed(2) : 0;
    r.style.transform = 'scale(' + (0.4 + click * 1.2).toFixed(2) + ')';
  }
  function setPill(pill, text, done) {
    if (pill._t === text) return;
    pill._t = text; pill.classList.toggle('rh-done', !!done);
    pill.querySelector('span:last-child').textContent = text;
  }

  // element boxes inside the banner (% of banner)
  var EL = [[2.78, 9.06, 18, 9.88, 'Logo'], [17.27, .24, 28.99, 82.82, 'Bottle + Glass'], [53.14, 35.29, 5.82, 5.41, 'An'],
    [58.57, 34.82, 28.79, 14.47, 'Elevated Experience'], [57.05, 50.35, 11.05, 2.82, 'En El'], [59.7, 52.59, 21.31, 8.71, 'Espíritu'],
    [80.74, 48.12, 17.14, 18.94, 'De Art Basel'], [62.08, 94.82, 37, 1.65, 'Fine Print']];
  // right edge of each letter in ESPÍRITU (% of the text image)
  var LETTERS = [0, 12.6, 26.6, 41, 48.8, 63.6, 69.7, 84.5, 100];

  // ---------- scenes ----------
  var SCENES = [
    { // 1: drop into upload, then scan + extract
      dur: 10.5,
      html: '<img class="rh-base" alt="" src="' + I.upload + '">' +
        '<div class="rh-abs rh-dz"><div class="rh-up">Uploading Zacapa_Art_Basel.jpg<div class="rh-bar"><b></b></div></div></div>' +
        '<div class="rh-drag"><img alt="" src="' + I.banner + '"><div class="rh-bx">' + BOX + '<span class="rh-tag">Zacapa_Art_Basel.jpg</span></div></div>' +
        '<div class="rh-ex"><img class="rh-base" alt="" src="' + I.extract + '">' +
          '<div class="rh-abs rh-bn"><img alt="" src="' + I.banner + '"><div class="rh-band"><div class="rh-copy"><img alt="" src="' + I.banner + '"></div></div>' +
          EL.map(function (e) { return '<div class="rh-bx" style="left:' + e[0] + '%;top:' + e[1] + '%;width:' + e[2] + '%;height:' + e[3] + '%">' + BOX + '</div>'; }).join('') +
          '</div><div class="rh-pill">' + SPIN + '<span>Classifying image content…</span></div></div>' + CURSOR,
      render: function (sc, t) {
        var drag = $(sc, '.rh-drag'), dz = $(sc, '.rh-dz'), up = $(sc, '.rh-up'), ex = $(sc, '.rh-ex');
        var m = seg(t, .3, 1.6), drop = seg(t, 2.05, .35);
        var cx = mix(108, 58.6, m), cy = mix(78, 27.4, m);
        drag.style.left = (cx - 12) + '%'; drag.style.top = (cy - 6.7) + '%';
        drag.style.transform = 'rotate(' + mix(-8, 0, m).toFixed(2) + 'deg) scale(' + mix(1, .5, drop).toFixed(3) + ')';
        drag.style.opacity = 1 - drop;
        dz.style.opacity = seg(t, 1.2, .4);
        up.style.opacity = seg(t, 2.2, .3);
        $(sc, '.rh-up b').style.width = (lin(t, 2.3, 1) * 100) + '%';
        var exIn = seg(t, 3.5, .5) * (1 - seg(t, 10, .4));
        ex.style.opacity = exIn;
        // cursor rides the dragged card, then leaves
        var cur = $(sc, '.rh-cursor');
        cur.style.opacity = (1 - seg(t, 2.6, .4)).toFixed(2);
        cursorAt(sc, cx + 9, cy + 4, lin(t, 2.05, .45));
        // scan across the banner
        var bn = $(sc, '.rh-bn'), band = $(sc, '.rh-band'), copy = $(sc, '.rh-copy');
        var w = bn.offsetWidth, h = bn.offsetHeight, B = .37;
        var raw = lin(t, 4.1, 2.2), lead = raw * (1 + B), left = (lead - B) * w;
        band.style.width = B * w + 'px'; band.style.transform = 'translateX(' + left + 'px)';
        band.style.opacity = raw > 0 && raw < 1 ? 1 : 0;
        copy.style.width = w + 'px'; copy.style.height = h + 'px'; copy.style.transform = 'translateX(' + (-left) + 'px)';
        var sp = lead - B * .55;
        [].forEach.call(bn.querySelectorAll('.rh-bx'), function (b, i) {
          b.style.opacity = clamp((sp - EL[i][0] / 100) / .08);
        });
        var pill = $(sc, '.rh-pill');
        if (t < 4.9) setPill(pill, 'Classifying image content…');
        else if (t < 5.7) setPill(pill, 'Extracting layers…');
        else if (t < 6.5) setPill(pill, 'Identifying fonts…');
        else setPill(pill, '12 layers extracted', true);
      }
    },
    { // 2: select text, delete and retype, check font match
      dur: 8.5,
      html: '<img class="rh-base" alt="" src="' + I.edit + '">' +
        '<div class="rh-abs rh-es"><img alt="" src="' + I.espiritu + '"><span class="rh-caret"></span></div>' +
        '<div class="rh-bx rh-sel">' + BOX + '</div><div class="rh-abs rh-row"></div>' + CURSOR,
      render: function (sc, t) {
        var img = $(sc, '.rh-es img'), caret = $(sc, '.rh-caret');
        // letters visible: 8 -> 3 (deleting) -> 8 (retyping)
        var n = 8;
        if (t > 1.8 && t <= 3.3) n = 8 - Math.min(5, Math.floor((t - 1.8) / .24));
        else if (t > 3.3 && t <= 4.9) n = 3 + Math.min(5, Math.floor((t - 3.3) / .26));
        var edge = LETTERS[n];
        img.style.clipPath = 'inset(0 ' + (100 - edge) + '% 0 0)';
        caret.style.left = 'calc(' + edge + '% + 1px)';
        var typing = t > 1.35 && t < 5.3;
        caret.style.opacity = typing ? ((t > 1.8 && t < 4.9) || Math.sin(t * 9) > 0 ? 1 : 0) : 0;
        var a = seg(t, .3, .9), b = seg(t, 5.3, .8);
        var x = mix(mix(52, 62.7, a), 92.1, b), y = mix(mix(96, 59.6, a), 55.4, b);
        cursorAt(sc, x, y, t > 6.1 ? lin(t, 6.15, .45) : lin(t, 1.25, .45));
        $(sc, '.rh-cursor').style.opacity = 1;
        var sel = $(sc, '.rh-sel'); sel.style.opacity = t > 1.25 ? 1 : .55;
        $(sc, '.rh-row').style.opacity = seg(t, 6.15, .25);
      }
    },
    { // 3: download the package, ZIP lands in Downloads
      dur: 8,
      html: '<img class="rh-base" alt="" src="' + I.export + '"><div class="rh-abs rh-btn"></div>' +
        '<div class="rh-zip">' + (I.zip ? '<img alt="" src="' + I.zip + '" style="inset:0;width:100%;height:100%">' : ZIP) + '</div>' +
        '<div class="rh-toast">' + ZIP + '<div class="rh-tn">Zacapa_Art_Basel_2026.zip</div><div class="rh-ts">Downloading 12 layers…</div><div class="rh-bar"><b></b></div></div>' + CURSOR,
      render: function (sc, t) {
        var a = seg(t, .3, .9);
        cursorAt(sc, mix(42, 68.5, a), mix(72, 19.9, a), lin(t, 1.25, .45));
        $(sc, '.rh-cursor').style.opacity = (1 - seg(t, 2.4, .4)).toFixed(2);
        $(sc, '.rh-btn').style.opacity = t > 1.25 && t < 1.55 ? 1 : 0;
        var zip = $(sc, '.rh-zip'), f = seg(t, 1.5, .9);
        pos(zip, mix(68.5, 84, f), mix(20, 86, f) - Math.sin(f * Math.PI) * 10);
        zip.style.opacity = t > 1.45 && f < .98 ? 1 : 0;
        zip.style.transform = 'scale(' + mix(1, .55, f).toFixed(3) + ')';
        var toast = $(sc, '.rh-toast'), ti = seg(t, 2.2, .4);
        toast.style.opacity = ti; toast.style.transform = 'translateY(' + ((1 - ti) * 20) + '%)';
        $(sc, '.rh-toast b').style.width = (lin(t, 2.5, 1.7) * 100) + '%';
        var ts = $(sc, '.rh-ts'), done = t > 4.25;
        var txt = done ? 'Saved to Downloads, 12 layers' : 'Downloading 12 layers…';
        if (ts.textContent !== txt) ts.textContent = txt;
      }
    }
  ];

  // build scenes
  SCENES.forEach(function (S) {
    var el = document.createElement('div');
    el.className = 'rh-sc'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = S.html; S.el = el; S.start = 0; S.playing = false;
  });

  SCENES.forEach(function (S) { stage.appendChild(S.el); S.render(S.el, 0); });

  // ---------- playback ----------
  // Each step's animation has its own playhead, and its blue bar shows how far it has got.
  // When a step's animation ends, the next step plays automatically after a short pause.
  // Scrolling also moves through the steps: scrolling ahead fast-forwards the current animation
  // so it finishes as the next step arrives, and scrolling back up replays the earlier step.
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var STILL = [7.5, 6.8, 6]; // frame shown when motion is reduced
  var CATCH_UP = 8;          // how quickly a scroll-ahead is caught up (higher = snappier)
  var AUTO_NEXT = 1.2;       // seconds to hold a finished step before the next one plays (set to -1 to turn off)
  var active = -1, raf = null, last = 0, local = 0, armed = false, entry = 0;
  var scrollStep = -1, clickTarget = -1;
  SCENES.forEach(function (S) { S.t = 0; S.hold = 0; });

  function loop(now) {
    raf = null;
    var S = SCENES[active];
    if (!S || !armed) return;
    var dt = Math.min(.1, (now - (last || now)) / 1000); last = now;
    // scroll catch-up only applies while the scroll position is inside the playing step
    var target = scrollStep === active ? clamp((local - entry) / ((1 - entry) || 1)) * S.dur : 0;
    S.t = Math.min(S.dur, S.t + dt);
    if (S.t < target) S.t = Math.min(S.dur, S.t + Math.max(dt, (target - S.t) * Math.min(1, dt * CATCH_UP)));
    S.render(S.el, S.t);
    paintBars();
    // autoplay the next step once this one has finished
    if (S.t >= S.dur) {
      S.hold += dt;
      if (AUTO_NEXT >= 0 && S.hold >= AUTO_NEXT && active < SCENES.length - 1) setActive(active + 1);
    }
    raf = requestAnimationFrame(loop);
  }
  function kick() { if (!raf && !reduce) { last = 0; raf = requestAnimationFrame(loop); } }

  // stacked carousel: active card in front, the others queue up behind it to the right (wrapping round)
  function layoutCards() {
    var n = SCENES.length;
    SCENES.forEach(function (S, i) {
      var k = (i - active + n) % n, st = S.el.style;
      st.transform = 'translateX(' + (k * 19) + '%) scale(' + (1 - k * .09).toFixed(2) + ')';
      st.filter = k ? 'brightness(' + (1 - k * .12).toFixed(2) + ') saturate(' + (1 - k * .25).toFixed(2) + ')' : 'none';
      st.zIndex = n - k;
      S.el.setAttribute('aria-hidden', k === 0 ? 'false' : 'true');
    });
  }

  // every time a step becomes active (autoplay, scrolling or clicking) it plays from the start
  function setActive(i, force) {
    if (i === active && !force) return;
    active = i;
    steps.forEach(function (s, k) { s.classList.toggle('is-on', k === i); });
    layoutCards();
    var S = SCENES[i];
    S.t = 0; S.hold = 0; entry = local; last = 0;
    if (reduce) { S.render(S.el, STILL[i]); paintBars(); }
    else { S.render(S.el, 0); paintBars(); kick(); }
  }

  // ---------- progress bars ----------
  var fills = steps.map(function (s) { return s.querySelector('.rh-fill'); });
  function paintBars() {
    fills.forEach(function (f, k) {
      var v = k < active ? 1 : k > active ? 0 : (reduce ? 1 : SCENES[k].t / SCENES[k].dur);
      f.style.transform = 'scaleY(' + v.toFixed(3) + ')';
    });
  }

  // ---------- scrolling ----------
  function progress() {
    var r = root.getBoundingClientRect();
    return clamp(-r.top / ((r.height - window.innerHeight) || 1));
  }
  function onScroll() {
    // only play once the section has (nearly) reached the top of the screen and is pinned,
    // so step 1 can't play out while it is still off-screen
    var r = root.getBoundingClientRect(), vh = window.innerHeight;
    var wasArmed = armed;
    armed = r.top <= vh * .15 && r.bottom > vh * .5;
    if (r.top > vh * .2 && active >= 0) {
      // scrolled back above the section: reset so it starts again from step 1 next time
      scrollStep = -1; clickTarget = -1;
      if (active !== 0) setActive(0); else { SCENES[0].t = 0; SCENES[0].hold = 0; SCENES[0].render(SCENES[0].el, 0); paintBars(); }
      return;
    }
    if (armed && !wasArmed) last = 0;

    var p = progress() * SCENES.length;
    var i = Math.min(SCENES.length - 1, Math.floor(p));
    local = clamp(p - i);
    if (active < 0) setActive(i);

    if (clickTarget >= 0) {
      // a heading was clicked: ignore the steps scrolled past on the way
      if (i === clickTarget) { clickTarget = -1; scrollStep = i; entry = local; }
    } else if (i !== scrollStep) {
      var down = i > scrollStep;
      scrollStep = i;
      if (!down) setActive(i);                 // scrolling up: replay the step scrolled back to
      else if (i > active) setActive(i);       // scrolling down past what has played: jump ahead
      else if (i === active) entry = local;    // caught up with an autoplayed step: catch-up starts here
    } else if (local < entry) entry = local;    // scrolled back up within the step
    kick();
  }

  // ---------- clicking a heading plays that step and scrolls to it ----------
  steps.forEach(function (s, i) {
    s.querySelector('.rh-hb').addEventListener('click', function () {
      setActive(i, true);
      clickTarget = i;
      var top = root.getBoundingClientRect().top + window.pageYOffset;
      var span = root.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + span * (i + .08) / SCENES.length, behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
})();

;
(function(){
const ROOT=document.querySelector('.rr');if(!ROOT)return;

const DATA = {"layers":[{"id":"seaweed","label":"Seaweed","kind":"img","src":"ramen/seaweed.webp","w":281.66,"h":268.7,"ix":591.64,"iy":498.82,"x":591.64,"y":498.82},{"id":"bowl","label":"Bowl","kind":"img","src":"ramen/bowl.webp","w":665.71,"h":442.8,"ix":220.12,"iy":632.31,"x":220.55,"y":632.31},{"id":"mushcut","label":"Mushroom (cut)","kind":"img","src":"ramen/mushcut.webp","w":85.97,"h":65.66,"ix":685.82,"iy":746.36,"x":685.82,"y":746.36},{"id":"chop2","label":"Chopstick","kind":"img","src":"ramen/chop2.webp","w":294.62,"h":554.69,"ix":561.4,"iy":337.26,"x":531.59,"y":203.34},{"id":"noodles","label":"Noodles","kind":"img","src":"ramen/noodles.webp","w":465.7,"h":574.56,"ix":309.11,"iy":381.32,"x":308.68,"y":381.32},{"id":"chop1","label":"Chopstick","kind":"img","src":"ramen/chop1.webp","w":232.42,"h":581.47,"ix":553.19,"iy":270.73,"x":523.38,"y":136.81},{"id":"eggcut","label":"Egg (cut)","kind":"img","src":"ramen/eggcut.webp","w":146.02,"h":156.82,"ix":236.1,"iy":726.92,"x":236.1,"y":726.92},{"id":"shrimpcut","label":"Shrimp (cut)","kind":"img","src":"ramen/shrimpcut.webp","w":169.34,"h":77.76,"ix":280.17,"iy":878.12,"x":280.17,"y":878.12},{"id":"naruto1","label":"Narutomaki","kind":"img","src":"ramen/naruto1.webp","w":95.9,"h":83.38,"ix":338.92,"iy":769.26,"x":271.53,"y":575.29},{"id":"naruto2","label":"Narutomaki","kind":"img","src":"ramen/naruto2.webp","w":95.9,"h":83.38,"ix":605.9,"iy":790.42,"x":535.05,"y":291.03},{"id":"shrimp","label":"Shrimp","kind":"img","src":"ramen/shrimp.webp","w":163.3,"h":144.29,"ix":404.15,"iy":689.34,"x":367.86,"y":408.97},{"id":"mushroom","label":"Mushroom","kind":"img","src":"ramen/mushroom.webp","w":119.23,"h":135.22,"ix":237.83,"iy":502.71,"x":240.86,"y":403.78},{"id":"egg","label":"Egg","kind":"img","src":"ramen/egg.webp","w":146.02,"h":157.25,"ix":655.58,"iy":594.73,"x":732.47,"y":403.35},{"id":"onion1","label":"Spring onion","kind":"img","src":"ramen/onion1.webp","w":22.46,"h":28.94,"ix":549.74,"iy":530.79,"x":503.51,"y":339.85},{"id":"onion2","label":"Spring onion","kind":"img","src":"ramen/onion2.webp","w":22.46,"h":28.94,"ix":557.94,"iy":598.18,"x":545.42,"y":516.97},{"id":"onion3","label":"Spring onion","kind":"img","src":"ramen/onion3.webp","w":31.1,"h":23.76,"ix":277.14,"iy":672.92,"x":279.3,"y":499.69},{"id":"onion4","label":"Spring onion","kind":"img","src":"ramen/onion4.webp","w":32.4,"h":28.94,"ix":669.4,"iy":672.92,"x":667.24,"y":479.38},{"id":"onion5","label":"Spring onion","kind":"img","src":"ramen/onion5.webp","w":31.1,"h":23.76,"ix":773.51,"iy":758.02,"x":760.98,"y":676.81},{"id":"onion6","label":"Spring onion","kind":"img","src":"ramen/onion6.webp","w":25.06,"h":16.42,"ix":465.06,"iy":823.69,"x":452.54,"y":742.47},{"id":"onion7","label":"Spring onion","kind":"img","src":"ramen/onion7.webp","w":32.4,"h":28.94,"ix":373.05,"iy":840.54,"x":371.75,"y":656.5},{"id":"onion8","label":"Spring onion","kind":"img","src":"ramen/onion8.webp","w":33.7,"h":25.06,"ix":547.58,"iy":845.29,"x":535.05,"y":764.07},{"id":"onion10","label":"Spring onion","kind":"img","src":"ramen/onion10.webp","w":36.29,"h":31.54,"ix":453.83,"iy":883.74,"x":443.9,"y":757.59},{"id":"onion11","label":"Spring onion","kind":"img","src":"ramen/onion11.webp","w":28.51,"h":23.76,"ix":288.81,"iy":892.81,"x":253.82,"y":656.94}],"repairs":{"mushcut":{"src":"ramen/repair-mushcut.webp","w":85.97,"h":66.1,"dx":0.0,"dy":0.0,"label":"Mushroom"},"eggcut":{"src":"ramen/repair-eggcut.webp","w":146.02,"h":157.25,"dx":0.0,"dy":0.0,"label":"Egg"},"shrimpcut":{"src":"ramen/repair-shrimpcut.webp","w":170.21,"h":118.8,"dx":-0.86,"dy":0.0,"label":"Shrimp"}},"assets":{"mushroom_ai":"ramen/mushroom-ai.webp","mushroom_ai_size":[194,162],"SPICE":{"src":"ramen/word-spice.png","x":11,"y":336,"w":923.2,"h":166.5},"SWEET":{"src":"ramen/word-sweet.png","x":10,"y":541,"w":923.2,"h":155.4},"CRAVE":{"src":"ramen/word-crave.png","x":11,"y":746,"w":923.2,"h":161.0},"TANGY":{"src":"ramen/word-tangy.png","x":13,"y":951,"w":921.3,"h":155.4},"barcode":"ramen/barcode.png","bg":"ramen/bg.jpg","Design_initial":"ramen/design-initial.jpg"}};
DATA.layers.forEach(l=>l.src=RL.img(l.src));Object.values(DATA.repairs).forEach(r=>r.src=RL.img(r.src));
(A=>{A.mushroom_ai=RL.img(A.mushroom_ai);['SPICE','SWEET','CRAVE','TANGY'].forEach(w=>A[w].src=RL.img(A[w].src));['barcode','bg','Design_initial'].forEach(k=>A[k]=RL.img(A[k]));})(DATA.assets);
const A = DATA.assets;
const FONTS = {
  david: "'David Libre', Georgia, serif",
  barlow: "'Barlow Condensed', 'Arial Narrow', sans-serif",
  times: "'Times New Roman', Tinos, Times, serif",
  bricolage: "'Bricolage Grotesque', system-ui, sans-serif",
  lexend: "Lexend, system-ui, sans-serif"
};
const FONT_NAMES = {times:"Times New Roman",bricolage:"Bricolage Grotesque",lexend:"Lexend",david:"David Libre",barlow:"Barlow Condensed"};
const SW=1142, SH=1310, CX=100, CY=20; // stage size and cover origin, in design units
const HINT='Drag to move, pull a corner to resize. Double-click text to edit it. Try Magic Repair on the cut egg, mushroom or shrimp, and the magic wand on an egg or the star.';
const BADGE={x:592,y:776,s:1.85};
const T = (o)=>Object.assign({kind:'text',ls:0,lh:1,weight:400},o);
const INITIAL = () => {
  const L=[];
  ['SPICE','SWEET','CRAVE','TANGY'].forEach(w=>{const a=A[w];L.push({id:'w'+w,label:'“'+w+'” · type art',kind:'img',src:a.src,x:a.x,y:a.y,w:a.w,h:a.h});});
  DATA.layers.forEach(l=>L.push(Object.assign({},l)));
  L.push({id:'barcode',label:'Barcode',kind:'img',src:A.barcode,x:18,y:1053,w:162,h:65});
  L.push(T({id:'title',label:'Masthead',text:'taste theory',font:'david',size:168,weight:700,ls:-2,x:46,y:32}));
  L.push(T({id:'coll',label:'Tagline',text:'A COLLECTION OF THE BEST VANCOUVER RESTAURANTS',font:'barlow',size:17.5,ls:.73,x:58,y:184}));
  L.push(T({id:'ed',label:'Edition',text:'14th EDITION',font:'barlow',size:17.5,ls:.8,x:724,y:184}));
  [['k1','EAT, SKIP & MAYBE',351],['k2','WIPE THE PLATE CLEAN',512],['k3','JUMP OFF THE TRAIN',677]].forEach(([id,t,y])=>L.push(T({id,label:'Kicker',text:t,font:'barlow',size:17.8,ls:.7,x:36.5,y:y+-2})));
  [['s1','the perfect food walk\naround Gastown',372],['s2','my top 10\nrestaurants in 2026',536],['s3','transit friendly spots\nto try next date night',698]].forEach(([id,t,y])=>L.push(T({id,label:'Cover line',text:t,font:'david',size:22.6,weight:500,lh:0.98,x:34,y:y+-1})));
  L.push({id:'badge',label:'Star badge',kind:'badge',shape:'star',x:BADGE.x,y:BADGE.y,w:204*BADGE.s,h:204*BADGE.s});
  L.push(T({id:'price',label:'Price',text:'4.99',font:'barlow',size:72,weight:700,ls:-.1,color:'#f2557f',cur:true,x:710,y:913,parent:'badge'}));
  L.forEach(l=>{if(l.ix==null){l.ix=l.x;l.iy=l.y;}});
  return L;
};

const stage=document.getElementById('rr-stage'),world=document.getElementById('rr-world'),wrap=document.getElementById('rr-wrap'),ui=document.getElementById('rr-ui'),boxes=document.getElementById('rr-boxes');
const fontsEl=document.getElementById('rr-fonts'),ai=document.getElementById('rr-ai'),hint=document.getElementById('rr-hint'),flat=document.getElementById('rr-flat');
const veil=document.getElementById('rr-veil'),scan=document.getElementById('rr-scan'),dock=document.getElementById('rr-dock');
document.getElementById('rr-cover').style.backgroundImage=`url(${A.bg})`;flat.src=A.Design_initial;
let layers=[],extracted=false,selected=null,editing=null,busy=false,scale=.5,VX=0,VW=SW;

/* ---------- star / hexagon geometry (48 radial samples so the shapes morph cleanly) ---------- */
const BC={x:102,y:98};
function rayHit(th,pts){const dx=Math.cos(th),dy=Math.sin(th);let best=1e9;
  for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];const ex=b[0]-a[0],ey=b[1]-a[1];const den=dx*ey-dy*ex;if(Math.abs(den)<1e-9)continue;
    const t=(a[0]*ey-a[1]*ex)/den,u=(a[0]*dy-a[1]*dx)/den;if(t>0&&u>=-1e-6&&u<=1+1e-6)best=Math.min(best,t);}return best;}
function polyR(kind){const v=[];
  if(kind==='star'){for(let i=0;i<16;i++){const r=i%2?45:76,a=-Math.PI/2+i*Math.PI/8;v.push([r*Math.cos(a),r*Math.sin(a)]);}}
  else{for(let i=0;i<6;i++){const a=-Math.PI/2+i*Math.PI/3;v.push([76*Math.cos(a),76*Math.sin(a)]);}}
  const out=[];for(let k=0;k<48;k++)out.push(rayHit(-Math.PI/2+k*Math.PI/24,v));return out;}
const RADII={star:polyR('star'),hexagon:polyR('hexagon')};
function ptsFrom(rad){return rad.map((r,k)=>{const a=-Math.PI/2+k*Math.PI/24;return (BC.x+r*Math.cos(a)).toFixed(2)+','+(BC.y+r*Math.sin(a)).toFixed(2)}).join(' ');}
function badgeSVG(){return `<svg viewBox="0 0 204 204" width="100%" height="100%" style="display:block;overflow:visible"><defs><filter id="rr-bsh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#7a3b10" flood-opacity=".22"/></filter></defs><polygon class="bp" points="${ptsFrom(RADII.star)}" fill="#fdeac2" stroke="#fffdf8" stroke-width="5.5" stroke-linejoin="miter" stroke-miterlimit="10" filter="url(#rr-bsh)"/></svg>`;}

/* ---------- build ---------- */
function build(){
  world.innerHTML='';boxes.innerHTML='';layers=INITIAL();
  layers.forEach((L,i)=>{
    L.z=i;L.dx=L.ix-L.x;L.dy=L.iy-L.y;
    const el=document.createElement('div');el.className='layer';
    if(L.kind==='img'){el.innerHTML=`<img alt="" draggable="false" src="${L.src}">`;el.style.width=L.w+'px';el.style.height=L.h+'px';loadAlpha(L);}
    else if(L.kind==='badge'){el.innerHTML=badgeSVG();el.style.width=L.w+'px';el.style.height=L.h+'px';}
    else{el.classList.add('t');
      if(L.cur){el.innerHTML=`<span style="font-size:.52em;vertical-align:.62em;margin-right:.03em">$</span><span class="v"></span>`;el.querySelector('.v').textContent=L.text;}
      else el.textContent=L.text;
      Object.assign(el.style,{fontSize:L.size+'px',fontWeight:L.weight,letterSpacing:L.ls+'px',lineHeight:L.lh,fontFamily:FONTS[L.font],color:L.color||'#fff'});}
    el.style.zIndex=i+1;L.el=el;world.appendChild(el);
    const b=document.createElement('div');b.className='box';b.innerHTML='<i class="h a"></i><i class="h b"></i><i class="h c"></i><i class="h d"></i><span class="tag"></span>';L.box=b;boxes.appendChild(b);
  });
  layers.forEach(place);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>layers.forEach(place));
}
function get(id){return layers.find(l=>l.id===id);}
function measure(L){if(L.kind==='text'){L.w=L.el.offsetWidth;L.h=L.el.offsetHeight;}}
function es(L){const p=L.parent?get(L.parent):null;return (L.s||1)*(p?(p.s||1):1);}
function EW(L){return L.w*es(L);}function EH(L){return L.h*es(L);}
function pos(L){const p=L.parent?get(L.parent):null;if(!p)return {x:L.x+L.dx,y:L.y+L.dy};const q=pos(p),k=p.s||1;return {x:q.x+(L.x+L.dx-p.x)*k,y:q.y+(L.y+L.dy-p.y)*k};}
function tf(L){const p=pos(L);return `translate(${p.x}px,${p.y}px) scale(${es(L)})`;}
function place(L){measure(L);L.el.style.transform=tf(L);placeBox(L);}
function placeBox(L){const p=pos(L);const s=scale;let x=p.x,y=p.y,w=EW(L),h=EH(L);if(L.kind==='badge'){const k=EW(L)/204;x+=24*k;y+=20*k;w=156*k;h=156*k;}Object.assign(L.box.style,{left:((CX+x-VX)*s-1)+'px',top:((CY+y)*s-1)+'px',width:(w*s+2)+'px',height:(h*s+2)+'px'});}
function scr(x,y){return {x:(CX+x-VX)*scale,y:(CY+y)*scale};}

/* ---------- pixel-accurate hit testing ---------- */
function loadAlpha(L){const src=L.src;const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{if(L.src!==src)return;const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');x.drawImage(im,0,0);try{L.alpha=x.getImageData(0,0,c.width,c.height).data;L.aw=c.width;L.ah=c.height;}catch(e){}};im.src=src;}
function hits(L,x,y){if(L.deleted)return false;const p=pos(L);const k0=es(L);const lx=(x-p.x)/k0,ly=(y-p.y)/k0;if(lx<0||ly<0||lx>=L.w||ly>=L.h)return false;
  if(L.kind==='text')return true;
  if(L.kind==='badge'){const k=L.w/204;const dx=lx/k-BC.x,dy=ly/k-BC.y;let a=Math.atan2(dy,dx)+Math.PI/2;a=(a+2*Math.PI)%(2*Math.PI);return Math.hypot(dx,dy)<=RADII[L.shape][Math.round(a/(Math.PI/24))%48]+3;}
  if(!L.alpha)return true;const ix=Math.floor(lx*L.aw/L.w),iy=Math.floor(ly*L.ah/L.h);return L.alpha[(iy*L.aw+ix)*4+3]>60;}
function hitTest(x,y){const s=[...layers].sort((a,b)=>b.z-a.z);return s.find(l=>l.kind==='text'&&hits(l,x,y))||s.find(l=>l.kind!=='text'&&hits(l,x,y))||null;}

/* ---------- scaling ---------- */
function fit(){const avail=ROOT.clientWidth;
  if(avail<640){VX=60;VW=SW-120;}else{VX=0;VW=SW;}
  const byH=Math.max(.42,(window.innerHeight-170)/(SH-60));
  scale=Math.min(avail/VW,byH,.72);
  stage.style.transform=`translateX(${-VX*scale}px) scale(${scale})`;wrap.style.width=(VW*scale)+'px';wrap.style.height=(SH*scale)+'px';
  const c=scr(0,0);Object.assign(veil.style,{left:c.x+'px',top:c.y+'px',width:942*scale+'px',height:1135*scale+'px'});Object.assign(scan.style,{left:veil.style.left,top:veil.style.top,width:veil.style.width,height:veil.style.height});
  const d=scr(471,1135+30);dock.style.left=d.x+'px';dock.style.top=d.y+'px';
  layers.forEach(placeBox);positionFonts();positionAI();}
addEventListener('resize',fit);

/* ---------- extract ---------- */
veil.addEventListener('click',extract);
function extract(){if(extracted||busy)return;busy=true;veil.hidden=true;scan.classList.add('go');hint.textContent='Finding objects and type…';
  setTimeout(()=>{scan.classList.remove('go');flat.style.opacity=0;stage.classList.add('extracted');ui.classList.add('extracted');extracted=true;
    requestAnimationFrame(()=>{stage.classList.add('exploding');layers.forEach(L=>{L.dx=0;L.dy=0;});layers.forEach(L=>{L.el.style.transform=tf(L);});
      const t0=performance.now();(function follow(){layers.forEach(L=>{const r=L.el.getBoundingClientRect(),w=world.getBoundingClientRect();const p={x:(r.left-w.left)/scale,y:(r.top-w.top)/scale};Object.assign(L.box.style,{left:((CX+p.x-VX)*scale-1)+'px',top:((CY+p.y)*scale-1)+'px'});});if(performance.now()-t0<1200)requestAnimationFrame(follow);else layers.forEach(placeBox);})();
      setTimeout(()=>{stage.classList.remove('exploding');flat.hidden=true;busy=false;},1150);});
    hint.textContent=HINT;document.getElementById('rr-reset').hidden=false;},1050);}
document.getElementById('rr-reset').addEventListener('click',()=>{stopEdit();select(null);closeAI();extracted=false;stage.classList.remove('extracted');ui.classList.remove('extracted');flat.hidden=false;flat.style.opacity=1;veil.hidden=false;build();fit();hint.textContent='Hover the cover and extract its layers.';document.getElementById('rr-reset').hidden=true;});

/* ---------- selection & drag ---------- */
function toLocal(e){const r=world.getBoundingClientRect();return {x:(e.clientX-r.left)/scale,y:(e.clientY-r.top)/scale};}
const REP=DATA.repairs;
function canRepair(L){return L&&REP[L.id]&&!L.repaired&&!L.variant;}
function select(L){if(selected)selected.box.classList.remove('on');selected=L;
  if(L){L.box.classList.add('on');L.box.querySelector('.tag').innerHTML=esc(L.label)+(L.kind==='text'?' <i>· '+FONT_NAMES[L.font]+'</i>':'')+(canRepair(L)?' <i>· Magic Repair available</i>':'');}
  updateFonts();updateDock();if(ai.classList.contains('show'))openAI();}
function esc(s){return s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));}
let drag=null;
wrap.addEventListener('pointerdown',e=>{
  if(!extracted||busy)return;
  if(e.target.closest('.dock,.fonts,.ai,.bar'))return;
  if(editing&&editing.el.contains(e.target))return;
  const p=toLocal(e);
  if(e.target.classList.contains('h')&&selected){stopEdit();const T=selected.parent?get(selected.parent):selected;const q=pos(T),W=EW(T),H=EH(T);const c=e.target.classList;
    const ax=(c.contains('a')||c.contains('c'))?q.x+W:q.x, ay=(c.contains('a')||c.contains('b'))?q.y+H:q.y;
    drag={resize:true,L:T,ax,ay,left:ax>q.x,up:ay>q.y,d0:Math.max(1,Math.hypot(p.x-ax,p.y-ay)),s0:T.s||1};wrap.setPointerCapture(e.pointerId);e.preventDefault();return;}
  stopEdit();
  const L=hitTest(p.x,p.y);
  if(!L){select(null);closeAI();return;}
  select(L);
  const T=L.parent?get(L.parent):L;
  drag={L:T,sx:p.x,sy:p.y,dx:T.dx,dy:T.dy};wrap.setPointerCapture(e.pointerId);wrap.classList.add('cursor-grabbing');
});
wrap.addEventListener('pointermove',e=>{
  if(!extracted)return;const p=toLocal(e);
  if(drag&&drag.resize){const T=drag.L;const ns=Math.min(6,Math.max(.15,drag.s0*Math.hypot(p.x-drag.ax,p.y-drag.ay)/drag.d0));T.s=ns;
    const W=T.w*ns,H=T.h*ns;T.dx=(drag.left?drag.ax-W:drag.ax)-T.x;T.dy=(drag.up?drag.ay-H:drag.ay)-T.y;place(T);layers.filter(l=>l.parent===T.id).forEach(place);positionFonts();positionAI();return;}
  if(drag){drag.L.dx=drag.dx+p.x-drag.sx;drag.L.dy=drag.dy+p.y-drag.sy;place(drag.L);layers.filter(l=>l.parent===drag.L.id).forEach(place);positionFonts();positionAI();return;}
  if(busy||e.target.closest('.dock,.fonts,.ai'))return;wrap.classList.toggle('cursor-grab',!!hitTest(p.x,p.y));
});
wrap.addEventListener('pointerup',()=>{if(drag){wrap.classList.remove('cursor-grabbing');drag=null;}});
wrap.addEventListener('dblclick',e=>{if(!extracted||busy||e.target.closest('.dock,.fonts,.ai'))return;const p=toLocal(e);const L=hitTest(p.x,p.y);if(L&&L.kind==='text')startEdit(L);});

/* ---------- text editing ---------- */
function startEdit(L){stopEdit();editing=L;const t=L.cur?L.el.querySelector('.v'):L.el;t.contentEditable='plaintext-only';if(t.contentEditable!=='plaintext-only')t.contentEditable='true';
  L.el.classList.add('editing');ui.style.pointerEvents='none';[...ui.children].forEach(c=>c.style.pointerEvents='none');
  t.focus();const r=document.createRange();r.selectNodeContents(t);const s=getSelection();s.removeAllRanges();s.addRange(r);
  t.oninput=()=>{place(L);positionFonts();};
  t.onkeydown=ev=>{if(ev.key==='Escape'||(ev.key==='Enter'&&!ev.shiftKey&&!/^s\d$/.test(L.id))){ev.preventDefault();stopEdit();}};
  t.onblur=()=>setTimeout(()=>{if(editing===L)stopEdit();},0);
  hint.textContent='Editing text. Press Esc or click away when you are done.';}
function stopEdit(){if(!editing)return;const L=editing;const t=L.cur?L.el.querySelector('.v'):L.el;t.contentEditable='false';t.onblur=null;L.el.classList.remove('editing');L.text=t.innerText;editing=null;
  ui.style.pointerEvents='';[...ui.children].forEach(c=>c.style.pointerEvents='');place(L);hint.textContent=HINT;}

/* ---------- fonts ---------- */
function updateFonts(){const L=selected;if(L&&L.kind==='text'&&extracted){fontsEl.classList.add('show');fontsEl.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.font===L.font));positionFonts();}else fontsEl.classList.remove('show');}
function positionFonts(){const L=selected;if(!L||L.kind!=='text'||!fontsEl.classList.contains('show'))return;const p=pos(L);const a=scr(p.x,p.y),b=scr(p.x+EW(L),p.y+EH(L));
  const fw=fontsEl.offsetWidth||150,W=VW*scale;let x=b.x+12,y=a.y-4;
  if(x+fw>W){x=a.x-fw-12;} if(x<4){x=Math.max(4,Math.min(a.x,W-fw-4));y=b.y+10;}
  fontsEl.style.left=x+'px';fontsEl.style.top=Math.max(0,y)+'px';}
fontsEl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!selected)return;const L=selected;L.font=b.dataset.font;L.el.style.fontFamily=FONTS[L.font];
  if(document.fonts)document.fonts.load(`${L.weight} 40px ${FONTS[L.font]}`).then(()=>{place(L);positionFonts();});
  place(L);select(L);toast(`${L.label} set in ${FONT_NAMES[L.font]}`);});

/* ---------- dock ---------- */
const tWand=document.getElementById('rr-tWand'),tErase=document.getElementById('rr-tErase'),tRepair=document.getElementById('rr-tRepair'),repairTip=document.getElementById('rr-repairTip');
function updateDock(){tErase.setAttribute('aria-disabled',selected?'false':'true');
  const r=canRepair(selected);tRepair.setAttribute('aria-disabled',r?'false':'true');tRepair.classList.toggle('ready',!!r);
  repairTip.textContent=r?'Magic Repair · rebuild the hidden part':(selected&&REP[selected.id]&&selected.repaired?'Magic Repair · already repaired':'Magic Repair · select a cut object');}
tWand.addEventListener('click',()=>{ai.classList.contains('show')?closeAI():openAI();});
tErase.addEventListener('click',()=>{if(!selected||busy)return;const L=selected;[L,...layers.filter(l=>l.parent===L.id)].forEach(l=>{l.deleted=true;l.el.hidden=true;l.box.hidden=true;});select(null);closeAI();toast(`${L.label} deleted. Use Reset cover to bring it back.`);});
tRepair.addEventListener('click',()=>{if(busy)return;if(!canRepair(selected)){if(selected&&selected.repaired){toast('This object is already repaired.');return;}flashCut();toast('Pick one of the highlighted objects, then click Magic Repair.');return;}runRepair(selected);});
function flashCut(){Object.keys(REP).forEach(id=>{const L=get(id);if(!L||L.deleted||L.repaired||L.variant)return;L.box.classList.remove('flash');void L.box.offsetWidth;L.box.classList.add('flash');setTimeout(()=>L.box.classList.remove('flash'),1600);});}
document.querySelectorAll('.tool.off').forEach(b=>b.addEventListener('click',()=>toast('That tool is not part of this demo.')));
addEventListener('keydown',e=>{if(!ROOT.contains(document.activeElement)&&!ROOT.matches(':hover'))return;if(!extracted||editing||e.target.closest('input'))return;
  if((e.key==='Delete'||e.key==='Backspace')&&selected){e.preventDefault();tErase.click();}
  if(e.key==='Escape'){select(null);closeAI();}
  const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(k&&selected){e.preventDefault();const T=selected.parent?get(selected.parent):selected;const m=e.shiftKey?20:2;T.dx+=k[0]*m;T.dy+=k[1]*m;place(T);layers.filter(l=>l.parent===T.id).forEach(place);positionFonts();positionAI();}
  if(e.key==='Enter'&&selected&&selected.kind==='text'){e.preventDefault();startEdit(selected);}
  if((e.key==='+'||e.key==='='||e.key==='-'||e.key==='_')&&selected){e.preventDefault();const T=selected.parent?get(selected.parent):selected;const q=pos(T),cx=q.x+EW(T)/2,cy=q.y+EH(T)/2;
    T.s=Math.min(6,Math.max(.15,(T.s||1)*((e.key==='+'||e.key==='=')?1.1:1/1.1)));T.dx=cx-EW(T)/2-T.x;T.dy=cy-EH(T)/2-T.y;place(T);layers.filter(l=>l.parent===T.id).forEach(place);positionFonts();positionAI();}
});

/* ---------- generation effect (shared by AI edit and Magic Repair) ---------- */
function glow(L,cls,ms,done){const p=pos(L);const a=scr(p.x,p.y);const w=EW(L)*scale,h=EH(L)*scale;const pad=10;
  const g=document.createElement('div');g.className='gen '+(cls||'');Object.assign(g.style,{left:(a.x-pad)+'px',top:(a.y-pad)+'px',width:(w+pad*2)+'px',height:(h+pad*2)+'px'});ui.appendChild(g);
  const sp=[];for(let i=0;i<6;i++){const s=document.createElement('div');s.className='spark';s.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z"/></svg>';
    Object.assign(s.style,{left:(a.x+Math.random()*w-7)+'px',top:(a.y+Math.random()*h-7)+'px',animationDelay:(i*.17)+'s'});ui.appendChild(s);sp.push(s);}
  L.el.classList.add('generating');busy=true;
  setTimeout(()=>{done();L.el.classList.remove('generating');L.el.classList.add('popin');setTimeout(()=>L.el.classList.remove('popin'),650);g.remove();sp.forEach(s=>s.remove());busy=false;},ms);}
function swapImg(L,src,w,h,x,y){L.src=src;L.w=w;L.h=h;L.x=x;L.y=y;L.el.querySelector('img').src=src;L.el.style.width=w+'px';L.el.style.height=h+'px';L.alpha=null;loadAlpha(L);place(L);}

/* ---------- Magic Repair ---------- */
function runRepair(L){const R=REP[L.id];hint.textContent='Repairing the hidden part…';
  glow(L,'repair',1500,()=>{const k=L.s||1;const old={src:L.src,w:L.w,h:L.h,x:L.x,y:L.y};swapImg(L,R.src,R.w,R.h,L.x+R.dx*k,L.y+R.dy*k);
    const o=document.createElement('img');o.className='old';o.alt='';o.src=old.src;Object.assign(o.style,{left:(old.x-L.x)/k+'px',top:(old.y-L.y)/k+'px',width:old.w+'px',height:old.h+'px'});
    const n=L.el.querySelector('img:not(.old)');L.el.insertBefore(o,n);n.classList.add('wipe');setTimeout(()=>{o.remove();n.classList.remove('wipe');},950);L.repaired=true;L.label=R.label+' · repaired';select(L);hint.textContent=HINT;toast(`${R.label} repaired`);});}

/* ---------- AI edit ---------- */
const aiInput=document.getElementById('rr-aiInput'),aiGo=document.getElementById('rr-aiGo'),chips=document.getElementById('rr-chips'),aiMsg=document.getElementById('rr-aiMsg'),aiTarget=document.getElementById('rr-aiTarget');
const EDITS={
  egg:{to:'mushroom',chip:'Turn the egg into a mushroom',re:/mush|shroom|fungi/i},
  mushroom:{to:'egg',chip:'Turn it back into an egg',re:/egg/i},
  star:{to:'hexagon',chip:'Make the star a hexagon',re:/hex/i},
  hexagon:{to:'star',chip:'Make it a star again',re:/star/i}
};
const EGGS=['egg','eggcut'];
function aiKey(L){if(!L)return null;if(EGGS.includes(L.id))return L.variant||'egg';if(L.id==='badge'||L.id==='price')return get('badge').shape;return null;}
function positionAI(){if(!ai.classList.contains('show'))return;const W=VW*scale,H=SH*scale;const aw=ai.offsetWidth,ah=ai.offsetHeight;let x,y;
  const L=selected&&!selected.deleted?(selected.parent?get(selected.parent):selected):null;
  if(L){const p=pos(L);const a=scr(p.x,p.y),b=scr(p.x+EW(L),p.y+EH(L));x=b.x+14;y=a.y;if(x+aw>W-4)x=a.x-aw-14;if(x<4){x=Math.min(Math.max(4,a.x),W-aw-4);y=b.y+12;}}
  else{const d=dock.getBoundingClientRect(),w=wrap.getBoundingClientRect();x=(d.left+d.right)/2-w.left-aw/2;y=d.top-w.top-ah-12;}
  y=Math.min(Math.max(4,y),H-ah-4);ai.style.left=x+'px';ai.style.top=y+'px';}
function openAI(){ai.classList.add('show');tWand.classList.add('active');aiMsg.hidden=true;aiMsg.className='msg';chips.innerHTML='';
  const k=aiKey(selected);
  if(k){aiTarget.textContent=(k==='star'||k==='hexagon')?'Badge':(k==='egg'?'Egg':'Mushroom');aiInput.disabled=false;aiGo.disabled=false;aiInput.value='';
    const c=document.createElement('button');c.className='chip';c.type='button';c.textContent=EDITS[k].chip;c.onclick=()=>{aiInput.value=EDITS[k].chip;runAI();};chips.appendChild(c);
    aiInput.placeholder=EDITS[k].chip;setTimeout(()=>aiInput.focus({preventScroll:true}),0);}
  else{aiTarget.textContent='';aiInput.disabled=true;aiGo.disabled=true;aiInput.value='';aiInput.placeholder='Pick an egg or the star';
    aiMsg.hidden=false;aiMsg.textContent='This demo can redraw either egg as a mushroom, or the star badge as a hexagon.';
    [['egg','Select the egg'],['badge','Select the star badge']].forEach(([id,t])=>{const L=get(id);if(!L||L.deleted)return;const c=document.createElement('button');c.className='chip';c.type='button';c.textContent=t;c.onclick=()=>select(L);chips.appendChild(c);});}
  positionAI();}
function closeAI(){ai.classList.remove('show');tWand.classList.remove('active');}
aiGo.addEventListener('click',runAI);aiInput.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();runAI();}});
function runAI(){if(busy)return;const k=aiKey(selected);if(!k)return;const q=aiInput.value.trim()||EDITS[k].chip;
  if(!EDITS[k].re.test(q)){aiMsg.hidden=false;aiMsg.className='msg err';aiMsg.textContent=`This demo has one redraw ready here: “${EDITS[k].chip}”. Try that prompt.`;return;}
  const target=EGGS.includes(selected.id)?selected:get('badge');aiGo.disabled=true;aiMsg.hidden=false;aiMsg.className='msg';aiMsg.textContent='Redrawing in the illustration’s style…';
  glow(target,'',1900,()=>{
    if(target.kind==='badge')morphBadge(target,EDITS[k].to);else swapEgg(target,EDITS[k].to);
    aiGo.disabled=false;toast(EDITS[k].to==='mushroom'?'Egg redrawn as a mushroom':EDITS[k].to==='hexagon'?'Star badge reshaped to a hexagon':'Restored');
    select(target.kind==='badge'?selected:target);openAI();});}
function swapEgg(L,to){
  if(to==='mushroom'){L.eggState={src:L.src,w:L.w,h:L.h,x:L.x,y:L.y,label:L.label};const k=L.s||1,cx=L.x+L.w*k/2,cy=L.y+L.h*k/2;const sz=A.mushroom_ai_size;const w=L.w*1.1,h=w*sz[1]/sz[0];
    L.variant='mushroom';L.label='Mushroom · AI edit';swapImg(L,A.mushroom_ai,w,h,cx-w*k/2,cy-h*k/2);}
  else{const s=L.eggState;const k=L.s||1,cx=L.x+L.w*k/2,cy=L.y+L.h*k/2;L.variant=null;L.label=s.label;swapImg(L,s.src,s.w,s.h,cx-s.w*k/2,cy-s.h*k/2);}}
function morphBadge(L,to){const from=RADII[L.shape],dest=RADII[to];const poly=L.el.querySelector('.bp');const t0=performance.now(),D=520;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  (function step(t){let u=reduce?1:Math.min(1,(t-t0)/D);u=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;poly.setAttribute('points',ptsFrom(from.map((r,i)=>r+(dest[i]-r)*u)));if(u<1)requestAnimationFrame(step);})(t0);
  L.shape=to;L.label=to==='hexagon'?'Hexagon badge · AI edit':'Star badge';}

let tt;function toast(m){const t=document.getElementById('rr-toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2400);}
build();fit();updateDock();

})();

;
(() => {
  const W = 1872, H = 852, D = 10400;           // stage size, loop length (ms)
  const $ = id => document.getElementById('re-' + id);
  if (!$('wrap')) return;
  const wrap = $('wrap'), stage = $('stage');
  const el = { s2:$('s2'), grow:$('grow'), s3:$('s3'), menu:$('menu'), sub:$('sub'), fly:$('fly'),
               cursor:$('cursor'), ripple:$('ripple'), dock:$('dock'), folder:$('folder'), lid:$('lid'),
               badge:$('badge'), file:$('file'), bar:$('bar'), check:$('check'), meta:$('meta') };

  function fit() { const s = wrap.clientWidth / W; stage.style.transform = `scale(${s})`; wrap.style.height = (H * s) + 'px'; }
  addEventListener('resize', fit); fit();

  // ---- easing + helpers
  const clamp = (v, a=0, b=1) => Math.min(b, Math.max(a, v));
  const ease = { inOut: t => t<.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2,
                 out: t => 1-Math.pow(1-t,3), in: t => t*t*t,
                 back: t => { const c=1.70158, c3=c+1; return 1 + c3*Math.pow(t-1,3) + c*Math.pow(t-1,2); } };
  const prog = (t, a, b, e = ease.inOut) => e(clamp((t - a) / (b - a)));
  const lerp = (a, b, p) => a + (b - a) * p;

  // ---- cursor path: [time, x, y]  (hotspot = arrow tip)
  const path = [
    [0,    1640, 930], [350, 1640, 930],
    [1350, 1238, 318],                 // hover the h asset
    [2350, 1238, 318],
    [3050, 1307, 60],                  // to the ⋮ menu
    [3750, 1307, 60],
    [4350, 1330, 492],                 // Download as…
    [4650, 1352, 494],
    [4950, 1572, 498],                 // slide right into submenu
    [5250, 1586, 553],                 // PNG
    [6000, 1586, 553],
    [6900, 1250, 470],                 // drift away while file downloads
    [D,    1250, 470]
  ];
  function cursorAt(t) {
    for (let i = 0; i < path.length - 1; i++) {
      const [t0,x0,y0] = path[i], [t1,x1,y1] = path[i+1];
      if (t <= t1) { const p = ease.inOut(clamp((t - t0) / (t1 - t0))); return [lerp(x0,x1,p), lerp(y0,y1,p)]; }
    }
    return path[path.length-1].slice(1);
  }
  const clicks = [[3820, 1307, 60], [5330, 1586, 553]];

  // flying asset geometry (h inside the enlarged card → folder)
  const FROM = { x: 962 + 106, y: 33 + 133 };   // centre of h in enlarged card
  const TO   = { x: 1340 + 28 + 64, y: 604 + 102 };
  const CTRL = { x: 1420, y: -40 };              // arc control point

  function render(t) {
    // Step 2: hover buttons appear
    const hoverIn = prog(t, 1350, 1550, ease.out), backOut = prog(t, 9000, 9400);
    el.s2.style.opacity = hoverIn * (1 - prog(t, 9300, 9600));

    // Step 3: card grows (forward 2350–2700, reverse 9000–9350)
    let g = 0, gOp = 0;
    if (t >= 2350 && t < 2800) { g = prog(t, 2350, 2700, ease.out); gOp = 1; }
    if (t >= 8950 && t < 9400) { g = 1 - prog(t, 8950, 9350, ease.inOut); gOp = 1; }
    el.grow.style.opacity = gOp;
    el.grow.style.transform = `scale(${1 + .3 * g})`;
    const s3op = prog(t, 2550, 2750, ease.out) * (1 - prog(t, 8950, 9150));
    el.s3.style.opacity = s3op;

    // Step 4: context menu + submenu (clip reveal from the top-left)
    const mIn = prog(t, 3850, 4080, ease.out), mOut = prog(t, 5500, 5700);
    el.menu.style.opacity = mIn * (1 - mOut);
    el.menu.style.clipPath = `inset(0 ${(1-mIn)*85}% ${(1-mIn)*90}% 0 round 12px)`;
    const sIn = prog(t, 4550, 4760, ease.out);
    el.sub.style.opacity = sIn * (1 - mOut);
    el.sub.style.clipPath = `inset(0 ${(1-sIn)*80}% ${(1-sIn)*70}% 0 round 12px)`;

    // cursor
    const [cx, cy] = cursorAt(t);
    let cs = 1;
    for (const [ct] of clicks) { if (t > ct - 90 && t < ct + 160) cs = 1 - .16 * Math.sin(Math.PI * clamp((t - ct + 90) / 250)); }
    const cOp = prog(t, 250, 650, ease.out) * (1 - prog(t, 8400, 8900));
    el.cursor.style.opacity = cOp;
    el.cursor.style.transform = `translate(${cx - 10}px, ${cy - 4}px) scale(${cs})`;

    // click ripple
    let rOp = 0, rS = .2, rx = 0, ry = 0;
    for (const [ct, x, y] of clicks) if (t >= ct && t < ct + 500) { const p = (t - ct) / 500; rOp = 1 - p; rS = .3 + ease.out(p) * .9; rx = x; ry = y; }
    el.ripple.style.opacity = rOp;
    el.ripple.style.transform = `translate(${rx}px, ${ry}px) scale(${rS})`;

    // downloads panel
    const dIn = prog(t, 5500, 5900, ease.back), dOut = prog(t, 8300, 8700, ease.in);
    el.dock.style.opacity = clamp(prog(t, 5500, 5750) - dOut);
    el.dock.style.transform = `translateY(${(1 - dIn) * 60 + dOut * 60}px) scale(${.92 + .08 * dIn})`;

    // flying asset: lift (5550–5850), arc into folder (5850–6750)
    const lift = prog(t, 5550, 5850, ease.out), fl = prog(t, 5850, 6750, ease.inOut);
    const bx = (1-fl)*(1-fl)*FROM.x + 2*(1-fl)*fl*CTRL.x + fl*fl*TO.x;
    const by = (1-fl)*(1-fl)*FROM.y + 2*(1-fl)*fl*CTRL.y + fl*fl*TO.y;
    const fs = (1 + .08 * lift) * lerp(1, .2, fl);
    const fr = lerp(0, -6, lift) + 22 * fl;
    el.fly.style.opacity = (t >= 5550 && t < 6760) ? clamp(lift * 3) * (1 - prog(t, 6620, 6750)) : 0;
    el.fly.style.transform = `translate(${bx - 106}px, ${by - 133}px) rotate(${fr}deg) scale(${fs})`;

    // folder reacts: lid opens as asset approaches, then bounce
    const lidOpen = prog(t, 6200, 6500, ease.out) * (1 - prog(t, 6700, 6900, ease.out));
    el.lid.style.transform = `perspective(400px) rotateX(${lidOpen * 32}deg)`;
    const bounce = t > 6700 && t < 7200 ? Math.sin(Math.PI * (t - 6700) / 500) * Math.exp(-(t - 6700) / 300) : 0;
    el.folder.style.transform = `scale(${1 + .14 * bounce}, ${1 - .08 * bounce})`;
    el.badge.style.transform = `scale(${prog(t, 6780, 7050, ease.back)})`;

    // file row, progress, check
    el.file.style.opacity = prog(t, 6750, 6950, ease.out);
    el.file.style.transform = `translateY(${(1 - prog(t, 6750, 6950, ease.out)) * 10}px)`;
    const bp = prog(t, 6850, 7550, ease.inOut);
    el.bar.style.width = (bp * 100) + '%';
    el.bar.parentElement.style.opacity = 1 - prog(t, 7650, 7850);
    el.check.style.transform = `scale(${prog(t, 7550, 7850, ease.back)})`;
    el.meta.textContent = t < 7550 ? `${Math.round(28 * bp)} of 28 kB` : '28 kB · Just now';
  }

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { render(7900); return; }
  let start = null, t0 = 0, raf = null, vis = false;
  const loop = now => { if (start === null) start = now - t0; t0 = now - start; render(t0 % D); raf = vis ? requestAnimationFrame(loop) : null; };
  new IntersectionObserver(e => { vis = e[0].isIntersecting; if (vis && !raf) { start = null; raf = requestAnimationFrame(loop); } }).observe(wrap);
  render(0);
})();

;
(function(){

document.querySelectorAll('.rxc-car').forEach(function(c){
  var cards=[].slice.call(c.querySelectorAll('.rxc-card')),n=cards.length,i=0,lab=c.querySelector('.rxc-label span'),t;
  var SIDE=.675,SHIFT=.42,FADE=.4,DELAY=2000,timer,hold=0,seen=1,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function draw(){
    cards.forEach(function(el,k){
      var r=((k-i)%n+n)%n;if(r>n/2)r-=n;var a=Math.abs(r),s=r<0?-1:1;
      var sc=a?(a>1?.6:SIDE):1;
      el.style.transform='translate(calc(-50% + '+(a?s*SHIFT:0)+' * var(--cw)),-50%) scale('+sc+')';
      el.style.opacity=a===0?1:a===1?FADE:0;
      el.style.zIndex=a===0?3:a===1?2:1;
      el.style.pointerEvents=a>1?'none':'auto';
      el.classList.toggle('on',a===0);el.setAttribute('aria-hidden',a?'true':'false');
    });
    lab.style.opacity=0;clearTimeout(t);
    t=setTimeout(function(){lab.textContent=cards[i].dataset.label;lab.style.opacity=1},220);
  }
  function go(d){i=(i+d+n)%n;draw();play()}
  function play(){clearInterval(timer);if(!still&&!hold&&seen&&!document.hidden)timer=setInterval(function(){i=(i+1)%n;draw()},DELAY)}
  c.addEventListener('mouseenter',function(){hold=1;play()});c.addEventListener('mouseleave',function(){hold=0;play()});
  c.addEventListener('focusin',function(){hold=1;play()});c.addEventListener('focusout',function(){hold=0;play()});
  document.addEventListener('visibilitychange',play);
  if('IntersectionObserver'in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting?1:0;play()}).observe(c);
  c.querySelector('.rxc-prev').onclick=function(){go(-1)};
  c.querySelector('.rxc-next').onclick=function(){go(1)};
  cards.forEach(function(el,k){el.onclick=function(){var r=((k-i)%n+n)%n;if(r>n/2)r-=n;if(r)go(r)}});
  c.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)});
  var x0=null;c.addEventListener('pointerdown',function(e){x0=e.clientX});
  c.addEventListener('pointerup',function(e){if(x0===null)return;var d=e.clientX-x0;x0=null;if(Math.abs(d)>40)go(d<0?1:-1)});
  draw();play();
});

})();

;
(()=>{
const SPLIT_DELAY=400, // ms the "focused" (boxes, flat) state holds before splitting
      SPREAD=.15,      // how far layers fan out from the centre in the split state
      GAP=28,          // px between neighbouring cards
      ANGLES=[0,11,21.58,30], // tilt of the centre card, 2nd, 3rd (and hidden 4th) cards
      FAN=1.5;         // how steeply the side cards drop along the fan's arc (1 = true circle)
document.querySelectorAll('.rad-stage').forEach(stage=>{
  const cards=[...stage.querySelectorAll('.rad-card')],n=cards.length;
  let cur=0,t1,t2,x0=null,fanned=!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches;
  cards.forEach(card=>{
    if(card.dataset.split)card.style.setProperty('--split',card.dataset.split); // per-card split size, e.g. data-split=".6"
    const ls=[...card.querySelectorAll('.rad-layer')];
    ls.forEach((l,i)=>{
      const [cx,cy,w,h,r=0]=l.dataset.l.split(',').map(Number),d=ls.length>1?i/(ls.length-1):1;
      Object.assign(l.style,{left:cx-w/2+'%',top:cy-h/2+'%',width:w+'%',height:h+'%',zIndex:i+1});
      l.style.setProperty('--r',r+'deg');
      l.style.setProperty('--dx',`calc(var(--cw)*${((cx-50)*SPREAD-d*8)/100})`);
      l.style.setProperty('--dy',`calc(var(--cw)*${((cy-50)*SPREAD-d*10)/100})`);
    });
  });
  const layout=()=>{
    const w=cards[0].offsetWidth,h=cards[0].offsetHeight,
      Y=(x,d)=>x*Math.tan(d*Math.PI/360)*FAN,
      box=(x,d)=>{const r=d*Math.PI/180,c=Math.cos(r),s=Math.sin(r),y=Y(x,d);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+(a*w*c-b*h*s)/2,y+(a*w*s+b*h*c)/2])},
      seg=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)},
      dist=(P,Q)=>Math.min(...[[P,Q],[Q,P]].flatMap(([A,B])=>A.flatMap(p=>B.map((q,i)=>seg(p,q,B[(i+1)%4])))));
    // place each card so its nearest edge is exactly GAP px from the previous card
    const x=[0];
    ANGLES.slice(1).forEach((d,k)=>{
      const P=box(x[k],ANGLES[k]);let lo=x[k],hi=x[k]+3*w;
      for(let j=0;j<40;j++){const m=(lo+hi)/2;dist(P,box(m,d))<GAP?lo=m:hi=m}
      x.push(hi);
    });
    cards.forEach((c,i)=>{
      let o=(i-cur+n)%n; if(o>n/2)o-=n;
      const a=Math.min(Math.abs(o),ANGLES.length-1),s=Math.sign(o);
      if(!fanned){c.style.transform='translate(0px,0px) rotate(0deg) scale(.94)';c.style.zIndex=10-a;c.style.opacity=Math.abs(o)>2?0:1;return;}
      c.style.transform=`translate(${s*x[a]}px,${Y(x[a],ANGLES[a])}px) rotate(${s*ANGLES[a]}deg)`;
      c.style.zIndex=10-a;c.style.opacity=Math.abs(o)>2?0:1;
    });
  };
  const place=()=>{
    layout();
    cards.forEach((c,i)=>{c.classList.toggle('is-active',i===cur);c.classList.remove('is-focus','is-split')});
    clearTimeout(t1);clearTimeout(t2);
    if(!fanned)return;
    t1=setTimeout(()=>{cards[cur].classList.add('is-focus');t2=setTimeout(()=>cards[cur].classList.add('is-split'),SPLIT_DELAY)},700);
  };
  const go=k=>{cur=(k+n)%n;place()};
  cards.forEach((c,i)=>c.addEventListener('click',()=>i!==cur&&go(i)));
  const btn=(sel,k)=>{const b=stage.querySelector(sel);b&&b.addEventListener('click',()=>go(cur+k))};
  btn('.rad-prev',-1);btn('.rad-next',1);
  stage.addEventListener('pointerdown',e=>x0=e.clientX);
  stage.addEventListener('pointerup',e=>{if(x0!==null&&Math.abs(e.clientX-x0)>40)go(cur+(e.clientX<x0?1:-1));x0=null});
  stage.tabIndex=0;stage.addEventListener('keydown',e=>{if(e.key=='ArrowRight')stage.querySelector('.rad-next').click();if(e.key=='ArrowLeft')stage.querySelector('.rad-prev').click()});
  window.addEventListener('resize',layout);
  go(+(stage.dataset.start||0));
  if(!fanned){
    new IntersectionObserver(e=>{if(!e[0].isIntersecting||fanned)return;fanned=true;
      cards.forEach((c,i)=>{let o=(i-cur+n)%n;if(o>n/2)o-=n;c.style.transitionDelay=(Math.abs(o)*110)+'ms';});
      place();setTimeout(()=>cards.forEach(c=>c.style.transitionDelay=''),1400);},{threshold:.55}).observe(stage);
    // fully out of view: stack the cards again so the fan replays next time
    new IntersectionObserver(e=>{if(e[0].isIntersecting||!fanned)return;fanned=false;place();},{threshold:0}).observe(stage);}
});
})();

;
/* RAD Layer – use-case cards: state + interactions.
   Elements carry data-tpl-* templates ({{name}} placeholders) that are filled
   from renderVals() whenever state changes. data-click / data-input name the
   handler to call. Animations are pure CSS (css/use-cases.css). */
(function () {
  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(patch) { Object.assign(this.state, patch); render(); }
  }

class Component extends DCLogic {
    constructor(p) { super(p); this.state = { rz: 'land', ar: 0, bk: 1, lo: 0, pos: 66, moved: false }; }
    renderVals() {
      const s = this.state;
      const RZ = {
        land:   { l: 84.5,  t: 106.5, w: 349, h: 215, label: '1280×800' },
        leader: { l: 52.5,  t: 160,   w: 413, h: 108, label: '970×250' },
        story:  { l: 167.5, t: 60,    w: 183, h: 308, label: '1080×1920' },
        square: { l: 153,   t: 108,   w: 212, h: 212, label: '1080×1080' }
      };
      const on = 'opacity:1;transform:scale(1)', off = 'opacity:0;transform:scale(.94)';
      const b = RZ[s.rz];
      const AR = [
        { name: 'Pink_Plant.png', r1: 'Botanical Gardens', f1: 'Poster', r2: "The Buzzing Bee's", f2: 'Banner', r3: 'Petal & Co', f3: 'Social' },
        { name: 'David_Bust.png', r1: 'tales.co', f1: 'Cover', r2: 'History Hour', f2: 'Social', r3: 'Museum Nights', f3: 'Poster' },
        { name: 'Sale_Banner.png', r1: 'Infolights', f1: 'Banner', r2: "Karen's Cafe", f2: 'Story', r3: 'Stationary + More', f3: 'Poster' }
      ];
      const a = AR[s.ar];
      const pv = (i) => s.ar === i ? 'opacity:1;transform:none' : 'opacity:0;transform:translateY(6px)';
      const KITS = [
        { logo: 'PAPER CO.', head: '#f25f5c', tag: '#6ec1f5', tagText: '#111', font: "Georgia, serif" },
        { logo: 'INFOLIGHTS', head: '#1a1aff', tag: '#f2c200', tagText: '#111', font: "'Plus Jakarta Sans', sans-serif" },
        { logo: "Karen's Cafe", head: '#c43ad9', tag: '#3b0a0a', tagText: '#fff', font: "Georgia, serif; font-style:italic" },
        { logo: 'STATIONARY + MORE', head: '#14a9a9', tag: '#000', tagText: '#fff', font: "'Courier New', monospace" }
      ];
      const k = KITS[s.bk];
      const sel = '#2f8cff', idle = '#3a3a3a';
      const pOn = 'border:1px solid #2f8cff;background:rgba(47,140,255,.12);color:#fff', pOff = 'border:1px solid #4a4a4a;background:#161616;color:#cfcfcf';
      return {
        motionClass: (this.props.motion ?? true) ? '' : 'paused',
        rzLabel: b.label,
        rzBoxS: 'left:' + b.l + 'px;top:' + b.t + 'px;width:' + b.w + 'px;height:' + b.h + 'px',
        rzLandS: s.rz === 'land' ? on : off, rzLeaderS: s.rz === 'leader' ? on : off,
        rzStoryS: s.rz === 'story' ? on : off, rzSquareS: s.rz === 'square' ? on : off,
        pickLand: () => this.setState({ rz: 'land' }), pickLeader: () => this.setState({ rz: 'leader' }),
        pickStory: () => this.setState({ rz: 'story' }), pickSquare: () => this.setState({ rz: 'square' }),
        arB0: s.ar === 0 ? sel : '#444', arB1: s.ar === 1 ? sel : '#444', arB2: s.ar === 2 ? sel : '#444',
        arP0: pv(0), arP1: pv(1), arP2: pv(2),
        arName: a.name, arRow1: a.r1, arFmt1: a.f1, arRow2: a.r2, arFmt2: a.f2, arRow3: a.r3, arFmt3: a.f3,
        pickPlant: () => this.setState({ ar: 0 }), pickDavid: () => this.setState({ ar: 1 }), pickSale: () => this.setState({ ar: 2 }),
        bcLogo: k.logo, bcHead: k.head, bcTag: k.tag, bcTagText: k.tagText, bcFont: k.font,
        bkB0: s.bk === 0 ? sel : idle, bkB1: s.bk === 1 ? sel : idle, bkB2: s.bk === 2 ? sel : idle, bkB3: s.bk === 3 ? sel : idle,
        pickK0: () => this.setState({ bk: 0 }), pickK1: () => this.setState({ bk: 1 }), pickK2: () => this.setState({ bk: 2 }), pickK3: () => this.setState({ bk: 3 }),
        loS0: s.lo === 0 ? 'opacity:1' : 'opacity:0', loS1: s.lo === 1 ? 'opacity:1' : 'opacity:0', loS2: s.lo === 2 ? 'opacity:1' : 'opacity:0',
        loS3: s.lo === 3 ? 'opacity:1' : 'opacity:0', loS4: s.lo === 4 ? 'opacity:1' : 'opacity:0',
        loP0: s.lo === 0 ? pOn : pOff, loP1: s.lo === 1 ? pOn : pOff, loP2: s.lo === 2 ? pOn : pOff, loP3: s.lo === 3 ? pOn : pOff, loP4: s.lo === 4 ? pOn : pOff,
        pickLo0: () => this.setState({ lo: 0 }), pickLo1: () => this.setState({ lo: 1 }), pickLo2: () => this.setState({ lo: 2 }),
        pickLo3: () => this.setState({ lo: 3 }), pickLo4: () => this.setState({ lo: 4 }),
        pos: s.pos,
        hintS: s.moved ? 'visibility:hidden' : '',
        onPos: (e) => this.setState({ pos: Number(e.target.value), moved: true })
      };
    }
  }
  

  const root = document.querySelector('.uc');
  if (!root) return;
  const comp = new Component({ motion: true });
  let vals = {};
  const fill = (tpl) => tpl.replace(/\{\{\s*(\w+)\s*\}\}/g, (m, k) => (vals[k] ?? ''));

  function render() {
    vals = comp.renderVals();
    root.querySelectorAll('[data-tpl-style]').forEach((el) => el.setAttribute('style', fill(el.dataset.tplStyle)));
    root.querySelectorAll('[data-tpl-text]').forEach((el) => { el.textContent = fill(el.dataset.tplText); });
    root.querySelectorAll('[data-tpl-value]').forEach((el) => { if (document.activeElement !== el) el.value = fill(el.dataset.tplValue); });
  }

  root.addEventListener('click', (e) => {
    const t = e.target.closest('[data-click]');
    if (t && vals[t.dataset.click]) vals[t.dataset.click](e);
  });
  root.addEventListener('input', (e) => {
    const t = e.target.closest('[data-input]');
    if (t && vals[t.dataset.input]) vals[t.dataset.input](e);
  });

  render();

  // fit the fixed-size card grid to the content box (4 columns on desktop, 2 on phones)
  const fitBox = root.querySelector('.uc-fit'), grid = root.querySelector('.uc-grid');
  function fit() { if (!fitBox || !grid) return; const dw = window.innerWidth < 768 ? 520 : 1062; grid.style.zoom = (fitBox.clientWidth / dw).toFixed(4); }
  fit(); window.addEventListener('resize', fit);
  // pause the card loops while the section is off screen
  if ('IntersectionObserver' in window) new IntersectionObserver((e) => root.classList.toggle('paused', !e[0].isIntersecting)).observe(root);
})();

;
/* RAD Layer page: behaviours for the sections built for this page. Each block checks its own elements first. */
(function () {
  var RL = window.RL;

  // ---------- scroll reveals ----------
  RL.reveal(document.querySelectorAll('.rl-curve, .rl-tower, .rl-fade, .rl-uc__grid, .uc-grid, .rl-cta, .rl-ft__brand'));
  RL.reveal(document.querySelectorAll('.rl-why__grid'), { rootMargin: '0px 0px -8% 0px', threshold: 0.2 });
  RL.reveal(document.querySelectorAll('.rl-tm, .rl-rise'), { rootMargin: '0px 0px -4% 0px', threshold: 0 });

  // ---------- why: points enter one after another as the block scrolls up; each line draws out from the poster side ----------
  [].forEach.call(document.querySelectorAll('.rl-why__grid'), function (grid) {
    var pts = [].slice.call(grid.querySelectorAll('.rl-why__col li'));
    if (!pts.length) return;
    var raf = null, order = [];
    function sortPts() { order = pts.slice().sort(function (a, b) { return a.getBoundingClientRect().top - b.getBoundingClientRect().top; }); }
    function paint() {
      raf = null;
      var vh = window.innerHeight, r = grid.getBoundingClientRect();
      // 0 when the block's top reaches 90% of the screen, 1 when its middle reaches 45%
      var g = RL.reduce ? 1 : Math.min(1, Math.max(0, (vh * .9 - r.top) / (vh * .45 + r.height / 2)));
      var n = order.length, span = .45, step = n > 1 ? (1 - span) / (n - 1) : 0;
      order.forEach(function (li, i) {
        var p = Math.min(1, Math.max(0, (g - i * step) / span));
        li.style.setProperty('--p', p.toFixed(3));
        li.style.setProperty('--t', Math.min(1, Math.max(0, (p - .15) / .6)).toFixed(3));
      });
    }
    function kick() { if (!raf) raf = requestAnimationFrame(paint); }
    sortPts();
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', function () { sortPts(); kick(); });
    paint();
  });

  // ---------- navigation: frosted once scrolled, hides on the way down, returns on the way up ----------
  [].forEach.call(document.querySelectorAll('[data-rl-nav]'), function (nav) {
    var last = window.scrollY, menu = nav.querySelector('.rl-nav__menu');
    function close() { nav.classList.remove('is-open'); if (menu) menu.setAttribute('aria-expanded', 'false'); }
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      nav.classList.toggle('is-scrolled', y > 8);
      if (!nav.classList.contains('is-open')) nav.classList.toggle('is-hidden', y > last && y > 120);
      if (Math.abs(y - last) > 4) close();
      last = y;
    }, { passive: true });
    if (menu) menu.addEventListener('click', function () {
      var open = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', open); menu.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    nav.classList.toggle('is-scrolled', window.scrollY > 8);
  });

  // ---------- footer wordmark: sized to span the content box exactly ----------
  [].forEach.call(document.querySelectorAll('.rl-ft__mark'), function (m) {
    function fit() {
      m.style.fontSize = '100px';
      var w = m.firstElementChild.getBoundingClientRect().width;
      if (w) m.style.fontSize = (100 * m.clientWidth / w).toFixed(2) + 'px';
    }
    fit();
    window.addEventListener('resize', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  });

  // ---------- retyped word inside a selection box ----------
  [].forEach.call(document.querySelectorAll('[data-rl-words]'), function (box) {
    var w = box.querySelector('.rl-sel__w'), words = box.getAttribute('data-rl-words').split('|');
    if (!w || words.length < 2 || RL.reduce) return;
    var i = 0, vis = true, timer;
    var HOLD = 2200, DEL = 55, TYPE = 95;
    function set(t) { w.textContent = t; }
    function hold() { box.classList.remove('rl-typing'); box.classList.add('rl-blink'); timer = setTimeout(del, HOLD); }
    function del() {
      if (!vis) { timer = setTimeout(del, 400); return; }
      box.classList.remove('rl-blink'); box.classList.add('rl-typing');
      var t = w.textContent;
      if (t.length) { set(t.slice(0, -1)); timer = setTimeout(del, DEL); }
      else { i = (i + 1) % words.length; timer = setTimeout(type, 260); }
    }
    function type() {
      var t = w.textContent, target = words[i];
      if (t.length < target.length) { set(target.slice(0, t.length + 1)); timer = setTimeout(type, TYPE); }
      else hold();
    }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(box);
    hold();
  });

  // ---------- testimonials carousel ----------
  [].forEach.call(document.querySelectorAll('.rl-tm'), function (root) {
    var vp = root.querySelector('.rl-tm__vp'), track = root.querySelector('.rl-tm__track');
    if (!vp || !track) return;
    var cards = [].slice.call(track.children), prev = root.querySelector('[data-rl-prev]'), next = root.querySelector('[data-rl-next]');
    var i = 0, mq = window.matchMedia('(min-width: 768px)');
    function per() { return mq.matches ? 2 : 1; }
    function max() { return Math.max(0, cards.length - per()); }
    function draw() {
      i = Math.min(Math.max(0, i), max());
      track.style.transform = 'translateX(' + (-i * cards[0].offsetWidth) + 'px)';
      if (prev) prev.disabled = i === 0;
      if (next) next.disabled = i === max();
      cards.forEach(function (c, k) { var on = k >= i && k < i + per(); c.setAttribute('aria-hidden', on ? 'false' : 'true'); c.inert = !on; });
    }
    if (prev) prev.addEventListener('click', function () { i--; draw(); });
    if (next) next.addEventListener('click', function () { i++; draw(); });
    var x0 = null;
    vp.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
    vp.addEventListener('pointerup', function (e) { if (x0 === null) return; var d = e.clientX - x0; x0 = null; if (Math.abs(d) > 40) { i += d < 0 ? 1 : -1; draw(); } });
    vp.addEventListener('pointercancel', function () { x0 = null; });
    window.addEventListener('resize', draw);
    draw();
  });

  // ---------- poster turns to face the cursor ----------
  [].forEach.call(document.querySelectorAll('[data-rl-tilt]'), function (img) {
    var base = { y: -20, x: 10 }, cur = { y: base.y, x: base.x }, tgt = { y: base.y, x: base.x }, raf = null, vis = false;
    function apply() { img.style.setProperty('--ry', cur.y.toFixed(2) + 'deg'); img.style.setProperty('--rx', cur.x.toFixed(2) + 'deg'); }
    apply();
    if (RL.reduce) return;
    function tick() {
      raf = null;
      cur.y += (tgt.y - cur.y) * 0.08; cur.x += (tgt.x - cur.x) * 0.08;
      apply();
      if (Math.abs(tgt.y - cur.y) > 0.02 || Math.abs(tgt.x - cur.x) > 0.02) raf = requestAnimationFrame(tick);
    }
    window.addEventListener('pointermove', function (e) {
      if (!vis || e.pointerType === 'touch') return;
      var nx = e.clientX / window.innerWidth * 2 - 1, ny = e.clientY / window.innerHeight * 2 - 1;
      // cursor on the left turns the poster to face left, and vice versa
      tgt.y = base.y + nx * 18; tgt.x = base.x - ny * 8;
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(img);
  });
})();
