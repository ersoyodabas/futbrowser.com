<script setup>
import { useI18n } from 'vue-i18n';

// Ana sayfadaki hareketli çizim: fut-browser penceresinde yan yana dört Web App hesabı
// (kadro, görev, transfer pazarı, ödüller). Tamamen özgün SVG; EA'ya ait görsel kullanılmaz.
const { t } = useI18n();

// 4-3-3 dizilişi (saha içi koordinatlar)
const SQUAD = [
  [150, 128], // KL
  [86, 104], [128, 108], [172, 108], [214, 104], // defans
  [104, 78], [150, 82], [196, 78], // orta saha
  [92, 50], [150, 46], [208, 50], // forvet
];
const MARKET = [
  { r: 91, p: '48.500', c: '#f6c744' },
  { r: 88, p: '21.750', c: '#f6c744' },
  { r: 86, p: '12.900', c: '#c0c8d8' },
  { r: 84, p: '7.400', c: '#c0c8d8' },
];
</script>

<template>
  <div class="hero-art" aria-hidden="true">
    <svg viewBox="0 0 780 540" role="img">
      <defs>
        <linearGradient id="ha-win" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#141d45" />
          <stop offset="1" stop-color="#0c1230" />
        </linearGradient>
        <linearGradient id="ha-pitch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1fae5b" />
          <stop offset="1" stop-color="#0f7a3a" />
        </linearGradient>
        <pattern id="ha-stripes" width="40" height="160" patternUnits="userSpaceOnUse">
          <rect width="20" height="160" fill="#ffffff" fill-opacity=".06" />
        </pattern>
        <linearGradient id="ha-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ffe08a" />
          <stop offset=".5" stop-color="#f6c744" />
          <stop offset="1" stop-color="#b8860b" />
        </linearGradient>
        <linearGradient id="ha-blue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#9fb4ff" />
          <stop offset="1" stop-color="#3b5bdb" />
        </linearGradient>
        <linearGradient id="ha-shine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#fff" stop-opacity="0" />
          <stop offset=".5" stop-color="#fff" stop-opacity=".55" />
          <stop offset="1" stop-color="#fff" stop-opacity="0" />
        </linearGradient>
        <radialGradient id="ha-rays" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#f6c744" stop-opacity=".55" />
          <stop offset="1" stop-color="#f6c744" stop-opacity="0" />
        </radialGradient>
        <clipPath id="ha-p1"><rect x="0" y="0" width="342" height="196" rx="12" /></clipPath>
        <filter id="ha-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <!-- Pencere -->
      <g class="ha-window">
        <rect x="20" y="20" width="740" height="490" rx="20" fill="url(#ha-win)" stroke="#ffffff" stroke-opacity=".12" />
        <circle cx="46" cy="44" r="6" fill="#ff5f57" />
        <circle cx="66" cy="44" r="6" fill="#febc2e" />
        <circle cx="86" cy="44" r="6" fill="#28c840" />
        <rect x="110" y="32" width="96" height="24" rx="8" fill="#ffffff" fill-opacity=".12" />
        <text x="158" y="48" class="ha-tab ha-tab--on">{{ t('art.groupA') }}</text>
        <rect x="214" y="32" width="96" height="24" rx="8" fill="#ffffff" fill-opacity=".04" />
        <text x="262" y="48" class="ha-tab">{{ t('art.groupB') }}</text>
        <text x="736" y="49" class="ha-brand">fut-browser</text>
      </g>

      <!-- 1: Kadro -->
      <g transform="translate(34 72)">
        <g clip-path="url(#ha-p1)">
          <rect width="342" height="196" fill="#0f1738" />
          <rect width="342" height="26" fill="#e8590c" />
          <text x="12" y="17" class="ha-head">{{ t('art.account', { n: 1 }) }}</text>
          <rect x="120" y="6" width="150" height="14" rx="7" fill="#000" fill-opacity=".22" />
          <text x="195" y="16" class="ha-url">{{ t('art.squad') }}</text>
          <g transform="translate(14 34)">
            <rect width="300" height="152" rx="8" fill="url(#ha-pitch)" />
            <rect width="300" height="152" rx="8" fill="url(#ha-stripes)" />
            <g fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.5">
              <rect x="6" y="6" width="288" height="140" rx="4" />
              <line x1="6" y1="76" x2="294" y2="76" />
              <circle cx="150" cy="76" r="18" />
              <rect x="110" y="6" width="80" height="22" />
              <rect x="110" y="124" width="80" height="22" />
            </g>
            <g v-for="([x, y], i) in SQUAD" :key="i" class="ha-player" :style="{ animationDelay: `${i * 0.18}s` }">
              <rect :x="x - 9" :y="y - 12" width="18" height="24" rx="4" :fill="i % 4 === 0 ? 'url(#ha-blue)' : 'url(#ha-gold)'" />
              <rect :x="x - 6" :y="y - 2" width="12" height="2" rx="1" fill="#000" fill-opacity=".25" />
            </g>
          </g>
          <g transform="translate(266 40)">
            <rect width="62" height="40" rx="8" fill="#0b1030" fill-opacity=".85" />
            <text x="31" y="17" class="ha-mini">{{ t('art.rating') }}</text>
            <text x="31" y="33" class="ha-big ha-count">86</text>
          </g>
          <g transform="translate(266 88)">
            <rect width="62" height="40" rx="8" fill="#0b1030" fill-opacity=".85" />
            <text x="31" y="17" class="ha-mini">{{ t('art.chem') }}</text>
            <rect x="8" y="24" width="46" height="6" rx="3" fill="#ffffff" fill-opacity=".15" />
            <rect x="8" y="24" width="46" height="6" rx="3" fill="#b6f23a" class="ha-fill" />
          </g>
        </g>
      </g>

      <!-- 2: Görev (SBC) -->
      <g transform="translate(404 72)">
        <g clip-path="url(#ha-p1)">
          <rect width="342" height="196" fill="#0f1738" />
          <rect width="342" height="26" fill="#9c36b5" />
          <text x="12" y="17" class="ha-head">{{ t('art.account', { n: 2 }) }}</text>
          <rect x="120" y="6" width="150" height="14" rx="7" fill="#000" fill-opacity=".22" />
          <text x="195" y="16" class="ha-url">{{ t('art.sbc') }}</text>
          <text x="16" y="52" class="ha-title">{{ t('art.sbcTitle') }}</text>
          <g v-for="(req, i) in ['req1', 'req2', 'req3']" :key="req" :transform="`translate(16 ${66 + i * 28})`">
            <rect width="200" height="22" rx="6" fill="#ffffff" fill-opacity=".05" />
            <circle cx="12" cy="11" r="7" fill="#ffffff" fill-opacity=".12" />
            <g class="ha-check" :style="{ animationDelay: `${0.6 + i * 0.7}s` }">
              <circle cx="12" cy="11" r="7" fill="#2fbf71" />
              <path d="m8.6 11 2.4 2.4 4-4.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </g>
            <text x="26" y="15" class="ha-row">{{ t(`art.${req}`) }}</text>
          </g>
          <text x="16" y="168" class="ha-mini ha-left">{{ t('art.progress') }}</text>
          <rect x="16" y="174" width="200" height="8" rx="4" fill="#ffffff" fill-opacity=".12" />
          <rect x="16" y="174" width="200" height="8" rx="4" fill="url(#ha-gold)" class="ha-progress" />
          <g transform="translate(236 64)">
            <rect width="92" height="118" rx="12" fill="url(#ha-gold)" class="ha-card-glow" filter="url(#ha-glow)" />
            <rect width="92" height="118" rx="12" fill="url(#ha-gold)" />
            <text x="18" y="30" class="ha-card-r">90</text>
            <text x="18" y="44" class="ha-card-pos">CM</text>
            <circle cx="56" cy="50" r="18" fill="#000" fill-opacity=".14" />
            <rect x="16" y="80" width="60" height="5" rx="2.5" fill="#000" fill-opacity=".2" />
            <rect x="22" y="92" width="48" height="4" rx="2" fill="#000" fill-opacity=".14" />
            <rect x="-40" y="0" width="40" height="118" fill="url(#ha-shine)" class="ha-shine" />
          </g>
        </g>
      </g>

      <!-- 3: Transfer pazarı -->
      <g transform="translate(34 286)">
        <g clip-path="url(#ha-p1)">
          <rect width="342" height="196" fill="#0f1738" />
          <rect width="342" height="26" fill="#0b7285" />
          <text x="12" y="17" class="ha-head">{{ t('art.account', { n: 3 }) }}</text>
          <rect x="120" y="6" width="150" height="14" rx="7" fill="#000" fill-opacity=".22" />
          <text x="195" y="16" class="ha-url">{{ t('art.market') }}</text>
          <rect x="0" y="36" width="342" height="36" fill="#5eead4" fill-opacity=".1" class="ha-scan" />
          <g v-for="(row, i) in MARKET" :key="i" :transform="`translate(14 ${38 + i * 38})`">
            <rect width="314" height="32" rx="8" fill="#ffffff" fill-opacity=".05" />
            <rect x="6" y="4" width="18" height="24" rx="4" :fill="row.c" />
            <text x="36" y="21" class="ha-row ha-strong">{{ row.r }}</text>
            <rect x="62" y="12" width="90" height="6" rx="3" fill="#ffffff" fill-opacity=".18" />
            <circle cx="214" cy="16" r="6" fill="url(#ha-gold)" />
            <text x="226" y="21" class="ha-row ha-price" :style="{ animationDelay: `${i * 0.5}s` }">{{ row.p }}</text>
            <rect x="272" y="7" width="36" height="18" rx="9" fill="#2fbf71" :class="{ 'ha-pulse': i === 0 }" />
            <text x="290" y="20" class="ha-btn">{{ t('art.buy') }}</text>
          </g>
        </g>
      </g>

      <!-- 4: Ödüller -->
      <g transform="translate(404 286)">
        <g clip-path="url(#ha-p1)">
          <rect width="342" height="196" fill="#0f1738" />
          <rect width="342" height="26" fill="#2f9e44" />
          <text x="12" y="17" class="ha-head">{{ t('art.account', { n: 4 }) }}</text>
          <rect x="120" y="6" width="150" height="14" rx="7" fill="#000" fill-opacity=".22" />
          <text x="195" y="16" class="ha-url">{{ t('art.rewards') }}</text>
          <g transform="translate(171 112)">
            <circle r="80" fill="url(#ha-rays)" />
            <g class="ha-rays">
              <path v-for="k in 12" :key="k" d="M0 0 L-7 -90 L7 -90 Z" fill="#f6c744" fill-opacity=".14" :transform="`rotate(${k * 30})`" />
            </g>
            <g class="ha-trophy">
              <path d="M-22 -34h44v20a22 22 0 0 1-44 0z" fill="url(#ha-gold)" />
              <path d="M-22 -28h-12a12 12 0 0 0 12 16M22 -28h12a12 12 0 0 1-12 16" fill="none" stroke="#f6c744" stroke-width="5" />
              <rect x="-5" y="8" width="10" height="12" fill="#d4a017" />
              <rect x="-18" y="20" width="36" height="8" rx="3" fill="url(#ha-gold)" />
            </g>
            <g class="ha-coins">
              <circle cx="-60" cy="30" r="7" fill="url(#ha-gold)" />
              <circle cx="58" cy="-10" r="6" fill="url(#ha-gold)" />
              <circle cx="46" cy="40" r="5" fill="url(#ha-gold)" />
            </g>
            <text y="62" class="ha-gain">+25.000</text>
          </g>
          <g class="ha-sparkles" fill="#fff">
            <path d="M60 60l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
            <path d="M280 54l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5z" />
            <path d="M296 150l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
            <path d="M44 152l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5z" />
          </g>
        </g>
      </g>

      <!-- Pencere dışında yüzen kartlar -->
      <g class="ha-float ha-float--a">
        <g transform="translate(690 0) rotate(10)">
          <rect width="78" height="104" rx="12" fill="url(#ha-gold)" stroke="#fff" stroke-opacity=".4" />
          <text x="14" y="28" class="ha-card-r">94</text>
          <text x="14" y="42" class="ha-card-pos">ST</text>
          <circle cx="48" cy="46" r="16" fill="#000" fill-opacity=".14" />
          <rect x="14" y="72" width="50" height="5" rx="2.5" fill="#000" fill-opacity=".2" />
          <rect x="-30" y="0" width="30" height="104" fill="url(#ha-shine)" class="ha-shine" />
        </g>
      </g>
      <g class="ha-float ha-float--b">
        <g transform="translate(-4 400) rotate(-12)">
          <rect width="72" height="96" rx="12" fill="url(#ha-blue)" stroke="#fff" stroke-opacity=".4" />
          <text x="13" y="26" class="ha-card-r ha-card-r--light">89</text>
          <text x="13" y="40" class="ha-card-pos ha-card-pos--light">CB</text>
          <circle cx="44" cy="44" r="14" fill="#fff" fill-opacity=".18" />
          <rect x="12" y="66" width="48" height="5" rx="2.5" fill="#fff" fill-opacity=".3" />
        </g>
      </g>

      <!-- Yuvarlanan top -->
      <g class="ha-ball">
        <g class="ha-ball-spin">
          <circle r="15" fill="#fff" />
          <path d="M0 -6 5.7 -1.9 3.5 4.9h-7l-2.2-6.8z" fill="#10163a" />
          <path d="M0 -15v9M5.7 -1.9 14 -4.6M3.5 4.9 8.8 12M-3.5 4.9 -8.8 12M-5.7 -1.9 -14 -4.6" stroke="#10163a" stroke-width="1.6" />
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.hero-art {
  position: relative;
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
  filter: drop-shadow(0 30px 60px rgba(0, 0, 0, 0.45));
}

svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

text {
  font-family: var(--font);
}

.ha-tab {
  font-size: 11px;
  font-weight: 700;
  fill: #a9b3d9;
  text-anchor: middle;
}

.ha-tab--on {
  fill: #fff;
}

.ha-brand {
  font-size: 12px;
  font-weight: 800;
  fill: #8be6f5;
  text-anchor: end;
  letter-spacing: 0.04em;
}

.ha-head {
  font-size: 11px;
  font-weight: 800;
  fill: #fff;
}

.ha-url {
  font-size: 9px;
  font-weight: 600;
  fill: #fff;
  fill-opacity: 0.85;
  text-anchor: middle;
}

.ha-title {
  font-size: 13px;
  font-weight: 800;
  fill: #fff;
}

.ha-row {
  font-size: 10px;
  font-weight: 600;
  fill: #d7defa;
}

.ha-strong {
  font-weight: 800;
  fill: #fff;
}

.ha-mini {
  font-size: 8px;
  font-weight: 700;
  fill: #a9b3d9;
  text-anchor: middle;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.ha-left {
  text-anchor: start;
}

.ha-big {
  font-size: 16px;
  font-weight: 900;
  fill: #b6f23a;
  text-anchor: middle;
}

.ha-btn {
  font-size: 8px;
  font-weight: 800;
  fill: #fff;
  text-anchor: middle;
}

.ha-card-r {
  font-size: 22px;
  font-weight: 900;
  fill: #3d2a00;
}

.ha-card-pos {
  font-size: 10px;
  font-weight: 800;
  fill: #3d2a00;
}

.ha-card-r--light,
.ha-card-pos--light {
  fill: #fff;
}

.ha-gain {
  font-size: 15px;
  font-weight: 900;
  fill: #f6c744;
  text-anchor: middle;
  animation: ha-rise 3s ease-in-out infinite;
}

/* --- Hareketler --- */
.ha-player {
  transform-box: fill-box;
  transform-origin: center;
  animation: ha-pop 4.4s ease-in-out infinite;
}

@keyframes ha-pop {
  0%, 100% { transform: scale(1); }
  6% { transform: scale(1.35); }
  12% { transform: scale(1); }
}

.ha-fill {
  transform-box: fill-box;
  transform-origin: left center;
  animation: ha-grow 4.4s ease-in-out infinite;
}

.ha-progress {
  transform-box: fill-box;
  transform-origin: left center;
  animation: ha-grow 3.6s ease-in-out infinite;
}

@keyframes ha-grow {
  0% { transform: scaleX(0.08); }
  70%, 100% { transform: scaleX(1); }
}

.ha-check {
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
  animation: ha-check 3.6s ease-out infinite;
}

@keyframes ha-check {
  0%, 8% { opacity: 0; transform: scale(0.4); }
  16%, 88% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(1); }
}

.ha-card-glow {
  animation: ha-glow 2.4s ease-in-out infinite;
}

@keyframes ha-glow {
  0%, 100% { opacity: 0.25; }
  50% { opacity: 0.8; }
}

.ha-shine {
  animation: ha-shine 3.2s ease-in-out infinite;
}

@keyframes ha-shine {
  0%, 55% { transform: translateX(0); }
  100% { transform: translateX(170px); }
}

.ha-scan {
  animation: ha-scan 4s ease-in-out infinite;
}

@keyframes ha-scan {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(114px); }
}

.ha-price {
  animation: ha-flicker 2s steps(2) infinite;
}

@keyframes ha-flicker {
  0%, 80% { fill: #d7defa; }
  90% { fill: #b6f23a; }
}

.ha-pulse {
  transform-box: fill-box;
  transform-origin: center;
  animation: ha-pulse 1.6s ease-in-out infinite;
}

@keyframes ha-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.12); }
}

.ha-rays {
  animation: ha-spin 14s linear infinite;
}

@keyframes ha-spin {
  to { transform: rotate(360deg); }
}

.ha-trophy {
  animation: ha-bob 3s ease-in-out infinite;
}

@keyframes ha-bob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

.ha-coins {
  animation: ha-bob 2.2s ease-in-out infinite reverse;
}

@keyframes ha-rise {
  0% { opacity: 0; transform: translateY(8px); }
  25%, 70% { opacity: 1; transform: translateY(0); }
  100% { opacity: 0; transform: translateY(-10px); }
}

.ha-sparkles path {
  transform-box: fill-box;
  transform-origin: center;
  animation: ha-twinkle 2.4s ease-in-out infinite;
}

.ha-sparkles path:nth-child(2) { animation-delay: 0.6s; }
.ha-sparkles path:nth-child(3) { animation-delay: 1.2s; }
.ha-sparkles path:nth-child(4) { animation-delay: 1.8s; }

@keyframes ha-twinkle {
  0%, 100% { opacity: 0; transform: scale(0.3); }
  50% { opacity: 1; transform: scale(1); }
}

.ha-float--a {
  animation: ha-float 6s ease-in-out infinite;
}

.ha-float--b {
  animation: ha-float 7s ease-in-out infinite reverse;
}

@keyframes ha-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-14px); }
}

.ha-ball {
  animation: ha-roll 9s cubic-bezier(0.45, 0, 0.55, 1) infinite;
}

@keyframes ha-roll {
  0% { transform: translate(60px, 524px); }
  50% { transform: translate(720px, 524px); }
  100% { transform: translate(60px, 524px); }
}

.ha-ball-spin {
  animation: ha-ball-spin 9s cubic-bezier(0.45, 0, 0.55, 1) infinite;
}

@keyframes ha-ball-spin {
  0% { transform: rotate(0deg); }
  50% { transform: rotate(1440deg); }
  100% { transform: rotate(0deg); }
}

@media (prefers-reduced-motion: reduce) {
  .hero-art * {
    animation: none !important;
  }
  .ha-check {
    opacity: 1;
  }
}
</style>
