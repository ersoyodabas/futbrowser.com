<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useI18n } from 'vue-i18n';
import { LOCALES, applyLocale } from '../i18n/index.js';
import { useAuth } from '../composables/useAuth.js';

const { t, locale } = useI18n();
const { user, isLoggedIn, isAdmin, logout } = useAuth();
const base = import.meta.env.BASE_URL;

// Sayfa kayınca menü koyulaşır
const scrolled = ref(false);
const onScroll = () => (scrolled.value = window.scrollY > 12);
onMounted(() => {
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
});
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll));
</script>

<template>
  <header class="nav" :class="{ 'nav--solid': scrolled }">
    <div class="container nav__inner">
      <a class="brand" href="#top">
        <img :src="`${base}favicon.svg`" alt="" width="32" height="32" />
        <span>fut-browser</span>
      </a>
      <nav class="nav__links">
        <a href="#features">{{ t('nav.features') }}</a>
        <a href="#how">{{ t('nav.how') }}</a>
        <a href="#download">{{ t('nav.download') }}</a>
        <a href="#faq">{{ t('nav.faq') }}</a>
        <a href="#/admin" v-if="isAdmin" class="nav__admin">{{ t('nav.admin') }}</a>
      </nav>
      <div class="nav__user" v-if="isLoggedIn">
        <img v-if="user.pictureUrl" :src="user.pictureUrl" alt="" width="30" height="30" referrerpolicy="no-referrer" :title="user.email" />
        <button type="button" class="nav__btn" @click="logout">{{ t('auth.logout') }}</button>
      </div>
      <a v-else class="nav__btn" href="#download">{{ t('auth.login') }}</a>
      <div class="lang" role="group" :aria-label="t('nav.language')">
        <button v-for="code in LOCALES" :key="code" type="button" :class="{ active: locale === code }" :aria-pressed="locale === code" @click="applyLocale(code)">
          {{ code.toUpperCase() }}
        </button>
      </div>
    </div>
  </header>
</template>
