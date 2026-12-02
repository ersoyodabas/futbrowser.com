<script setup>
import { computed, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import UiIcon from './UiIcon.vue';
import HeroArt from './HeroArt.vue';
import BrandLockup from './BrandLockup.vue';
import { usePlatform } from '../composables/usePlatform.js';
import { useRelease } from '../composables/useRelease.js';
import { useAuth } from '../composables/useAuth.js';
import { useDownload } from '../composables/useDownload.js';

const { t } = useI18n();
const platform = usePlatform();
const release = useRelease();
const { isLoggedIn } = useAuth();
const { download } = useDownload();

const OS_NAMES = { mac: 'macOS', win: 'Windows' };
const primaryLabel = computed(() =>
  platform.value ? t('hero.downloadFor', { os: OS_NAMES[platform.value] }) : t('hero.download'),
);

// Üye ve sistem tanındıysa doğrudan indirir; değilse indirme/giriş bölümüne gider.
function onPrimary() {
  if (isLoggedIn.value && platform.value) download(platform.value);
  else document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' });
}

// Sayaçlar görününce sayar
const STATS = [
  { key: 'profiles', to: 100, suffix: '' },
  { key: 'login', to: 1, suffix: '' },
  { key: 'views', to: 2, suffix: '' },
  { key: 'ads', to: 0, suffix: '' },
];
const shown = ref(STATS.map(() => 0));
const statsEl = ref(null);
onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const run = () => {
    if (reduce) return (shown.value = STATS.map((s) => s.to));
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / 1400);
      const e = 1 - Math.pow(1 - p, 3);
      shown.value = STATS.map((s) => Math.round(s.to * e));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (!('IntersectionObserver' in window) || !statsEl.value) return run();
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      io.disconnect();
      run();
    }
  });
  io.observe(statsEl.value);
});
</script>

<template>
  <section class="hero" id="top">
    <!-- Arka plan: mavi-turkuaz-yeşil geçiş üzerinde çapraz ışık şeritleri -->
    <div class="hero__bg" aria-hidden="true">
      <svg class="hero__streaks" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="hs-a" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stop-color="#b4fcd3" stop-opacity="0" />
            <stop offset=".55" stop-color="#b4fcd3" stop-opacity=".55" />
            <stop offset="1" stop-color="#e9fff3" stop-opacity=".9" />
          </linearGradient>
          <linearGradient id="hs-b" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#59bf83" stop-opacity="0" />
            <stop offset="1" stop-color="#7fe0a8" stop-opacity=".7" />
          </linearGradient>
          <filter id="hs-blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="18" /></filter>
          <filter id="hs-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" /></filter>
        </defs>
        <g class="hero__streak hero__streak--1" filter="url(#hs-blur)">
          <path d="M-100 760 L1540 520 L1540 640 L-100 900 Z" fill="url(#hs-b)" />
        </g>
        <g class="hero__streak hero__streak--2" filter="url(#hs-blur)">
          <path d="M260 0 L460 0 L-40 900 L-240 900 Z" fill="#3f8991" opacity=".55" />
          <path d="M1180 900 L1540 330 L1540 470 L1300 900 Z" fill="url(#hs-a)" />
        </g>
        <g class="hero__streak hero__streak--3" filter="url(#hs-soft)">
          <path d="M1060 420 L1540 250 L1540 268 L1072 434 Z" fill="#e9fff3" opacity=".8" />
          <path d="M1120 470 L1540 620 L1540 660 L1110 490 Z" fill="#e9fff3" opacity=".55" />
        </g>
      </svg>
    </div>

    <div class="container">
      <div class="hero__card">
        <div class="hero__art">
          <HeroArt />
        </div>
        <div class="hero__copy">
          <BrandLockup />
          <p class="eyebrow">{{ t('hero.eyebrow') }}</p>
          <h1>
            {{ t('hero.title') }}
            <span class="accent">{{ t('hero.titleAccent') }}</span>
          </h1>
          <p class="hero__subtitle">{{ t('hero.subtitle') }}</p>
          <div class="hero__actions">
            <button type="button" class="btn btn--action btn--lg" @click="onPrimary">
              <UiIcon :name="platform || 'download'" :size="20" />
              {{ primaryLabel }}
            </button>
          </div>
          <a class="hero__more" href="#features">{{ t('hero.explore') }}</a>
          <p class="hero__meta">
            <span v-if="release">{{ t('hero.version', { version: release.version }) }} · </span>{{ t('hero.freeMembership') }}
          </p>
        </div>
      </div>

      <ul class="stats" ref="statsEl">
        <li v-for="(s, i) in STATS" :key="s.key">
          <b>{{ shown[i] }}{{ t(`stats.${s.key}.unit`) }}</b>
          <span>{{ t(`stats.${s.key}.label`) }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>
