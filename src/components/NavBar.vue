<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useI18n } from 'vue-i18n';
import LangSelect from './LangSelect.vue';
import { useAuth } from '../composables/useAuth.js';

const { t } = useI18n();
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
        <span>FutBrowser</span>
      </a>
      <nav class="nav__links">
        <a href="#features">{{ t('nav.features') }}</a>
        <a href="#how">{{ t('nav.how') }}</a>
        <a href="#download">{{ t('nav.download') }}</a>
        <a href="#faq">{{ t('nav.faq') }}</a>
        <a href="#/admin" v-if="isAdmin" class="nav__admin">{{ t('nav.admin') }}</a>
      </nav>
      <!-- Sağda: dil seçimi, en sağda giriş / üye -->
      <div class="nav__end">
        <LangSelect />
        <div class="nav__user" v-if="isLoggedIn">
          <img v-if="user.pictureUrl" :src="user.pictureUrl" alt="" width="30" height="30" referrerpolicy="no-referrer" :title="user.email" />
          <button type="button" class="nav__btn" @click="logout">{{ t('auth.logout') }}</button>
        </div>
        <a v-else class="btn btn--action nav__login" href="#download">{{ t('nav.login') }}</a>
      </div>
    </div>
  </header>
</template>
