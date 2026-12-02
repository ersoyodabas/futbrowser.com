<script setup>
import { useI18n } from 'vue-i18n';
import { LOCALES, applyLocale } from '../i18n/index.js';
import { useAuth } from '../composables/useAuth.js';

defineProps({ adminView: { type: Boolean, default: false } });
const { t, locale } = useI18n();
const { user, isLoggedIn, isAdmin, logout } = useAuth();
const base = import.meta.env.BASE_URL;
</script>

<template>
  <header class="nav">
    <div class="container nav__inner">
      <a class="brand" href="#top">
        <img :src="`${base}favicon.svg`" alt="" width="30" height="30" />
        <span>fut-browser</span>
      </a>
      <nav class="nav__links" v-if="!adminView">
        <a href="#features">{{ t('nav.features') }}</a>
        <a href="#download">{{ t('nav.download') }}</a>
        <a href="#install">{{ t('nav.install') }}</a>
        <a href="#faq">{{ t('nav.faq') }}</a>
        <a href="#/admin" v-if="isAdmin">{{ t('nav.admin') }}</a>
      </nav>
      <nav class="nav__links" v-else>
        <a href="#top">{{ t('nav.backToSite') }}</a>
      </nav>
      <div class="nav__user" v-if="isLoggedIn">
        <img v-if="user.pictureUrl" :src="user.pictureUrl" alt="" width="28" height="28" referrerpolicy="no-referrer" :title="user.email" />
        <button type="button" class="nav__logout" @click="logout">{{ t('auth.logout') }}</button>
      </div>
      <a v-else class="nav__login" href="#download">{{ t('auth.login') }}</a>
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
