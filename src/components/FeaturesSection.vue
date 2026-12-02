<script setup>
import { useI18n } from 'vue-i18n';
import UiIcon from './UiIcon.vue';

const { t } = useI18n();
const FEATURES = ['profiles', 'grid', 'groups', 'session', 'passwords', 'extensions', 'resources', 'privacy'];
</script>

<template>
  <section class="section" id="features">
    <div class="container">
      <header class="section__head">
        <h2>{{ t('features.title') }}</h2>
        <p>{{ t('features.subtitle') }}</p>
      </header>
      <div class="features">
        <article class="feature" v-for="key in FEATURES" :key="key">
          <div class="feature__icon"><UiIcon :name="key" /></div>
          <h3>{{ t(`features.items.${key}.title`) }}</h3>
          <p>{{ t(`features.items.${key}.text`) }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
