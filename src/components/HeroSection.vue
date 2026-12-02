<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import UiIcon from './UiIcon.vue';
import { DOWNLOADS } from '../config.js';
import { usePlatform } from '../composables/usePlatform.js';
import { useRelease } from '../composables/useRelease.js';

const { t } = useI18n();
const platform = usePlatform();
const release = useRelease();
const base = import.meta.env.BASE_URL;

const OS_NAMES = { mac: 'macOS', win: 'Windows' };
// Tanınan sistemde doğrudan dosya indirilir; diğerlerinde (Linux, mobil) indirme bölümüne gidilir.
const primary = computed(() =>
  platform.value
    ? { href: DOWNLOADS[platform.value].url, label: t('hero.downloadFor', { os: OS_NAMES[platform.value] }), icon: platform.value }
    : { href: '#download', label: t('hero.download'), icon: 'download' },
);
</script>

<template>
  <section class="hero" id="top">
    <div class="container hero__inner">
      <p class="eyebrow">{{ t('hero.eyebrow') }}</p>
      <h1>
        {{ t('hero.title') }}<br />
        <span class="accent">{{ t('hero.titleAccent') }}</span>
      </h1>
      <p class="hero__subtitle">{{ t('hero.subtitle') }}</p>
      <div class="hero__actions">
        <a class="btn btn--primary btn--lg" :href="primary.href">
          <UiIcon :name="primary.icon" :size="22" />
          {{ primary.label }}
        </a>
        <a class="btn btn--ghost btn--lg" href="#download">{{ t('hero.otherPlatforms') }}</a>
      </div>
      <p class="hero__meta" v-if="release">{{ t('hero.version', { version: release.version }) }}</p>
    </div>
    <div class="container">
      <figure class="window">
        <img
          :src="`${base}img/screenshot-grid.jpg`"
          :alt="t('hero.screenshotAlt')"
          width="1586"
          height="820"
          fetchpriority="high"
        />
      </figure>
    </div>
  </section>
</template>
