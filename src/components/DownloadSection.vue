<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import UiIcon from './UiIcon.vue';
import GoogleButton from './GoogleButton.vue';
import { PLATFORMS } from '../config.js';
import { usePlatform } from '../composables/usePlatform.js';
import { useRelease, formatSize } from '../composables/useRelease.js';
import { useAuth } from '../composables/useAuth.js';
import { useDownload } from '../composables/useDownload.js';

const { t, locale } = useI18n();
const platform = usePlatform();
const release = useRelease();
const { user, isLoggedIn, ready, logout } = useAuth();
const { download, busy, error } = useDownload();

// Ziyaretçinin sistemi ilk sırada ve vurgulu gösterilir.
const cards = computed(() => (platform.value === 'win' ? [...PLATFORMS].reverse() : PLATFORMS));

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
        <p class="kicker">{{ t('download.kicker') }}</p>
        <h2>{{ t('download.title') }}</h2>
        <p>{{ t('download.subtitle') }}</p>
      </header>

      <div class="signin signin--glass" v-if="ready && !isLoggedIn">
        <div class="signin__badge"><UiIcon name="spark" :size="18" /> {{ t('hero.freeMembership') }}</div>
        <h3>{{ t('auth.title') }}</h3>
        <p>{{ t('auth.text') }}</p>
        <GoogleButton />
        <small>{{ t('auth.note') }}</small>
      </div>
      <div class="member" v-else-if="isLoggedIn">
        <img v-if="user.pictureUrl" :src="user.pictureUrl" alt="" width="36" height="36" referrerpolicy="no-referrer" />
        <span>{{ t('auth.signedInAs', { name: user.name || user.email }) }}</span>
        <button type="button" class="link-btn" @click="logout">{{ t('auth.logout') }}</button>
      </div>

      <div class="downloads" :class="{ 'downloads--locked': !isLoggedIn }">
        <article
          v-for="os in cards"
          :key="os"
          class="download reveal"
          :class="{ 'download--recommended': platform === os }"
        >
          <span class="badge" v-if="platform === os">{{ t('download.recommended') }}</span>
          <span class="download__shine" aria-hidden="true"></span>
          <div class="download__icon"><UiIcon :name="os" :size="38" /></div>
          <h3>{{ t(`download.${os}.name`) }}</h3>
          <p class="download__detail">{{ t(`download.${os}.detail`) }}</p>
          <p class="download__req">{{ t(`download.${os}.requirement`) }}</p>
          <button type="button" class="btn btn--primary" :disabled="!isLoggedIn || busy === os" @click="download(os)">
            <UiIcon name="download" :size="20" />
            {{ busy === os ? t('download.preparing') : isLoggedIn ? t(`download.${os}.button`) : t('download.loginFirst') }}
          </button>
          <p class="download__size" v-if="release && release.sizes[os]">{{ formatSize(release.sizes[os]) }}</p>
        </article>
      </div>
      <p class="form-error" v-if="error">{{ t(error === 'auth' ? 'download.errorAuth' : 'download.errorFailed') }}</p>
      <p class="downloads__foot" v-if="updated">{{ updated }}</p>
    </div>
  </section>
</template>
