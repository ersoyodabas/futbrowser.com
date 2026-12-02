<script setup>
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
const base = import.meta.env.BASE_URL;
const year = new Date().getFullYear();
</script>

<template>
  <footer class="footer">
    <svg class="footer__wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 30 C 240 0 480 60 720 30 S 1200 0 1440 30 V60 H0 Z" fill="currentColor" />
    </svg>
    <div class="container footer__inner">
      <div class="footer__brand">
        <img :src="`${base}favicon.svg`" alt="" width="28" height="28" />
        <span>{{ t('footer.rights', { year }) }}</span>
      </div>
      <nav class="footer__links">
        <a href="#features">{{ t('nav.features') }}</a>
        <a href="#download">{{ t('nav.download') }}</a>
        <a href="#faq">{{ t('nav.faq') }}</a>
        <a :href="`${base}privacy/`">{{ t('footer.privacy') }}</a>
      </nav>
    </div>
    <div class="container">
      <p class="footer__disclaimer">{{ t('footer.disclaimer') }}</p>
    </div>
  </footer>
</template>
