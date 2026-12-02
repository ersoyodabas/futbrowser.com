<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import UiIcon from './UiIcon.vue';
import { DOWNLOADS, RELEASES_PAGE } from '../config.js';
import { usePlatform } from '../composables/usePlatform.js';
import { useRelease, formatSize } from '../composables/useRelease.js';

const { t, locale } = useI18n();
const platform = usePlatform();
const release = useRelease();

// Ziyaretçinin sistemi ilk sırada ve vurgulu gösterilir.
const cards = computed(() => {
  const list = ['mac', 'win'];
  return platform.value === 'win' ? list.reverse() : list;
});

const updated = computed(() => {
  const r = release.value;
  if (!r || !r.date) return '';
  const date = r.date.toLocaleDateString(locale.value === 'tr' ? 'tr-TR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  return t('download.updated', { version: r.version, date });
});
</script>

<template>
  <section class="section section--tint" id="download">
    <div class="container">
      <header class="section__head">
        <h2>{{ t('download.title') }}</h2>
        <p>{{ t('download.subtitle') }}</p>
      </header>
      <div class="downloads">
        <article
          v-for="os in cards"
          :key="os"
          class="download"
          :class="{ 'download--recommended': platform === os }"
        >
          <span class="badge" v-if="platform === os">{{ t('download.recommended') }}</span>
          <div class="download__icon"><UiIcon :name="os" :size="36" /></div>
          <h3>{{ t(`download.${os}.name`) }}</h3>
          <p class="download__detail">{{ t(`download.${os}.detail`) }}</p>
          <p class="download__req">{{ t(`download.${os}.requirement`) }}</p>
          <a class="btn btn--primary" :href="DOWNLOADS[os].url">
            <UiIcon name="download" :size="20" />
            {{ t(`download.${os}.button`) }}
          </a>
          <p class="download__size" v-if="release && release.sizes[os]">{{ formatSize(release.sizes[os]) }}</p>
        </article>
      </div>
      <p class="downloads__foot">
        <span v-if="updated">{{ updated }} · </span>
        <a :href="RELEASES_PAGE" target="_blank" rel="noopener">{{ t('download.allReleases') }}</a>
      </p>
    </div>
  </section>
</template>
