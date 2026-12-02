<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import UiIcon from './UiIcon.vue';
import { usePlatform } from '../composables/usePlatform.js';
import { useRelease } from '../composables/useRelease.js';
import { useAuth } from '../composables/useAuth.js';
import { useDownload } from '../composables/useDownload.js';

const { t } = useI18n();
const platform = usePlatform();
const release = useRelease();
const { isLoggedIn } = useAuth();
const { download } = useDownload();
const base = import.meta.env.BASE_URL;

const OS_NAMES = { mac: 'macOS', win: 'Windows' };
const primaryLabel = computed(() =>
  platform.value ? t('hero.downloadFor', { os: OS_NAMES[platform.value] }) : t('hero.download'),
);

// Üye ve sistem tanındıysa doğrudan indirir; değilse indirme/giriş bölümüne gider.
function onPrimary() {
  if (isLoggedIn.value && platform.value) download(platform.value);
  else document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' });
}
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
        <button type="button" class="btn btn--primary btn--lg" @click="onPrimary">
          <UiIcon :name="platform || 'download'" :size="22" />
          {{ primaryLabel }}
        </button>
        <a class="btn btn--ghost btn--lg" href="#download">{{ t('hero.otherPlatforms') }}</a>
      </div>
      <p class="hero__meta" v-if="release">{{ t('hero.version', { version: release.version }) }} · {{ t('hero.freeMembership') }}</p>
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
