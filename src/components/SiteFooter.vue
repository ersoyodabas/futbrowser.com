<script setup>
import { useI18n } from 'vue-i18n';
import { RELEASES_PAGE } from '../config.js';

const { t } = useI18n();
const base = import.meta.env.BASE_URL;
const year = new Date().getFullYear();
</script>

<template>
  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__brand">
        <img :src="`${base}favicon.svg`" alt="" width="26" height="26" />
        <span>{{ t('footer.rights', { year }) }}</span>
      </div>
      <nav class="footer__links">
        <a :href="`${base}privacy/`">{{ t('footer.privacy') }}</a>
        <a :href="RELEASES_PAGE" target="_blank" rel="noopener">{{ t('footer.releases') }}</a>
      </nav>
    </div>
    <div class="container">
      <p class="footer__disclaimer">{{ t('footer.disclaimer') }}</p>
    </div>
  </footer>
</template>
