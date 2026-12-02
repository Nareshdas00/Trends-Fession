/* ============ DATA ============
   Each item uses colour stops for the placeholder gradient.
   To use real photos, add  img:'images/name.jpg'  and it will override the gradient. */
const pal = [
  ['#c1121f', '#f4a340', '#3a0710'], ['#d6336c', '#f7b267', '#4a0d24'], ['#e8a317', '#fff1b8', '#7a4a00'],
  ['#1f7a5a', '#e9c46a', '#0b2e22'], ['#6a2c91', '#f2b5d4', '#2a0d3d'], ['#0f4c81', '#f0c987', '#08243f'],
  ['#e76f51', '#ffd6a5', '#6a1f10'], ['#8d0f3c', '#e5b869', '#2c0412']
];
const names = ['Maya Jewel-Tone Silk', 'Nila Jewel Silk', 'Devika Temple Weave', 'Noor Wedding Silk', 'Vasudha Brocade',
  'Aarunya Emerald Kanjivaram', 'Saanjh Maroon Banarasi', 'Padma Wedding Silk', 'Ruhani Temple Silk', 'Leela Courtyard Silk',
  'Kaveri Oxblood Drape', 'Tara Peacock Paithani', 'Prerna Festive Silk', 'Meera Zari Tissue'];
const prices = [23700, 17900, 24200, 19600, 22400, 18900, 24500, 26800, 15400, 18600, 21200, 25600, 14800, 12800];

const bg = (c, img) => img ? `background-image:url(${img})` : `--a:${c[0]};--b:${c[1]};--c:${c[2]}`;
const inr = n => '₹' + n.toLocaleString('en-IN');
const col = i => pal[i % pal.length];

const moods = ['Wedding Edit', 'Kanjivaram Icons', 'Banarasi Heirlooms', 'Festive Radiance', 'Zari Signatures', 'Everyday Grace'];
const occasions = ['Wedding', 'Festive', 'Office', 'Party', 'Temple', 'Brunch', 'Gifting', 'Reception'];
const stories = [
  { t: 'The Wedding Edit', x: 'Worth your ancestors', c: 0 },
  { t: 'Heritage Weaves', x: 'Woven silks, in motion', c: 3 },
  { t: 'The New Drape', x: 'Pre-stitched, reimagined', c: 4 },
  { t: 'Prestige Atelier', x: 'Couture, one of a kind', c: 7 }
];
const spot = [
  { n: 'Rosé Embroidered', p: 21600, c: ['#e9a2b5', '#fbe3e8', '#a84a63'], d: 'A sheer rosé net scattered with tonal floral embroidery and a slim zari edge. Worn over a fitted sequin blouse, it is made for evenings that begin late.' },
  { n: 'Crimson Zari Net', p: 24900, c: ['#a50f2d', '#f2a65a', '#3a0710'], d: 'Deep crimson net with a hand-finished zari border that catches candlelight.' },
  { n: 'Champagne Tissue', p: 19800, c: ['#e8d3a6', '#fff7e0', '#a8843c'], d: 'Featherlight tissue in champagne gold — minimal, luminous, endlessly draped.' }
];
const swatchList = [['Sand', '#e5d4a8'], ['Rose', '#f0a3b6'], ['Wine', '#8d0f2a']];

/* ============ RENDER HELPERS ============ */
const $ = s => document.querySelector(s);
const slide = h => `<div class="swiper-slide">${h}</div>`;

function productCard(i, opts = {}) {
  const c = col(i + 1);
  return slide(`
    <div class="card-p">
      ${i % 3 === 0 ? '<span class="badge-b">BESTSELLER</span>' : ''}
      <button class="heart" aria-label="wishlist"><i class="bi bi-heart"></i></button>
      <div class="img ph" style="${bg(c)}"></div>
      <button class="quick" data-add>QUICK ADD</button>
      <div class="meta">
        <div class="st">★★★★★ <span class="text-muted">4.${5 + i % 4}</span></div>
        <h6>${names[i % names.length]}</h6>
        <div class="pr">${inr(prices[i % prices.length])}<s>${inr(Math.round(prices[i % prices.length] * 1.2))}</s></div>
        ${opts.mini ? '<button class="add-mini" data-add>ADD TO CART</button>' : ''}
      </div>
    </div>`);
}
function rowCard(i) {
  return slide(`
    <div class="row-card">
      <div class="th ph" style="${bg(col(i + 2))}"></div>
      <div><h6>${names[i % names.length]}</h6>
        <div class="sz"><span>S</span><span class="on">M</span><span>L</span><span>XL</span></div>
        <b>${inr(prices[i % prices.length])}</b></div>
      <button class="go" data-add><i class="bi bi-bag"></i></button>
    </div>`);
}

/* ============ BUILD SECTIONS ============ */
// $('#moodWrap').innerHTML = moods.map((m, i) =>
//   slide(`<a href="#" class="mood"><div class="arch ph" style="${bg(col(i))}"></div><span>${m}</span></a>`)).join('');

// $('#coverWrap').innerHTML = names.slice(0, 8).map((n, i) =>
//   slide(`<div class="ph" style="${bg(col(i + 3))};position:absolute;inset:0"></div>
//          <div class="cv-cap"><b>${n}</b>${inr(prices[i])}</div>`)).join('');

// $('#bestWrap').innerHTML = names.map((_, i) => productCard(i)).join('');
// $('#bridalWrap').innerHTML = names.slice(0, 8).map((_, i) => productCard(i + 4, { mini: true })).join('');
// $('#trendWrap').innerHTML = names.slice(0, 7).map((_, i) => rowCard(i)).join('');
// $('#seasonWrap').innerHTML = names.slice(7).concat(names.slice(0, 3)).map((_, i) => rowCard(i + 7)).join('');

// $('#spotWrap').innerHTML = spot.map(s => slide(`<div class="spot-img ph" style="--a:${s.c[0]};--b:${s.c[1]};--c:${s.c[2]}"></div>`)).join('');
// $('#thumbs').innerHTML = spot.map((s, i) => `<button class="ph ${i ? '' : 'on'}" data-i="${i}" style="--a:${s.c[0]};--b:${s.c[1]};--c:${s.c[2]}"></button>`).join('');
// $('#swatches').innerHTML = swatchList.map((s, i) => `<button class="${i === 1 ? 'on' : ''}" data-n="${s[0]}" style="background:${s[1]}"></button>`).join('');

// $('#occGrid').innerHTML = occasions.map((o, i) =>
//   `<div class="col-6 col-md-3 reveal"><a href="#" class="occ d-block"><div class="ph" style="${bg(col(i + 5))}"></div><span>${o}</span></a></div>`).join('');

// $('#stripWrap').innerHTML = Array.from({ length: 8 }, (_, i) =>
//   slide(`<div class="ph h-100" style="${bg(col(i))}"></div>`)).join('');

/* ============ SWIPERS ============ */
// new Swiper('.heroSwiper', {
//   effect: 'fade', loop: true, speed: 1200,
//   autoplay: { delay: 5500, disableOnInteraction: false },
//   pagination: { el: '.heroSwiper .swiper-pagination', clickable: true }
// });

// new Swiper('.moodSwiper', {
//   slidesPerView: 2.2, spaceBetween: 18, freeMode: true,
//   breakpoints: { 576: { slidesPerView: 3.2 }, 768: { slidesPerView: 4.2 }, 1200: { slidesPerView: 6, freeMode: false } }
// });

// new Swiper('.coverSwiper', {
//   effect: 'coverflow', grabCursor: true, centeredSlides: true, slidesPerView: 'auto', loop: true,
//   autoplay: { delay: 2600, disableOnInteraction: false },
//   coverflowEffect: { rotate: 38, stretch: 0, depth: 140, modifier: 1, slideShadows: false }
// });

new Swiper('.bestSwiper', {
  slidesPerView: 'auto', spaceBetween: 20,
  navigation: { prevEl: '.bs-prev', nextEl: '.bs-next' }
});

new Swiper('.bridalSwiper', { slidesPerView: 'auto', spaceBetween: 16, freeMode: true });
document.querySelectorAll('.rowSwiper').forEach(el => new Swiper(el, { slidesPerView: 'auto', spaceBetween: 24, freeMode: true }));
new Swiper('.stripSwiper', { slidesPerView: 'auto', spaceBetween: 10, freeMode: true });

const spotSwiper = new Swiper('.spotSwiper', {
  loop: false, navigation: { nextEl: '.spotSwiper .swiper-button-next', prevEl: '.spotSwiper .swiper-button-prev' }
});

/* ============ INTERACTIONS ============ */
// spotlight: thumbs + swiper stay in sync, text updates
function setSpot(i) {
  const s = spot[i];
  $('#spName').textContent = s.n; $('#spPrice').textContent = inr(s.p); $('#spDesc').textContent = s.d;
  document.querySelectorAll('#thumbs button').forEach((b, k) => b.classList.toggle('on', k === i));
}
spotSwiper.on('slideChange', () => setSpot(spotSwiper.activeIndex));
$('#thumbs').addEventListener('click', e => {
  const b = e.target.closest('button'); if (b) spotSwiper.slideTo(+b.dataset.i);
});

// size + colour pickers
$('#sizes').addEventListener('click', e => {
  if (e.target.tagName !== 'BUTTON') return;
  document.querySelectorAll('#sizes button').forEach(b => b.classList.remove('on')); e.target.classList.add('on');
});
$('#swatches').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  document.querySelectorAll('#swatches button').forEach(x => x.classList.remove('on'));
  b.classList.add('on'); $('#colorName').textContent = b.dataset.n;
});

// cart count + wishlist hearts (delegated, works for every slider)
let cart = 0;
document.addEventListener('click', e => {
  if (e.target.closest('[data-add], #addCart')) {
    $('#cartCount').textContent = ++cart;
    const c = $('#cartCount'); c.animate([{ transform: 'scale(1.8)' }, { transform: 'scale(1)' }], 300);
  }
  const h = e.target.closest('.heart');
  if (h) { h.classList.toggle('on'); h.querySelector('i').className = h.classList.contains('on') ? 'bi bi-heart-fill text-danger' : 'bi bi-heart'; }
});

// story tabs
document.querySelectorAll('#storyTabs .chip').forEach(ch => ch.addEventListener('click', () => {
  document.querySelectorAll('#storyTabs .chip').forEach(x => x.classList.remove('on')); ch.classList.add('on');
  const s = stories[+ch.dataset.i], c = col(s.c), hero = $('#storyHero');
  hero.style.setProperty('--a', c[0]); hero.style.setProperty('--b', c[1]); hero.style.setProperty('--c', c[2]);
  $('#storyTitle').textContent = s.x; $('#storyText').textContent = s.t;
}));

// sticky header
const hd = $('#siteHeader');
addEventListener('scroll', () => hd.classList.toggle('stuck', scrollY > 80), { passive: true });

// scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
document.querySelectorAll('.reveal, .section .sec-title, .row-title').forEach(el => { el.classList.add('reveal'); io.observe(el); });




// carve slider

/* ============ CONFIG carve slider ============ */
/* ============ CONFIG ============ */
const products = [
  { name:"Aurora Banarasi",   tag:"Silk",    img:"image/slide/slide-1.png", grad:["#7a1230","#c8893a"] },
  { name:"Kanjivaram Royal",  tag:"Pure Silk",img:"image/slide/slide-2.png", grad:["#8c1c2c","#e0b25a"] },
  { name:"Maroon Zari",       tag:"Zari",    img:"image/slide/slide-3.png", grad:["#4b0c1c","#b8742b"] },
  { name:"Emerald Festive",   tag:"Festive", img:"image/slide/slide-4.png", grad:["#14604a","#d9b86a"] },
  { name:"Rani Pink Silk",    tag:"New",     img:"image/slide/slide-5.png", grad:["#c2185b","#f4b6c8"] },
  { name:"Crimson Bridal",    tag:"Bridal",  img:"image/slide/slide-6.png", grad:["#9b111e","#e7c27d"] },
  { name:"Saffron Tissue",    tag:"Tissue",  img:"image/slide/slide-7.png", grad:["#d97706","#fde3a7"] },
  { name:"Midnight Gold",     tag:"Premium", img:"image/slide/slide-8.png", grad:["#1e1b4b","#d4a24c"] },
];
/* products[i].img e apnar image URL boshan, jemon: "images/saree1.jpg" */

const REPEAT = 2;            // total cards = products * REPEAT (arc fill korar jonno)
const ROUNDNESS = 1.9;       // boro number = arc kom round (flat). 0.8 = onek round, 2.5 = prai sojha
const SPACING = 235;         // duita card-er majher duroto (px)
const SPEED = 7;             // degrees-er base speed (auto loop speed)
let STEP_DEG = 13, FADE_START = 62, FADE_END = 92;

/* ============ BUILD ============ */
const stage = document.getElementById('arcStage');
const cards = [];
const list = [];
for(let r=0;r<REPEAT;r++) products.forEach(p=>list.push(p));
const N = list.length;
let TOTAL = N * STEP_DEG;     // full cycle angle (must be > 2*FADE_END for seamless)

list.forEach(p=>{
  const el = document.createElement('div');
  el.className = 'arc-card';
  el.style.backgroundImage = p.img
    ? `url('${p.img}')`
    : `linear-gradient(160deg, ${p.grad[0]}, ${p.grad[1]})`;
  el.innerHTML = `<div class="meta"><h6>${p.name}</h6><span>${p.tag}</span></div>`;
  stage.appendChild(el);
  cards.push(el);
});

/* ============ ARC LOGIC ============ */
let R = 1000;
function setRadius(){
  R = Math.max(900, window.innerWidth * ROUNDNESS);
  // radius onujayi angle gulo auto hisab hobe, jate card-er duroto ek thake
  STEP_DEG = (SPACING / R) * 180 / Math.PI;
  TOTAL = N * STEP_DEG;
  const halfVisible = Math.asin(Math.min(1, (window.innerWidth/2) / R)) * 180 / Math.PI;
  FADE_START = halfVisible * 0.8;
  FADE_END = halfVisible * 1.3;
  // rotation center card-er niche R distance e -> card gulo arc-e boshe
  cards.forEach(c => c.style.transformOrigin = `50% ${R}px`);
}
setRadius();
window.addEventListener('resize', setRadius);

let offset = 0, last = performance.now(), paused = false;

function frame(now){
  const dt = Math.min(0.05, (now - last)/1000);
  last = now;
  // speed screen-e ek rakhar jonno radius diye scale kora
  if(!paused) offset = (offset + SPEED*(1000/R)*dt) % TOTAL;

  for(let i=0;i<N;i++){
    // wrap angle into [-TOTAL/2, TOTAL/2) => seamless infinite loop
    let a = ((i*STEP_DEG - offset) % TOTAL + TOTAL) % TOTAL;
    if(a > TOTAL/2) a -= TOTAL;

    const abs = Math.abs(a);
    let op = 1;
    if(abs > FADE_START) op = Math.max(0, 1 - (abs-FADE_START)/(FADE_END-FADE_START));

    const el = cards[i];
    el.style.transform = `rotate(${a}deg)`;
    el.style.opacity = op;
    el.style.zIndex = 1000 - Math.round(abs*5);
    el.style.visibility = op === 0 ? 'hidden' : 'visible';
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* hover korle pause, chhere dile abar cholbe */
stage.addEventListener('mouseenter', ()=> paused = true);
stage.addEventListener('mouseleave', ()=> paused = false);



// product slider js best seller 



(function () {

    /* 1) Heart icon */
    const HEART = `
        <svg viewBox="0 0 24 24">
            <path d="M12 20s-7.5-4.6-9.6-9.2C.8 7.3 2.6 3.5 6.3 3.5c2 0 3.5 1.1 4.2 2.4h3c.7-1.3 2.2-2.4 4.2-2.4 3.7 0 5.5 3.8 3.9 7.3C19.5 15.4 12 20 12 20z"/>
        </svg>
    `;

    const addHearts = root => {
        root.querySelectorAll('.wish:empty').forEach(b => {
            b.innerHTML = HEART;
        });
    };

    /* 2) Duplicate slides */
    const fillSlides = wrap => {
        const originals = Array.from(wrap.children);

        if (!originals.length) return;

        while (wrap.children.length < 12) {
            originals.forEach(n => {
                wrap.appendChild(n.cloneNode(true));
            });
        }
    };

    /* 3) Wishlist toggle */
    document.addEventListener('click', e => {
        const w = e.target.closest('.wish');

        if (!w) return;

        e.preventDefault();
        e.stopPropagation();

        w.classList.toggle('on');
    });

    /* 4) Continuous marquee slider */
    const marquee = (selector, reverse) => {

        const el = document.querySelector(selector);

        if (!el) return;

        const wrap = el.querySelector('.swiper-wrapper');

        if (!wrap) return;

        addHearts(wrap);
        fillSlides(wrap);

        const s = new Swiper(el, {

            slidesPerView: 'auto',
            spaceBetween: 20,

            loop: true,
            loopAdditionalSlides: 10,

            speed: 9000,

            allowTouchMove: false,

            autoplay: {
                delay: 0,
                disableOnInteraction: false,
                reverseDirection: reverse
            }

        });

        /* Mouse hover = STOP */
        el.addEventListener('mouseenter', function () {
            s.autoplay.stop();
        });

        /* Mouse leave = RESUME */
        el.addEventListener('mouseleave', function () {
            s.autoplay.start();
        });

    };

    /* Right → Left */
    marquee('.row1', false);

    /* Left → Right */
    marquee('.row2', true);

})();



// dark product slider js 
(function () {

  const darkProductSliderEl = document.querySelector('.dark_product_slider');
  const darkProductWrapper  = document.getElementById('darkProductWrapper');
  if (!darkProductSliderEl || !darkProductWrapper) return;

  /* 1) Heart icon auto boshbe */
  const darkProductHeartIcon = `<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-9.6-9.2C.8 7.3 2.6 3.5 6.3 3.5c2 0 3.5 1.1 4.2 2.4h3c.7-1.3 2.2-2.4 4.2-2.4 3.7 0 5.5 3.8 3.9 7.3C19.5 15.4 12 20 12 20z"/></svg>`;
  darkProductWrapper.querySelectorAll('.dark_product_wish:empty')
    .forEach(btn => btn.innerHTML = darkProductHeartIcon);

  /* 2) Card kom thakle auto duplicate, jate loop-e gap na dekhay */
  const darkProductOriginals = Array.from(darkProductWrapper.children);
  while (darkProductWrapper.children.length < 12) {
    darkProductOriginals.forEach(slide => darkProductWrapper.appendChild(slide.cloneNode(true)));
  }

  /* 3) Wishlist + Add to Cart click */
  document.addEventListener('click', function (e) {
    const wishBtn = e.target.closest('.dark_product_wish');
    if (wishBtn) {
      e.preventDefault();
      wishBtn.classList.toggle('on');
      return;
    }
    const cartBtn = e.target.closest('.dark_product_cart_btn');
    if (cartBtn) {
      cartBtn.classList.add('added');
      cartBtn.textContent = 'Added ✓';
      setTimeout(() => {
        cartBtn.classList.remove('added');
        cartBtn.textContent = 'Add to Cart';
      }, 1400);
    }
  });

  /* 4) Slider: right → left, auto, continuous */
  const darkProductSwiper = new Swiper(darkProductSliderEl, {
    slidesPerView: 'auto',
    spaceBetween: 20,
    loop: true,
    loopAdditionalSlides: 10,
    speed: 9000,                 // boro number = dhire cholbe
    allowTouchMove: false,
    autoplay: {
      delay: 0,
      disableOnInteraction: false,
      reverseDirection: false    // false = right → left
    }
  });

  /* 5) Mouse hover korle pause, sore gele abar slide */
  darkProductSliderEl.addEventListener('mouseenter', function () {
    darkProductSwiper.setTranslate(darkProductSwiper.getTranslate());
    darkProductSwiper.wrapperEl.style.transitionDuration = '0ms';
    darkProductSwiper.autoplay.stop();
  });
  darkProductSliderEl.addEventListener('mouseleave', function () {
    darkProductSwiper.autoplay.start();
  });

})();




// row product slider js
 (function () {

      const rowCardIcon = `<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`;

      /* Ekta marquee slider banano: icon boshano + card duplicate + Swiper + hover pause */
      function rowCardMarquee(sliderEl, wrapperEl, goLeftToRight) {
        if (!sliderEl || !wrapperEl) return null;

        wrapperEl.querySelectorAll('.rowcard_cart:empty')
          .forEach(btn => btn.innerHTML = rowCardIcon);

        const originals = Array.from(wrapperEl.children);
        while (wrapperEl.children.length < 12) {
          originals.forEach(slide => wrapperEl.appendChild(slide.cloneNode(true)));
        }

        const swiper = new Swiper(sliderEl, {
          slidesPerView: 'auto',
          spaceBetween: 16,
          loop: true,
          loopAdditionalSlides: 10,
          speed: 10000,                         // boro number = dhire cholbe
          allowTouchMove: false,
          autoplay: {
            delay: 0,
            disableOnInteraction: false,
            reverseDirection: goLeftToRight     // true = left→right, false = right→left
          }
        });

        sliderEl.addEventListener('mouseenter', function () {
          swiper.setTranslate(swiper.getTranslate());
          swiper.wrapperEl.style.transitionDuration = '0ms';
          swiper.autoplay.stop();
        });
        sliderEl.addEventListener('mouseleave', function () {
          swiper.autoplay.start();
        });

        return swiper;
      }

      /* Slider 1: Left → Right */
      const trendSliderEl = document.querySelector('.trend_slider');
      const trendWrapperEl = document.getElementById('trendWrapper');
      const trendSwiper = rowCardMarquee(trendSliderEl, trendWrapperEl, true);

      /* Slider 2: Right → Left */
      const seasonSliderEl = document.querySelector('.season_slider');
      const seasonWrapperEl = document.getElementById('seasonWrapper');
      const seasonSwiper = rowCardMarquee(seasonSliderEl, seasonWrapperEl, false);

      /* Quantity (− / +) ar Add to cart click */
      document.addEventListener('click', function (e) {
        const qtyBtn = e.target.closest('.rowcard_qty_btn');
        if (qtyBtn) {
          const valEl = qtyBtn.parentElement.querySelector('.rowcard_qty_val');
          const next = parseInt(valEl.textContent, 10) + parseInt(qtyBtn.dataset.step, 10);
          valEl.textContent = Math.max(1, next);
          return;
        }
        const cartBtn = e.target.closest('.rowcard_cart');
        if (cartBtn) {
          cartBtn.classList.add('added');
          setTimeout(() => cartBtn.classList.remove('added'), 1200);
        }
      });

    })();


    // letest trend js
    (function () {

  const latestSwiperEl = document.querySelector('.latest_swiper');
  const latestInfos    = Array.from(document.querySelectorAll('.latest_info'));
  const latestCurrent  = document.querySelector('.latest_current');
  const latestTotal    = document.querySelector('.latest_total');
  if (!latestSwiperEl) return;

  const latestPad = function (n) { return String(n).padStart(2, '0'); };

  /* Cards effect Swiper */
  const latestSwiper = new Swiper(latestSwiperEl, {
    effect: 'cards',
    grabCursor: true,
    rewind: true,                      // shesh slide-er por abar prothom-e
    speed: 800,
    cardsEffect: {
      perSlideOffset: 9,               // pechoner card koto dure
      perSlideRotate: 3,               // pechoner card koto degree ghure
      rotate: true,
      slideShadows: true
    },
    autoplay: {
      delay: 3500,
      disableOnInteraction: false,
      pauseOnMouseEnter: true          // hover korle pause, sore gele abar slide
    }
  });

  latestTotal.textContent = latestPad(latestSwiper.slides.length);

  /* Slide bodlale right-er info + counter bodlabe */
  const latestSync = function () {
    const i = latestSwiper.activeIndex;
    latestInfos.forEach(function (el, idx) { el.classList.toggle('active', idx === i); });
    latestCurrent.textContent = latestPad(i + 1);
  };
  latestSwiper.on('slideChange', latestSync);
  latestSync();

  /* Prev / Next */
  document.querySelector('.latest_prev').addEventListener('click', function () { latestSwiper.slidePrev(); });
  document.querySelector('.latest_next').addEventListener('click', function () { latestSwiper.slideNext(); });

})();



// birdel collection js

document.addEventListener("DOMContentLoaded", function () {

    const bridalHero = document.querySelector(".bridal-hero");

    const bridalImages = [
        "image/birdal/1.png",
        "image/birdal/2.png",
        "image/birdal/3.png"
    ];

    let currentIndex = 0;

    // Preload images
    bridalImages.forEach(function (src) {
        const img = new Image();
        img.src = src;
    });

    // Initial background
    bridalHero.style.backgroundImage =
        `url('${bridalImages[currentIndex]}')`;

    // Automatically change image every 3 seconds
    setInterval(function () {

        currentIndex = (currentIndex + 1) % bridalImages.length;

        bridalHero.style.backgroundImage =
            `url('${bridalImages[currentIndex]}')`;

    }, 3000);

});


// product slider js
(function () {
  var $  = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  var thumbs   = $$('#thumbs button');
  var swatches = $$('#swatches button');
  var sizes    = $$('#sizes button');

  /* 1) Product image slider */
  var spotSwiper = new Swiper('.spotSwiper', {
    loop: true,
    speed: 800,
    grabCursor: true,
    navigation: { nextEl: '.spotSwiper .swiper-button-next', prevEl: '.spotSwiper .swiper-button-prev' },
    autoplay: { delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }
  });

  /* 2) Slide bodlale: thumb + colour + naam/daam/description sync */
  function sync() {
    var i = spotSwiper.realIndex;
    thumbs.forEach(function (t, n) { t.classList.toggle('on', n === i); });

    var slide = spotSwiper.slides[spotSwiper.activeIndex];
    if (slide) {
      var d = slide.dataset;
      if (d.name)  $('#spName').textContent  = d.name;
      if (d.price) $('#spPrice').textContent = d.price;
      if (d.desc)  $('#spDesc').textContent  = d.desc;
      if (d.color) {
        $('#colorName').textContent = d.color;
        swatches.forEach(function (s) { s.classList.toggle('on', s.dataset.n === d.color); });
      }
    }
  }
  spotSwiper.on('slideChange', sync);
  sync();

  /* 3) Thumb click => oi slide-e jao */
  thumbs.forEach(function (t) {
    t.addEventListener('click', function () {
      spotSwiper.slideToLoop(parseInt(t.dataset.i, 10), 800);
      spotSwiper.autoplay.start();
    });
  });

  /* 4) Colour swatch click => oi look-er slide-e jao */
  swatches.forEach(function (s) {
    s.addEventListener('click', function () {
      spotSwiper.slideToLoop(parseInt(s.dataset.slide, 10), 800);
    });
  });

  /* 5) Size select */
  sizes.forEach(function (b) {
    b.addEventListener('click', function () {
      sizes.forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
    });
  });

  /* 6) Add to cart (header-e #cartCount thakle shetao barbe) */
  var addBtn = $('#addCart');
  addBtn.addEventListener('click', function () {
    var label = addBtn.querySelector('span');
    label.textContent = 'Added ✓';
    var c = document.getElementById('cartCount');
    if (c) c.textContent = (parseInt(c.textContent, 10) || 0) + 1;
    setTimeout(function () { label.textContent = 'Add to cart'; }, 1400);
  });
})();


// banner slider js 3d effect
 (function () {
      var banner = document.getElementById('banner');
      var vid = document.getElementById('vid');
      var copy = document.getElementById('copy');
      var bar = document.getElementById('bar');
      var SRC = vid.dataset.src;

      var FPS = 24;          // video-r fps (frame snap-er jonno)
      var STIFFNESS = 9;     // boro = druto follow kore, choto = beshi "buttery"/dhire
      var duration = 0, target = 0, current = 0, progress = 0;
      var running = false, last = 0;

      var clamp = function (v) { return Math.min(1, Math.max(0, v)); };

      /* ---- motion kom chaile: normal loop video ---- */
      if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) {
        banner.style.height = '100vh';
        vid.src = SRC; vid.loop = true; vid.autoplay = true;
        return;
      }

      /* ---- 1) puro video blob hishebe memory-te: seek instant, range-request stall nei ---- */
      fetch(SRC)
        .then(function (r) { if (!r.ok) throw 0; return r.blob(); })
        .then(function (b) { vid.src = URL.createObjectURL(b); })
        .catch(function () { vid.src = SRC; });   /* fallback: normal load */

      /* ---- 2) metadata ashle first frame prime (iOS/Safari-r jonno) ---- */
      vid.addEventListener('loadedmetadata', function () {
        duration = vid.duration || 0;
        measure();
      });
      vid.addEventListener('loadeddata', function () {
        var p = vid.play();
        if (p && p.then) p.then(function () { vid.pause(); kick(); }).catch(function () { kick(); });
      });

      /* ---- 3) scroll => target time ---- */
      function measure() {
        var rect = banner.getBoundingClientRect();
        var scrollable = banner.offsetHeight - window.innerHeight;
        progress = clamp(-rect.top / scrollable);       // 0 -> 1
        target = progress * duration;
        kick();
      }

      /* loop shudhu dorkar hole chole (idle-e CPU/battery kharap hoy na) */
      function kick() {
        if (running) return;
        running = true;
        last = performance.now();
        requestAnimationFrame(tick);
      }

      function tick(now) {
        var dt = Math.min(0.05, (now - last) / 1000);
        last = now;

        /* frame-rate independent smoothing (60Hz / 120Hz-e ek-i rokom) */
        var k = 1 - Math.exp(-dt * STIFFNESS);
        current += (target - current) * k;
        if (Math.abs(target - current) < 1 / (FPS * 6)) current = target;

        /* frame-er sathe snap + seek chole thakle notun seek pathabo na (stutter kome) */
        var t = Math.min(Math.round(current * FPS) / FPS, Math.max(0, duration - 0.01));
        var off = Math.abs(vid.currentTime - t);
        if (duration && !vid.seeking && off >= 0.5 / FPS) vid.currentTime = t;

        /* headline fade + progress line (smooth value diye) */
        var sp = duration ? current / duration : 0;
        var o = 1 - clamp(sp / 0.18);
        copy.style.setProperty('--o', o.toFixed(3));
        copy.style.setProperty('--y', (-40 * (1 - o)).toFixed(1) + 'px');
        bar.style.transform = 'scaleX(' + sp.toFixed(4) + ')';

        if (current !== target || vid.seeking || off >= 0.5 / FPS) {
          requestAnimationFrame(tick);
        } else {
          running = false;
        }
      }

      window.addEventListener('scroll', measure, { passive: true });
      window.addEventListener('resize', measure);
    })();





    //  ====================== PRELOADER JAVASCRIPT ====================== 
    (function () {

      /* ---------- settings ---------- */
      var HOLD_MS = 1900;   // kapor minimum koto ms thakbe (page load hole-o)
      var EXIT_MS = 1500;   // kapor soranor somoy
      var SHOW_ONCE = false;  // true dile ek session-e shudhu prothombar

      var pl = document.getElementById('preloader');
      var fabric = document.getElementById('plFabric');
      var border = document.getElementById('plBorder');
      var pull = document.getElementById('plPull');
      var W = innerWidth, H = innerHeight;
      var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

      try { if (SHOW_ONCE && sessionStorage.getItem('pl2Seen')) { pl.remove(); ready(); return; } } catch (e) { }

      window.addEventListener('resize', function () { W = innerWidth; H = innerHeight; });

      /* ---------- real page load + minimum hold ---------- */
      var loaded = document.readyState === 'complete';
      if (!loaded) window.addEventListener('load', function () { loaded = true; });
      var t0 = performance.now();

      (function wait() {
        if (loaded && performance.now() - t0 >= (reduce ? 400 : HOLD_MS)) { exit(); return; }
        requestAnimationFrame(wait);
      })();

      /* ---------- kapor-er wavy edge ---------- */
      var easeInOut = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

      function draw(p, sec) {
        if (p <= 0) { fabric.style.clipPath = 'none'; border.style.display = 'none'; return; }

        var M = 160;                       // edge screen-er baire theke shuru/shesh hobe
        var S = W * 0.26;                  // tirjok: nicher dik age sore (reference-er moto)
        var B = Math.max(18, Math.min(38, W * 0.022));   // sona-li border-er width
        var amp = Math.min(95, W * 0.065);   // dheu-er uchchota
        var step = Math.max(10, Math.round(H / 80));

        var fPts = ['0px ' + (-step) + 'px'];
        var back = [];
        for (var y = -step; y <= H + step; y += step) {
          var x = (W + 2 * M + S) * (1 - p) - M - S * (y / H);
          x += amp * (Math.sin(y * 0.011 + sec * 3.2) * 0.55
            + Math.sin(y * 0.026 - sec * 2.1 + 1.3) * 0.30
            + Math.sin(y * 0.052 + sec * 4.0) * 0.15);
          fPts.push((x - B).toFixed(1) + 'px ' + y + 'px');
          back.push((x).toFixed(1) + 'px ' + y + 'px');
        }
        fPts.push('0px ' + (H + step) + 'px');

        /* border = (x-B) theke x porjonto patla patti */
        var bPts = fPts.slice(1, fPts.length - 1).concat(back.reverse());

        fabric.style.clipPath = 'polygon(' + fPts.join(',') + ')';
        border.style.display = 'block';
        border.style.clipPath = 'polygon(' + bPts.join(',') + ')';

        /* kapor tane niye jaoar feel */
        pull.style.transform = 'translateX(' + (-p * W * 0.2).toFixed(1) + 'px)';
      }

      /* ---------- exit ---------- */
      function exit() {
        try { sessionStorage.setItem('pl2Seen', '1'); } catch (e) { }
        pl.classList.add('is-leaving');

        if (reduce) {                                  // motion kom: shudhu fade
          pl.style.transition = 'opacity .5s'; pl.style.opacity = '0';
          setTimeout(function () { pl.remove(); }, 520); ready(); return;
        }

        var start = performance.now(), readyFired = false;
        (function step(now) {
          var k = Math.min(1, (now - start) / EXIT_MS);
          draw(easeInOut(k), (now - start) / 1000);
          if (!readyFired && k > 0.45) { readyFired = true; ready(); }   // website-er text aadhai shorle uthbe
          if (k < 1) requestAnimationFrame(step);
          else pl.remove();
        })(start);
      }

      function ready() {
        document.body.classList.remove('is-loading');
        document.body.classList.add('is-ready');
        document.dispatchEvent(new CustomEvent('preloader:done'));
      }

    })();