<script setup>
import { computed, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import UiIcon from './UiIcon.vue';
import HeroArt from './HeroArt.vue';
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
    <!-- Stadyum arka planı: ışıklar, perspektif saha çizgileri, parçacıklar -->
    <div class="hero__bg" aria-hidden="true">
      <div class="beam beam--l"></div>
      <div class="beam beam--r"></div>
      <svg class="hero__field" viewBox="0 0 1440 420" preserveAspectRatio="none">
        <defs>
          <linearGradient id="hf-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#16a34a" stop-opacity="0" />
            <stop offset="1" stop-color="#16a34a" stop-opacity=".35" />
          </linearGradient>
        </defs>
        <path d="M420 0 H1020 L1440 420 H0 Z" fill="url(#hf-fade)" />
        <g fill="none" stroke="#b6f23a" stroke-opacity=".35" stroke-width="2">
          <path d="M420 0 H1020 L1440 420 H0 Z" />
          <path d="M210 210 H1230" />
          <ellipse cx="720" cy="210" rx="190" ry="44" class="hero__circle" />
          <path d="M560 0 L470 90 H970 L880 0" />
        </g>
      </svg>
      <span v-for="n in 18" :key="n" class="dot" :style="{ '--i': n }"></span>
    </div>

    <div class="container hero__inner">
      <div class="hero__copy">
        <p class="eyebrow"><span class="eyebrow__dot"></span>{{ t('hero.eyebrow') }}</p>
        <h1>
          {{ t('hero.title') }}
          <span class="accent">{{ t('hero.titleAccent') }}</span>
        </h1>
        <p class="hero__subtitle">{{ t('hero.subtitle') }}</p>
        <ul class="hero__chips">
          <li v-for="c in ['login', 'squad', 'sbc', 'market']" :key="c"><UiIcon name="check" :size="16" />{{ t(`hero.chips.${c}`) }}</li>
        </ul>
        <div class="hero__actions">
          <button type="button" class="btn btn--glow btn--lg" @click="onPrimary">
            <UiIcon :name="platform || 'download'" :size="22" />
            {{ primaryLabel }}
          </button>
          <a class="btn btn--glass btn--lg" href="#features">{{ t('hero.explore') }} <UiIcon name="arrow" :size="18" /></a>
        </div>
        <p class="hero__meta">
          <span v-if="release">{{ t('hero.version', { version: release.version }) }} · </span>{{ t('hero.freeMembership') }}
        </p>
      </div>
      <div class="hero__art">
        <HeroArt />
      </div>
    </div>

    <div class="container">
      <ul class="stats" ref="statsEl">
        <li v-for="(s, i) in STATS" :key="s.key">
          <b>{{ shown[i] }}{{ t(`stats.${s.key}.unit`) }}</b>
          <span>{{ t(`stats.${s.key}.label`) }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>
