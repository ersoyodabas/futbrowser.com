<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

// Ana sayfa sahnesi (hareketli SVG, "video" gibi döngü): bir FC 27 yayıncısının odası, ultra geniş monitör ve FutBrowser'ın
// açılışı. Kamera omuz üstünden ekrana yaklaşır: Dock'tan uygulama açılır → Google ile giriş → 15 Web App hesabı ızgarada →
// "Tüm hesaplara giriş yap" → hesaplar sırayla kadro ekranına geçer → bir hesap büyütülür, oyuncu transfer pazarında listelenir
// → kamera geri çekilir. Tamamen özgün çizim: EA/FC logosu, gerçek oyuncu görseli ya da yayın platformu logosu kullanılmaz.
// Animasyon Web Animations API ile yapılır (tek zaman çizelgesi, T ms); ekran dışındayken durur, "hareketi azalt" tercihinde
// sahnenin son hâli (giriş yapılmış ızgara) sabit gösterilir.
const { t } = useI18n();

const T = 24000; // döngü süresi (ms)
const root = ref(null);

// --- Ekran (monitör içi) koordinatları: 700 × 300 -----------------------------------------------------------------------
const COLORS = ['#3b5bdb', '#d9480f', '#2b8a3e', '#a61e4d', '#0b7285', '#9c36b5', '#5f3dc4', '#8a6d1d', '#7048e8', '#1c7ed6', '#c2255c', '#087f5b', '#e8590c', '#495057', '#862e9c'];
const TILE_W = 133.6;
const TILE_H = 82;
const TILES = COLORS.map((color, i) => ({
  i,
  color,
  x: 6 + (i % 5) * (TILE_W + 5),
  y: 42 + Math.floor(i / 5) * (TILE_H + 5),
}));
// Küçük kadro (4-3-3) — karo gövdesinde (133.6 × 70)
const MINI = [[66, 58], [22, 46], [48, 48], [86, 48], [112, 46], [36, 32], [67, 34], [98, 32], [30, 16], [67, 14], [104, 16]];
// Büyük kadro (4-4-2) — büyütülmüş hesapta
const SQUAD = [
  { x: 202, y: 92, r: 84, p: 'ST', c: 'gold', sel: true },
  { x: 302, y: 92, r: 79, p: 'ST', c: 'gold' },
  { x: 86, y: 140, r: 84, p: 'LM', c: 'green' },
  { x: 176, y: 146, r: 83, p: 'CM', c: 'black' },
  { x: 268, y: 146, r: 86, p: 'CM', c: 'silver' },
  { x: 358, y: 140, r: 84, p: 'RM', c: 'orange' },
  { x: 100, y: 200, r: 84, p: 'LB', c: 'gold' },
  { x: 188, y: 204, r: 83, p: 'CB', c: 'gold' },
  { x: 280, y: 204, r: 83, p: 'CB', c: 'gold' },
  { x: 366, y: 200, r: 79, p: 'RB', c: 'gold' },
  { x: 234, y: 250, r: 82, p: 'GK', c: 'gold' },
];
const CARD_FILL = { gold: 'url(#hs-gold)', silver: 'url(#hs-silver)', green: 'url(#hs-green)', black: 'url(#hs-black)', orange: 'url(#hs-orange)' };
const cardPath = (w, h) => `M0 3Q0 0 3 0H${w - 3}Q${w} 0 ${w} 3V${h - 7}L${w / 2} ${h}L0 ${h - 7}Z`;
const MENU = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6'];

// --- Zaman çizelgesi (yüzde) ---------------------------------------------------------------------------------------------
const FLIP_START = 24;
const FLIP_STEP = 1.3;
const CLICKS = [
  { x: 350, y: 284, p: 6 }, // Dock: FutBrowser
  { x: 350, y: 173, p: 12.5 }, // Google ile giriş
  { x: 151, y: 11, p: 22 }, // Tüm hesaplara giriş yap
  { x: 258, y: 135, p: 51 }, // Hesap 7: büyüt
  { x: 215, y: 110, p: 57 }, // oyuncu kartı
  { x: 560, y: 202, p: 62 }, // Transfer pazarında listele
  { x: 650, y: 55, p: 71.5 }, // kapat
];
const CURSOR = [
  [0, 520, 150], [5.2, 350, 284], [6.6, 350, 284], [11.8, 350, 173], [13, 350, 173], [16, 400, 120], [21.2, 151, 11],
  [23, 160, 30], [30, 330, 150], [44, 300, 170], [50.4, 258, 135], [52, 258, 135], [56.2, 215, 110], [57.6, 215, 110],
  [61.2, 560, 202], [63, 560, 202], [70.8, 650, 55], [72, 650, 55], [78, 520, 160], [100, 520, 150],
];

// --- Yayın sohbeti (sabit katman) ----------------------------------------------------------------------------------------
const CHAT = [
  { u: 'yigit10', c: '#ff922b', k: 'c1', slot: 0, from: 4, to: 63 },
  { u: 'ece_fut', c: '#da77f2', k: 'c2', slot: 1, from: 20, to: 63 },
  { u: 'kral34', c: '#4dabf7', k: 'c3', slot: 2, from: 34, to: 63 },
  { u: 'mert26', c: '#ffd43b', k: 'c4', slot: 3, from: 48, to: 63 },
  { u: 'futmaster', c: '#53fc18', k: 'c5', slot: 0, from: 66, to: 97, host: true },
  { u: 'ece_fut', c: '#da77f2', k: 'c6', slot: 1, from: 74, to: 97 },
  { u: 'kral34', c: '#4dabf7', k: 'c7', slot: 2, from: 86, to: 97 },
];
const chat = computed(() =>
  CHAT.map((m) => {
    const text = t(`art.${m.k}`);
    return { ...m, text, y: 530 + m.slot * 22, w: 30 + (m.u.length + text.length) * 6.1 + (m.host ? 18 : 0) };
  }),
);

// --- Animasyon ----------------------------------------------------------------------------------------------------------
let animations = [];
let observer = null;
const EASE = 'cubic-bezier(.6,0,.3,1)';

function track(el, stops, easing = 'ease-in-out') {
  if (!el) return;
  const frames = stops.map(([p, props]) => ({ offset: Math.min(Math.max(p, 0), 100) / 100, easing, ...props }));
  if (frames[0].offset > 0) frames.unshift({ ...frames[0], offset: 0 });
  if (frames[frames.length - 1].offset < 1) frames.push({ ...frames[frames.length - 1], offset: 1 });
  animations.push(el.animate(frames, { duration: T, iterations: Infinity, fill: 'both' }));
}

// inAt..outAt arasında görünür (yumuşak geçişle)
const shown = (inAt, outAt, d = 0.6) => [
  [0, { opacity: 0 }], [inAt, { opacity: 0 }], [inAt + d, { opacity: 1 }], [outAt, { opacity: 1 }], [Math.min(outAt + d, 100), { opacity: 0 }],
];

function build(el) {
  const q = (s) => el.querySelector(`[data-a="${s}"]`);
  const qa = (s) => el.querySelectorAll(`[data-a="${s}"]`);
  const WIDE = 'translate(0px, 0px) scale(1)';
  const ZOOM = 'translate(0px, 100px) scale(1.4)';

  // Kamera: geniş plan → ekrana yaklaş → geri çekil (hafif el kamerası salınımı)
  track(q('cam'), [
    [0, { transform: WIDE }], [4, { transform: 'translate(-6px, 3px) scale(1.015)' }], [7, { transform: 'translate(0px, 0px) scale(1.02)' }],
    [15, { transform: ZOOM }], [76, { transform: ZOOM }], [84, { transform: 'translate(0px, 0px) scale(1.02)' }],
    [92, { transform: 'translate(5px, -2px) scale(1.01)' }], [100, { transform: WIDE }],
  ], EASE);
  // Yayıncı (ön plan): kamera yaklaşırken kadrajdan çıkar
  track(q('streamer'), [
    [0, { transform: WIDE, opacity: 1 }], [7, { transform: WIDE, opacity: 1 }], [15, { transform: 'translate(140px, 300px) scale(1.4)', opacity: 0 }],
    [76, { transform: 'translate(140px, 300px) scale(1.4)', opacity: 0 }], [84, { transform: WIDE, opacity: 1 }], [100, { transform: WIDE, opacity: 1 }],
  ], EASE);
  track(q('head'), [
    [0, { transform: 'rotate(0deg)' }], [3, { transform: 'rotate(-2deg)' }], [6, { transform: 'rotate(1deg)' }], [84, { transform: 'rotate(0deg)' }],
    [86, { transform: 'rotate(3deg)' }], [87.5, { transform: 'rotate(-1deg)' }], [89, { transform: 'rotate(3deg)' }], [91, { transform: 'rotate(0deg)' }],
  ]);

  // Ekran sahneleri
  track(q('desktop'), [[0, { opacity: 1 }], [16, { opacity: 1 }], [16.6, { opacity: 0 }], [99.4, { opacity: 0 }], [99.6, { opacity: 1 }]]);
  track(q('dockIcon'), [[0, { transform: 'translateY(0px)' }], [6.2, { transform: 'translateY(0px)' }], [6.9, { transform: 'translateY(-8px)' }], [7.6, { transform: 'translateY(0px)' }], [8.3, { transform: 'translateY(-5px)' }], [9, { transform: 'translateY(0px)' }]]);
  track(q('loginWin'), [
    [0, { opacity: 0, transform: 'scale(.9)' }], [8.5, { opacity: 0, transform: 'scale(.9)' }], [9.3, { opacity: 1, transform: 'scale(1)' }],
    [15.4, { opacity: 1, transform: 'scale(1)' }], [16.2, { opacity: 0, transform: 'scale(1.04)' }],
  ]);
  track(q('googleBtn'), [[0, { opacity: 1 }], [13.2, { opacity: 1 }], [13.5, { opacity: 0 }], [99, { opacity: 0 }], [99.5, { opacity: 1 }]]);
  track(q('okBtn'), [[0, { opacity: 0 }], [13.2, { opacity: 0 }], [13.5, { opacity: 1 }], [99, { opacity: 1 }], [99.5, { opacity: 0 }]]);
  track(q('app'), shown(16, 97, 0.8));
  track(q('progress'), [[0, { transform: 'scaleX(0)' }], [22.2, { transform: 'scaleX(0)' }], [FLIP_START + 14 * FLIP_STEP + 1, { transform: 'scaleX(1)' }], [99, { transform: 'scaleX(1)' }], [99.5, { transform: 'scaleX(0)' }]], 'linear');
  track(q('toast'), [
    [0, { opacity: 0, transform: 'translateY(8px)' }], [43.5, { opacity: 0, transform: 'translateY(8px)' }], [44.2, { opacity: 1, transform: 'translateY(0px)' }],
    [49.4, { opacity: 1, transform: 'translateY(0px)' }], [50, { opacity: 0, transform: 'translateY(8px)' }],
  ]);

  // Karolar sırayla döner: giriş ekranı → kadro
  el.querySelectorAll('[data-tile]').forEach((tile) => {
    const i = Number(tile.dataset.tile);
    const f = FLIP_START + i * FLIP_STEP;
    track(tile.querySelector('[data-a="flip"]'), [[0, { transform: 'scaleX(1)' }], [f, { transform: 'scaleX(1)' }], [f + 0.5, { transform: 'scaleX(0)' }], [f + 1, { transform: 'scaleX(1)' }]]);
    track(tile.querySelector('[data-a="faceLogin"]'), [[0, { opacity: 1 }], [f + 0.49, { opacity: 1 }], [f + 0.5, { opacity: 0 }], [99, { opacity: 0 }], [99.5, { opacity: 1 }]], 'linear');
    track(tile.querySelector('[data-a="faceSquad"]'), [[0, { opacity: 0 }], [f + 0.49, { opacity: 0 }], [f + 0.5, { opacity: 1 }], [99, { opacity: 1 }], [99.5, { opacity: 0 }]], 'linear');
    track(tile.querySelector('[data-a="check"]'), shown(f + 1, 99, 0.4));
  });

  // Büyütülen hesap (Hesap 7): karodan büyür, oyuncu seçilir, transfer pazarında listelenir, kapanır
  const CLOSED = 'translate(104.6px, 81px) scale(0.2155, 0.336)';
  const OPEN = 'translate(0px, 0px) scale(1, 1)';
  track(q('overlay'), [
    [0, { opacity: 0, transform: CLOSED }], [52.4, { opacity: 0, transform: CLOSED }], [53, { opacity: 1, transform: CLOSED }], [55, { opacity: 1, transform: OPEN }],
    [71.8, { opacity: 1, transform: OPEN }], [73.8, { opacity: 1, transform: CLOSED }], [74.2, { opacity: 0, transform: CLOSED }],
  ], EASE);
  track(q('select'), shown(57, 72, 0.3));
  track(q('hover'), shown(61.4, 72, 0.3));
  track(q('listed'), [
    [0, { opacity: 0, transform: 'translateY(6px)' }], [63, { opacity: 0, transform: 'translateY(6px)' }], [63.6, { opacity: 1, transform: 'translateY(0px)' }],
    [70.4, { opacity: 1, transform: 'translateY(0px)' }], [71, { opacity: 0, transform: 'translateY(6px)' }],
  ]);
  track(q('coins'), [[0, { opacity: 0, transform: 'translateY(0px)' }], [63.4, { opacity: 0, transform: 'translateY(0px)' }], [64, { opacity: 1, transform: 'translateY(0px)' }], [67.5, { opacity: 0, transform: 'translateY(-14px)' }]]);

  // İmleç: yol + tıklama
  track(q('cursor'), CURSOR.map(([p, x, y]) => [p, { transform: `translate(${x}px, ${y}px)` }]), EASE);
  const pulse = [[0, { transform: 'scale(1)' }]];
  for (const c of CLICKS) pulse.push([c.p - 0.3, { transform: 'scale(1)' }], [c.p, { transform: 'scale(.82)' }], [c.p + 0.3, { transform: 'scale(1)' }]);
  track(q('cursorPress'), pulse, 'linear');
  qa('ripple').forEach((r, i) => {
    const p = CLICKS[i].p;
    track(r, [[0, { opacity: 0, transform: 'scale(.3)' }], [p - 0.05, { opacity: 0, transform: 'scale(.3)' }], [p, { opacity: 0.9, transform: 'scale(.3)' }], [p + 1.6, { opacity: 0, transform: 'scale(1.8)' }]], 'ease-out');
  });

  // Döngü sonu: ekran kararır, masaüstüne döner
  track(q('blackout'), [[0, { opacity: 0 }], [96.6, { opacity: 0 }], [98, { opacity: 1 }], [99.6, { opacity: 1 }], [100, { opacity: 0 }]]);

  // Yayın katmanı
  track(q('liveDot'), [[0, { opacity: 1 }], [2, { opacity: 0.25 }], [4, { opacity: 1 }], [6, { opacity: 0.25 }], [8, { opacity: 1 }], [50, { opacity: 1 }], [52, { opacity: 0.25 }], [54, { opacity: 1 }]]);
  qa('chat').forEach((m, i) => {
    const { from, to } = CHAT[i];
    track(m, [
      [0, { opacity: 0, transform: 'translateX(-18px)' }], [from, { opacity: 0, transform: 'translateX(-18px)' }], [from + 0.7, { opacity: 1, transform: 'translateX(0px)' }],
      [to, { opacity: 1, transform: 'translateX(0px)' }], [Math.min(to + 0.7, 100), { opacity: 0, transform: 'translateX(0px)' }],
    ]);
  });
}

onMounted(() => {
  const el = root.value;
  if (!el || typeof el.animate !== 'function') return;
  build(el);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    // Sabit kare: kamera geri çekilmiş, tüm hesaplar giriş yapmış, sohbette "FutBrowser 👑"
    animations.forEach((a) => {
      a.pause();
      a.currentTime = T * 0.9;
    });
    return;
  }
  observer = new IntersectionObserver(([entry]) => animations.forEach((a) => (entry.isIntersecting ? a.play() : a.pause())));
  observer.observe(el);
});

onBeforeUnmount(() => {
  observer?.disconnect();
  animations.forEach((a) => a.cancel());
  animations = [];
});
</script>

<template>
  <div ref="root" class="hero-art" aria-hidden="true">
    <svg viewBox="0 0 1000 620" class="hs">
      <defs>
        <linearGradient id="hs-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#090c1d" />
          <stop offset=".7" stop-color="#121a3d" />
          <stop offset="1" stop-color="#0b0f24" />
        </linearGradient>
        <linearGradient id="hs-desk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1d2033" />
          <stop offset="1" stop-color="#07080f" />
        </linearGradient>
        <linearGradient id="hs-bezel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1b1d27" />
          <stop offset="1" stop-color="#07080c" />
        </linearGradient>
        <linearGradient id="hs-neck" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#2a2d3a" />
          <stop offset=".5" stop-color="#4a4e60" />
          <stop offset="1" stop-color="#1c1e28" />
        </linearGradient>
        <linearGradient id="hs-rgb" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#ff4d6d" />
          <stop offset=".25" stop-color="#ffd43b" />
          <stop offset=".5" stop-color="#53fc18" />
          <stop offset=".75" stop-color="#4dabf7" />
          <stop offset="1" stop-color="#b197fc" />
        </linearGradient>
        <linearGradient id="hs-wall-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0f1a4a" />
          <stop offset=".6" stop-color="#1b2f7a" />
          <stop offset="1" stop-color="#0d6b47" />
        </linearGradient>
        <linearGradient id="hs-glare" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#fff" stop-opacity=".1" />
          <stop offset=".35" stop-color="#fff" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="hs-login" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#16181f" />
          <stop offset="1" stop-color="#0b0c10" />
        </linearGradient>
        <linearGradient id="hs-swoosh" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#0ea5a4" stop-opacity=".2" />
          <stop offset="1" stop-color="#6ee7b7" stop-opacity=".9" />
        </linearGradient>
        <linearGradient id="hs-navy" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#101a3c" />
          <stop offset="1" stop-color="#070c22" />
        </linearGradient>
        <linearGradient id="hs-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#fff0b3" />
          <stop offset=".45" stop-color="#e9c46a" />
          <stop offset="1" stop-color="#b8860b" />
        </linearGradient>
        <linearGradient id="hs-silver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f1f3f5" />
          <stop offset="1" stop-color="#8d96a8" />
        </linearGradient>
        <linearGradient id="hs-green" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#b2f2bb" />
          <stop offset="1" stop-color="#1b7a4a" />
        </linearGradient>
        <linearGradient id="hs-black" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#495057" />
          <stop offset="1" stop-color="#101113" />
        </linearGradient>
        <linearGradient id="hs-orange" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ffe066" />
          <stop offset="1" stop-color="#e8590c" />
        </linearGradient>
        <linearGradient id="hs-hoodie" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1f2333" />
          <stop offset="1" stop-color="#090a10" />
        </linearGradient>
        <linearGradient id="hs-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#8fb3ff" stop-opacity=".9" />
          <stop offset=".6" stop-color="#8fb3ff" stop-opacity="0" />
        </linearGradient>
        <radialGradient id="hs-vignette" cx=".5" cy=".45" r=".75">
          <stop offset=".6" stop-color="#000" stop-opacity="0" />
          <stop offset="1" stop-color="#000" stop-opacity=".55" />
        </radialGradient>
        <filter id="hs-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="28" /></filter>
        <filter id="hs-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" /></filter>
        <clipPath id="hs-screen"><rect width="700" height="300" rx="2" /></clipPath>
      </defs>

      <!-- ============================ Kamera (oda + masa + monitör) ============================ -->
      <g data-a="cam" class="hs-cam">
        <!-- Oda -->
        <rect width="1000" height="620" fill="url(#hs-wall)" />
        <ellipse cx="290" cy="200" rx="260" ry="170" fill="#7c3aed" opacity=".45" filter="url(#hs-blur)" />
        <ellipse cx="720" cy="200" rx="260" ry="170" fill="#16a34a" opacity=".4" filter="url(#hs-blur)" />
        <!-- Akustik paneller (sol) -->
        <g fill="#161c3a" stroke="#2c3570" stroke-width="2">
          <path v-for="(h, i) in [[40, 90], [86, 116], [40, 142], [86, 168], [40, 194]]" :key="i" :d="`M${h[0]} ${h[1]}l20 -12l20 12v24l-20 12l-20 -12z`" />
        </g>
        <!-- Raf ve neon (sağ) -->
        <rect x="880" y="150" width="104" height="6" rx="2" fill="#252b4d" />
        <rect x="892" y="118" width="14" height="32" rx="3" fill="#e9c46a" opacity=".8" />
        <circle cx="899" cy="112" r="9" fill="#e9c46a" opacity=".8" />
        <rect x="918" y="126" width="22" height="24" rx="3" fill="#3b5bdb" opacity=".8" />
        <rect x="948" y="122" width="10" height="28" rx="2" fill="#c2255c" opacity=".8" />
        <text x="930" y="230" class="hs-neon" text-anchor="middle">GG</text>
        <circle cx="70" cy="40" r="18" fill="#fff" opacity=".05" />
        <circle cx="930" cy="60" r="26" fill="#b197fc" opacity=".08" />

        <!-- Masa -->
        <path d="M0 410H1000V620H0Z" fill="url(#hs-desk)" />
        <path d="M0 410H1000" stroke="#3a3f5c" stroke-width="2" />
        <ellipse cx="500" cy="420" rx="400" ry="38" fill="#4c6ef5" opacity=".28" filter="url(#hs-blur)" />
        <!-- Mouse pad, klavye, mouse -->
        <path d="M210 440H790L840 540H160Z" fill="#0c0e18" stroke="#1d2238" stroke-width="2" />
        <path d="M290 452H560L572 496H278Z" fill="#14172a" />
        <path d="M282 497H574" stroke="url(#hs-rgb)" stroke-width="3" opacity=".9" />
        <g fill="#232842">
          <rect v-for="k in 14" :key="`k1${k}`" :x="290 + k * 18" y="458" width="14" height="8" rx="2" />
          <rect v-for="k in 14" :key="`k2${k}`" :x="288 + k * 18.4" y="470" width="14" height="9" rx="2" />
          <rect v-for="k in 13" :key="`k3${k}`" :x="296 + k * 18.6" y="483" width="14" height="9" rx="2" />
        </g>
        <path d="M640 470q14 -8 24 0l4 26q-16 8 -32 0z" fill="#1c2036" stroke="#53fc18" stroke-opacity=".6" />
        <!-- Yayın kontrol paneli -->
        <rect x="150" y="452" width="96" height="48" rx="6" fill="#111425" stroke="#262c4a" />
        <rect v-for="(c, i) in ['#ff4d6d', '#53fc18', '#4dabf7', '#ffd43b', '#b197fc', '#ff922b', '#53fc18', '#4dabf7']" :key="`d${i}`" :x="158 + (i % 4) * 21" :y="459 + Math.floor(i / 4) * 19" width="16" height="14" rx="3" :fill="c" opacity=".75" />
        <!-- Kupa -->
        <rect x="860" y="430" width="34" height="42" rx="6" fill="#2b3157" />
        <path d="M894 440q16 2 0 22" fill="none" stroke="#2b3157" stroke-width="6" />

        <!-- Monitör ayağı -->
        <path d="M478 366h44l10 46h-64z" fill="url(#hs-neck)" />
        <ellipse cx="500" cy="414" rx="96" ry="10" fill="#1c1e28" />
        <!-- Monitör (ultra geniş) -->
        <rect x="140" y="50" width="720" height="320" rx="10" fill="url(#hs-bezel)" stroke="#2a2d3a" stroke-width="2" />
        <rect x="140" y="368" width="720" height="4" rx="2" fill="#53fc18" opacity=".5" filter="url(#hs-soft)" />

        <!-- ========================== Ekran içeriği (700 × 300) ========================== -->
        <g transform="translate(150 60)">
          <g clip-path="url(#hs-screen)">
            <rect width="700" height="300" fill="#0b0f24" />

            <!-- Masaüstü -->
            <g data-a="desktop">
              <rect width="700" height="300" fill="url(#hs-wall-sky)" />
              <path d="M0 240Q350 170 700 240V300H0Z" fill="#0b5d3c" opacity=".7" />
              <ellipse cx="350" cy="250" rx="160" ry="18" fill="none" stroke="#b6f23a" stroke-opacity=".35" stroke-width="2" />
              <rect width="700" height="10" fill="#000" opacity=".35" />
              <text x="690" y="7.5" class="hs-t5" text-anchor="end" fill="#fff">20:30</text>
              <rect x="262" y="270" width="176" height="27" rx="8" fill="#fff" opacity=".18" />
              <rect x="272" y="275" width="18" height="18" rx="5" fill="#4dabf7" />
              <rect x="300" y="275" width="18" height="18" rx="5" fill="#ff922b" />
              <rect x="382" y="275" width="18" height="18" rx="5" fill="#69db7c" />
              <rect x="410" y="275" width="18" height="18" rx="5" fill="#e599f7" />
              <g data-a="dockIcon" class="hs-box">
                <rect x="339" y="273" width="22" height="22" rx="6" fill="#3b5bdb" />
                <rect x="343" y="279" width="6" height="10" rx="1.5" fill="#fff" opacity=".85" />
                <rect x="347" y="277" width="6" height="12" rx="1.5" fill="#fff" />
                <rect x="351" y="279" width="6" height="10" rx="1.5" fill="#fff" opacity=".85" />
                <rect x="339" y="287" width="22" height="8" rx="3" fill="#4dd4f0" opacity=".6" />
              </g>
            </g>

            <!-- Giriş penceresi -->
            <g data-a="loginWin" class="hs-box">
              <rect x="245" y="52" width="210" height="186" rx="12" fill="#141b45" stroke="#2c3778" />
              <rect x="333" y="66" width="34" height="34" rx="9" fill="#3b5bdb" />
              <rect x="340" y="75" width="8" height="16" rx="2" fill="#fff" opacity=".85" />
              <rect x="346" y="72" width="8" height="19" rx="2" fill="#fff" />
              <rect x="352" y="75" width="8" height="16" rx="2" fill="#fff" opacity=".85" />
              <text x="350" y="122" class="hs-t11" text-anchor="middle" fill="#e8ecff">{{ t('art.loginTitle') }}</text>
              <text x="350" y="138" class="hs-t7" text-anchor="middle" fill="#9aa6d8">{{ t('art.loginText') }}</text>
              <g data-a="googleBtn">
                <rect x="268" y="160" width="164" height="26" rx="13" fill="#fff" />
                <circle cx="287" cy="173" r="6" fill="none" stroke="#4285f4" stroke-width="2.4" stroke-dasharray="9 28" />
                <circle cx="287" cy="173" r="6" fill="none" stroke="#34a853" stroke-width="2.4" stroke-dasharray="9 28" stroke-dashoffset="-9" />
                <circle cx="287" cy="173" r="6" fill="none" stroke="#fbbc05" stroke-width="2.4" stroke-dasharray="9 28" stroke-dashoffset="-18" />
                <circle cx="287" cy="173" r="6" fill="none" stroke="#ea4335" stroke-width="2.4" stroke-dasharray="10 28" stroke-dashoffset="-27" />
                <text x="358" y="176.5" class="hs-t9" text-anchor="middle" fill="#1f1f1f">{{ t('art.google') }}</text>
              </g>
              <g data-a="okBtn">
                <rect x="268" y="160" width="164" height="26" rx="13" fill="#2b8a3e" />
                <text x="350" y="176.5" class="hs-t9" text-anchor="middle" fill="#fff">✓ {{ t('art.signedIn') }}</text>
              </g>
              <text x="350" y="216" class="hs-t6" text-anchor="middle" fill="#6f7bb3">futbrowser.cloud</text>
            </g>

            <!-- FutBrowser ana penceresi -->
            <g data-a="app">
              <rect width="700" height="300" fill="#4a4c52" />
              <!-- Üst çubuk -->
              <rect width="700" height="22" fill="#2b2d31" />
              <circle cx="10" cy="11" r="3.2" fill="#ff5f57" />
              <circle cx="20" cy="11" r="3.2" fill="#febc2e" />
              <circle cx="30" cy="11" r="3.2" fill="#28c840" />
              <text x="40" y="14" class="hs-t8b" fill="#aeb3bd">FutBrowser</text>
              <rect x="92" y="4" width="118" height="14" rx="4" fill="#3b5bdb" />
              <rect data-a="progress" class="hs-left" x="92" y="4" width="118" height="14" rx="4" fill="#748ffc" opacity=".55" />
              <text x="146" y="13.6" class="hs-t6b" text-anchor="middle" fill="#fff">{{ t('art.loginAll') }}</text>
              <rect x="194" y="7" width="12" height="8" rx="4" fill="#fff" opacity=".25" />
              <text x="200" y="13.2" class="hs-t5" text-anchor="middle" fill="#fff">15</text>
              <rect x="470" y="4" width="112" height="14" rx="4" fill="#202226" stroke="#2f9e44" />
              <text x="476" y="13.4" class="hs-t5" fill="#868e96">CPU</text>
              <text x="494" y="13.4" class="hs-t6b" fill="#51cf66">0.4%</text>
              <text x="524" y="13.4" class="hs-t5" fill="#868e96">RAM</text>
              <text x="543" y="13.4" class="hs-t6b" fill="#51cf66">485 MB</text>
              <text x="590" y="13.6" class="hs-t6" fill="#adb5bd">15 / 100</text>
              <rect x="624" y="4" width="48" height="14" rx="4" fill="#202226" />
              <text x="648" y="13.6" class="hs-t6" text-anchor="middle" fill="#dee2e6">⚙ {{ t('art.settings') }}</text>
              <circle cx="687" cy="11" r="7" fill="#8f5f45" stroke="#fff" stroke-opacity=".5" />
              <text x="687" y="13.6" class="hs-t7b" text-anchor="middle" fill="#fff">F</text>
              <!-- Sekmeler -->
              <rect y="22" width="700" height="18" fill="#3a3c41" />
              <rect x="6" y="25" width="58" height="15" rx="4" fill="#4a4c52" />
              <text x="13" y="35" class="hs-t7b" fill="#fff">{{ t('art.all') }}</text>
              <rect x="44" y="28.5" width="14" height="8" rx="4" fill="#2b2d31" />
              <text x="51" y="34.6" class="hs-t5" text-anchor="middle" fill="#fff">15</text>
              <text x="74" y="35" class="hs-t7" fill="#c1c2c5">{{ t('art.groupA') }} · 8</text>
              <text x="154" y="35" class="hs-t7" fill="#c1c2c5">{{ t('art.groupB') }} · 7</text>
              <text x="600" y="35" class="hs-t6" fill="#adb5bd">{{ t('art.columns') }} 5</text>
              <text x="666" y="35" class="hs-t6b" fill="#dee2e6">25%</text>

              <!-- Hesap karoları -->
              <g v-for="tile in TILES" :key="tile.i" :transform="`translate(${tile.x} ${tile.y})`" :data-tile="tile.i">
                <g data-a="flip" class="hs-box">
                  <rect :width="TILE_W" :height="TILE_H" rx="4" :fill="tile.color" />
                  <text x="5" y="8.8" class="hs-t6b" fill="#fff">{{ t('art.account', { n: tile.i + 1 }) }}</text>
                  <text :x="TILE_W - 15" y="9" class="hs-t6" fill="#fff" opacity=".85">⤢</text>
                  <text :x="TILE_W - 7" y="9" class="hs-t6" fill="#fff" opacity=".85">↻</text>
                  <g data-a="check">
                    <circle :cx="TILE_W - 26" cy="6" r="3.6" fill="#51cf66" />
                    <path :d="`M${TILE_W - 27.8} 6l1.3 1.4l2.4 -2.6`" stroke="#fff" stroke-width="1" fill="none" />
                  </g>
                  <g transform="translate(0 12)">
                    <!-- Giriş ekranı (oturum yok) -->
                    <g data-a="faceLogin">
                      <rect :width="TILE_W" height="70" fill="url(#hs-login)" />
                      <path :d="`M40 70C70 58 104 52 ${TILE_W} 36V70Z`" fill="url(#hs-swoosh)" />
                      <circle cx="34" cy="24" r="8" fill="#2a2e3a" />
                      <path d="M16 70C16 48 22 36 34 36S52 48 52 70Z" fill="#2a2e3a" />
                      <path d="M22 44L8 22M46 44L60 22" stroke="#2a2e3a" stroke-width="6" stroke-linecap="round" />
                      <text x="96" y="24" class="hs-t6b" text-anchor="middle" fill="#fff">WEB APP</text>
                      <rect x="84" y="29" width="24" height="8" rx="2" fill="#fff" />
                      <text x="96" y="35" class="hs-t5" text-anchor="middle" fill="#111">{{ t('art.login') }}</text>
                    </g>
                    <!-- Kadro (giriş yapıldı) -->
                    <g data-a="faceSquad">
                      <rect :width="TILE_W" height="70" fill="url(#hs-navy)" />
                      <path :d="`M10 66H${TILE_W - 10}M${TILE_W / 2} 4V66`" stroke="#fff" stroke-opacity=".07" />
                      <ellipse :cx="TILE_W / 2" cy="35" rx="16" ry="9" fill="none" stroke="#fff" stroke-opacity=".07" />
                      <text x="4" y="8" class="hs-t5" fill="#9aa6d8">{{ t('art.squad') }}</text>
                      <text :x="TILE_W - 4" y="8" class="hs-t5" text-anchor="end" fill="#ffd43b">◉ {{ 40 + ((tile.i * 37) % 160) }}K</text>
                      <path v-for="(m, k) in MINI" :key="k" :d="cardPath(7, 9)" :transform="`translate(${m[0] - 3.5} ${m[1] - 4.5})`" :fill="k === 4 && tile.i % 3 === 0 ? 'url(#hs-green)' : 'url(#hs-gold)'" />
                    </g>
                  </g>
                </g>
              </g>

              <!-- Bildirim -->
              <g data-a="toast" class="hs-box">
                <rect x="250" y="268" width="200" height="20" rx="10" fill="#1b4332" stroke="#51cf66" />
                <text x="350" y="281" class="hs-t8b" text-anchor="middle" fill="#d3f9d8">✓ {{ t('art.done') }}</text>
              </g>

              <!-- Büyütülmüş hesap: kadro + oyuncu detayı -->
              <g data-a="overlay" class="hs-origin0">
                <rect x="40" y="48" width="620" height="244" rx="8" fill="url(#hs-navy)" stroke="#5f3dc4" stroke-width="2" />
                <rect x="40" y="48" width="620" height="14" rx="6" fill="#5f3dc4" />
                <text x="48" y="58" class="hs-t7b" fill="#fff">{{ t('art.account', { n: 7 }) }}</text>
                <text x="650" y="58.5" class="hs-t8b" text-anchor="middle" fill="#fff">×</text>
                <!-- Saha -->
                <g stroke="#fff" stroke-opacity=".08" fill="none">
                  <path d="M54 172H470" />
                  <ellipse cx="262" cy="172" rx="52" ry="22" />
                  <path d="M180 62V82H344V62M190 292V270H334V292" />
                </g>
                <rect x="150" y="66" width="230" height="18" rx="3" fill="#0a0f24" stroke="#232c55" />
                <text x="158" y="78" class="hs-t6b" fill="#dee2e6">{{ t('art.formation') }}</text>
                <text x="232" y="78" class="hs-t6b" fill="#dee2e6">{{ t('art.chem') }}</text>
                <text x="306" y="78" class="hs-t6" fill="#ffd43b">★★★★★ 83</text>
                <g v-for="(c, k) in SQUAD" :key="`s${k}`" :transform="`translate(${c.x} ${c.y})`">
                  <path :d="cardPath(26, 34)" :fill="CARD_FILL[c.c]" />
                  <text x="3" y="9" class="hs-t7b" :fill="c.c === 'black' ? '#fff' : '#2b1d00'">{{ c.r }}</text>
                  <text x="3" y="14.5" class="hs-t4" :fill="c.c === 'black' ? '#ddd' : '#3b2a00'">{{ c.p }}</text>
                  <circle cx="16" cy="12" r="5" :fill="c.c === 'black' ? '#868e96' : '#7a5a2b'" opacity=".8" />
                  <path d="M8 26C8 20 11 18 16 18S24 20 24 26Z" :fill="c.c === 'black' ? '#868e96' : '#7a5a2b'" opacity=".8" />
                  <rect x="6" y="36" width="14" height="6" rx="3" fill="#0a0f24" />
                  <text x="13" y="40.6" class="hs-t4" text-anchor="middle" fill="#4dabf7">{{ c.p }}</text>
                </g>
                <!-- Seçim çerçevesi -->
                <g data-a="select" fill="none" stroke="#51cf66" stroke-width="2.2">
                  <path d="M198 96V88H206M224 88H232V96M232 122V130H224M206 130H198V122" />
                </g>
                <!-- Oyuncu detayı -->
                <rect x="482" y="66" width="170" height="222" rx="6" fill="#141829" stroke="#262d4d" />
                <text x="567" y="79" class="hs-t7b" text-anchor="middle" fill="#fff">{{ t('art.details') }}</text>
                <text x="490" y="79" class="hs-t6" fill="#adb5bd">◀</text>
                <text x="644" y="79" class="hs-t6" text-anchor="end" fill="#adb5bd">▶</text>
                <g transform="translate(544 86)">
                  <path :d="cardPath(46, 60)" fill="url(#hs-gold)" />
                  <text x="5" y="13" class="hs-t9b" fill="#2b1d00">84</text>
                  <text x="5" y="20" class="hs-t5" fill="#3b2a00">ST</text>
                  <circle cx="29" cy="20" r="9" fill="#7a5a2b" opacity=".8" />
                  <path d="M15 44C15 34 21 30 29 30S43 34 43 44Z" fill="#7a5a2b" opacity=".8" />
                </g>
                <text x="567" y="160" class="hs-t7b" text-anchor="middle" fill="#fff">{{ t('art.pos') }}</text>
                <text x="567" y="170" class="hs-t6" text-anchor="middle" fill="#69db7c">{{ t('art.role') }}</text>
                <text x="567" y="182" class="hs-t5" text-anchor="middle" fill="#868e96">{{ t('art.bought') }}</text>
                <text x="567" y="191" class="hs-t6b" text-anchor="middle" fill="#ffd43b">850 ◉</text>
                <rect data-a="hover" x="488" y="195" width="158" height="13" rx="3" fill="#3b5bdb" opacity=".55" />
                <g v-for="(m, k) in MENU" :key="m">
                  <text x="494" :y="204.5 + k * 14" class="hs-t6b" fill="#e9ecef">{{ t(`art.${m}`) }}</text>
                  <path :d="`M488 ${209.5 + k * 14}H646`" stroke="#2a3150" />
                </g>
                <text x="640" y="274.5" class="hs-t6b" text-anchor="end" fill="#ffd43b">596 ◉</text>
                <!-- Listelendi -->
                <g data-a="listed" class="hs-box">
                  <rect x="290" y="268" width="180" height="18" rx="9" fill="#1b4332" stroke="#51cf66" />
                  <text x="380" y="280" class="hs-t7b" text-anchor="middle" fill="#d3f9d8">✓ {{ t('art.listed') }}</text>
                </g>
                <text data-a="coins" x="590" y="156" class="hs-t9b hs-box" fill="#ffd43b">+850 ◉</text>
              </g>
            </g>

            <!-- Tıklama dalgaları ve imleç -->
            <circle v-for="(c, i) in CLICKS" :key="`r${i}`" data-a="ripple" class="hs-box" :cx="c.x" :cy="c.y" r="10" fill="none" stroke="#fff" stroke-width="2" />
            <g data-a="cursor">
              <path data-a="cursorPress" class="hs-origin0" d="M0 0V15L4 11.5L7 18L9.6 16.8L6.6 10.6H12Z" fill="#fff" stroke="#111" stroke-width="1.2" stroke-linejoin="round" />
            </g>

            <rect data-a="blackout" width="700" height="300" fill="#000" />
            <rect width="700" height="300" fill="url(#hs-glare)" pointer-events="none" />
          </g>
        </g>
      </g>

      <!-- ============================ Yayıncı (ön plan, omuz üstü) ============================ -->
      <g data-a="streamer" class="hs-streamer">
        <!-- Mikrofon kolu -->
        <path d="M330 620L380 470L548 452" fill="none" stroke="#1a1d2b" stroke-width="8" stroke-linecap="round" />
        <path d="M330 620L380 470L548 452" fill="none" stroke="#3a3f5c" stroke-width="2" stroke-linecap="round" />
        <!-- Koltuk -->
        <path d="M528 620V430Q528 382 640 378Q752 382 752 430V620Z" fill="#11131d" />
        <path d="M546 620V438Q546 400 640 396Q734 400 734 438V620" fill="none" stroke="#53fc18" stroke-width="5" opacity=".55" />
        <!-- Omuzlar / kapüşonlu -->
        <path d="M470 620Q478 540 560 520Q600 508 640 512Q680 508 720 520Q802 540 810 620Z" fill="url(#hs-hoodie)" />
        <path d="M470 620Q478 540 560 520Q600 508 640 512" fill="none" stroke="url(#hs-rim)" stroke-width="3" />
        <path d="M590 516Q640 548 690 516" fill="none" stroke="#2c3148" stroke-width="5" />
        <!-- Baş + kulaklık -->
        <g data-a="head" class="hs-head">
          <path d="M612 516Q610 494 622 486H660Q672 494 668 516Z" fill="#a8745a" />
          <path d="M596 452Q596 396 640 394Q688 394 688 452Q690 490 664 500Q640 506 616 498Q594 488 596 452Z" fill="#17120f" />
          <path d="M596 452Q596 396 640 394" fill="none" stroke="url(#hs-rim)" stroke-width="3" />
          <path d="M600 470Q594 486 606 494Q612 480 608 466Z" fill="#a8745a" />
          <path d="M590 446Q588 384 642 380Q698 384 696 446" fill="none" stroke="#1d2131" stroke-width="9" stroke-linecap="round" />
          <path d="M590 446Q588 384 642 380" fill="none" stroke="#53fc18" stroke-width="1.6" opacity=".5" />
          <ellipse cx="592" cy="458" rx="11" ry="20" fill="#1d2131" />
          <ellipse cx="696" cy="458" rx="14" ry="23" fill="#1d2131" />
          <ellipse cx="698" cy="458" rx="8" ry="14" fill="none" stroke="#53fc18" stroke-width="2" opacity=".8" />
        </g>
        <g transform="rotate(-62 560 452)">
          <rect x="544" y="428" width="32" height="56" rx="14" fill="#14161f" stroke="#2b2f42" stroke-width="2" />
          <path d="M548 446H572M548 454H572M548 462H572" stroke="#2b2f42" stroke-width="2" />
          <rect x="550" y="474" width="20" height="4" rx="2" fill="#53fc18" opacity=".8" />
        </g>
      </g>

      <!-- ============================ Yayın katmanı (sabit) ============================ -->
      <rect width="1000" height="620" fill="url(#hs-vignette)" pointer-events="none" />
      <g>
        <rect x="20" y="18" width="70" height="24" rx="5" fill="#53fc18" />
        <circle data-a="liveDot" cx="33" cy="30" r="4" fill="#0b0b0b" />
        <text x="42" y="34.5" class="hs-t12b" fill="#0b0b0b">{{ t('art.live') }}</text>
        <rect x="96" y="18" width="128" height="24" rx="5" fill="#000" opacity=".55" />
        <text x="108" y="34.5" class="hs-t11" fill="#fff">👁 {{ t('art.viewers') }}</text>
        <rect x="20" y="48" width="300" height="22" rx="5" fill="#000" opacity=".45" />
        <text x="30" y="63" class="hs-t10b" fill="#e9ecef">{{ t('art.streamTitle') }}</text>
      </g>
      <g v-for="m in chat" :key="`${m.u}${m.from}`" data-a="chat">
        <rect x="20" :y="m.y - 15" :width="m.w" height="20" rx="10" fill="#000" opacity=".6" />
        <rect v-if="m.host" x="27" :y="m.y - 10.5" width="13" height="11" rx="2.5" fill="#53fc18" />
        <text v-if="m.host" x="33.5" :y="m.y - 2" class="hs-t8b" text-anchor="middle" fill="#000">★</text>
        <text :x="m.host ? 46 : 30" :y="m.y - 1" class="hs-t11">
          <tspan :fill="m.c" font-weight="700">{{ m.u }}</tspan>
          <tspan fill="#f1f3f5" dx="6">{{ m.text }}</tspan>
        </text>
      </g>
    </svg>
  </div>
</template>

<style>
/* Sahne stilleri (kapsamlı değil: Web Animations, öğelerin sınıflarına dokunmaz; "hs-" önekiyle çakışma olmaz) */
.hero-art .hs {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 18px;
  font-family: Inter, -apple-system, 'Segoe UI', system-ui, sans-serif;
  background: #090c1d;
}

/* Kamera: monitör ekranının ortasına (500, 210) göre ölçeklenir */
.hs-cam,
.hs-streamer {
  transform-box: view-box;
  transform-origin: 500px 210px;
}

.hs-streamer {
  transform-origin: 640px 620px;
}

.hs-head {
  transform-box: fill-box;
  transform-origin: 50% 100%;
}

/* Kendi kutusunun ortasına göre (dönen karolar, açılan pencereler, dalgalar) */
.hs-box {
  transform-box: fill-box;
  transform-origin: center;
}

.hs-origin0 {
  transform-box: fill-box;
  transform-origin: 0 0;
}

.hs-left {
  transform-box: fill-box;
  transform-origin: 0 50%;
}

/* Başlangıç hâli (JS çalışmadan önce de mantıklı bir kare görünsün) */
[data-a='loginWin'],
[data-a='okBtn'],
[data-a='toast'],
[data-a='overlay'],
[data-a='select'],
[data-a='hover'],
[data-a='listed'],
[data-a='coins'],
[data-a='ripple'],
[data-a='blackout'],
[data-a='check'],
[data-a='faceSquad'],
[data-a='chat'],
[data-a='app'] {
  opacity: 0;
}

.hs-neon {
  font: 800 44px/1 Inter, system-ui, sans-serif;
  fill: #53fc18;
  opacity: 0.8;
  filter: drop-shadow(0 0 8px #53fc18);
}

.hs-t4 { font-size: 4px; font-weight: 700; }
.hs-t5 { font-size: 5px; font-weight: 600; }
.hs-t6 { font-size: 6px; font-weight: 500; }
.hs-t6b { font-size: 6px; font-weight: 700; }
.hs-t7 { font-size: 7px; font-weight: 500; }
.hs-t7b { font-size: 7px; font-weight: 700; }
.hs-t8b { font-size: 8px; font-weight: 700; }
.hs-t9 { font-size: 9px; font-weight: 600; }
.hs-t9b { font-size: 9px; font-weight: 800; }
.hs-t10b { font-size: 11px; font-weight: 700; }
.hs-t11 { font-size: 11px; font-weight: 600; }
.hs-t12b { font-size: 12px; font-weight: 800; letter-spacing: 0.04em; }
</style>
