<script setup>
import { useI18n } from 'vue-i18n';
import { LOCALES, applyLocale } from '../i18n/index.js';

const { t, locale } = useI18n();
const base = import.meta.env.BASE_URL;
</script>

<template>
  <header class="nav">
    <div class="container nav__inner">
      <a class="brand" href="#top">
        <img :src="`${base}favicon.svg`" alt="" width="30" height="30" />
        <span>fut-browser</span>
      </a>
      <nav class="nav__links" :aria-label="t('nav.features')">
        <a href="#features">{{ t('nav.features') }}</a>
        <a href="#download">{{ t('nav.download') }}</a>
        <a href="#install">{{ t('nav.install') }}</a>
        <a href="#faq">{{ t('nav.faq') }}</a>
      </nav>
      <div class="lang" role="group" :aria-label="t('nav.language')">
        <button
          v-for="code in LOCALES"
          :key="code"
          type="button"
          :class="{ active: locale === code }"
          :aria-pressed="locale === code"
          @click="applyLocale(code)"
        >
          {{ code.toUpperCase() }}
        </button>
      </div>
    </div>
  </header>
</template>
