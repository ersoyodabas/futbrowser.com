<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { LOCALES, applyLocale } from '../../i18n/index.js';
import { useAuth } from '../../composables/useAuth.js';
import GoogleButton from '../GoogleButton.vue';
import AdminOverview from './AdminOverview.vue';
import AdminUsers from './AdminUsers.vue';
import AdminReleases from './AdminReleases.vue';

// Yönetim paneli düzeni: solda menü, sağda seçili sayfa. Yalnızca veritabanındaki rolü "admin" olan üyeye açılır.
const props = defineProps({ page: { type: String, default: 'overview' } });
const { t, locale } = useI18n();
const { user, ready, isLoggedIn, isAdmin, logout } = useAuth();
const base = import.meta.env.BASE_URL;

const pages = {
  overview: { component: AdminOverview, icon: 'M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z' },
  users: {
    component: AdminUsers,
    icon: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5C15 14.17 10.33 13 8 13zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',
  },
  releases: {
    component: AdminReleases,
    icon: 'M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z',
  },
};
const current = computed(() => pages[props.page] || pages.overview);
const pageKey = computed(() => (pages[props.page] ? props.page : 'overview'));
</script>

<template>
  <div v-if="!ready" class="admin-gate"><p class="muted">{{ t('admin.loading') }}</p></div>

  <div v-else-if="!isLoggedIn || !isAdmin" class="admin-gate">
    <div class="signin">
      <img :src="`${base}favicon.svg`" alt="" width="44" height="44" />
      <h3>{{ t('admin.title') }}</h3>
      <template v-if="!isLoggedIn">
        <p>{{ t('admin.loginRequired') }}</p>
        <GoogleButton />
      </template>
      <template v-else>
        <p class="form-error">{{ t('admin.notAdmin') }}</p>
        <button type="button" class="link-btn" @click="logout">{{ t('auth.logout') }}</button>
      </template>
      <a class="link-btn" href="#top">{{ t('nav.backToSite') }}</a>
    </div>
  </div>

  <div v-else class="admin-shell">
    <aside class="admin-side">
      <a class="admin-side__brand" href="#/admin">
        <img :src="`${base}favicon.svg`" alt="" width="30" height="30" />
        <span>fut-browser<small>{{ t('admin.panel') }}</small></span>
      </a>

      <nav class="admin-side__nav" :aria-label="t('admin.title')">
        <a
          v-for="(p, key) in pages"
          :key="key"
          :href="key === 'overview' ? '#/admin' : `#/admin/${key}`"
          :class="{ active: pageKey === key }"
          :aria-current="pageKey === key ? 'page' : undefined"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path :d="p.icon" fill="currentColor" /></svg>
          {{ t(`admin.nav.${key}`) }}
        </a>
      </nav>

      <div class="admin-side__foot">
        <a class="admin-side__back" href="#top">← {{ t('nav.backToSite') }}</a>
        <div class="lang lang--dark" role="group" :aria-label="t('nav.language')">
          <button v-for="code in LOCALES" :key="code" type="button" :class="{ active: locale === code }" @click="applyLocale(code)">
            {{ code.toUpperCase() }}
          </button>
        </div>
        <div class="admin-side__user">
          <img v-if="user.pictureUrl" :src="user.pictureUrl" alt="" width="34" height="34" referrerpolicy="no-referrer" />
          <div>
            <b>{{ user.name || user.email }}</b>
            <small>{{ user.email }}</small>
          </div>
        </div>
        <button type="button" class="admin-side__logout" @click="logout">{{ t('auth.logout') }}</button>
      </div>
    </aside>

    <main class="admin-main">
      <component :is="current.component" :key="pageKey" />
    </main>
  </div>
</template>
