<script setup>
import { useI18n } from 'vue-i18n';
import UiIcon from './UiIcon.vue';

const { t } = useI18n();
const FEATURES = [
  { key: 'accounts', icon: 'jersey', tone: 'gold' },
  { key: 'login', icon: 'key', tone: 'lime' },
  { key: 'grid', icon: 'pitch', tone: 'green' },
  { key: 'squad', icon: 'formation', tone: 'cyan' },
  { key: 'session', icon: 'cards', tone: 'violet' },
  { key: 'groups', icon: 'shield', tone: 'blue' },
  { key: 'extensions', icon: 'puzzle', tone: 'orange' },
  { key: 'resources', icon: 'stopwatch', tone: 'cyan' },
  { key: 'privacy', icon: 'lock', tone: 'lime' },
];
</script>

<template>
  <section class="section" id="features">
    <div class="container">
      <header class="section__head">
        <p class="kicker">{{ t('features.kicker') }}</p>
        <h2>{{ t('features.title') }}</h2>
        <p>{{ t('features.subtitle') }}</p>
      </header>
      <div class="features">
        <article v-for="(f, i) in FEATURES" :key="f.key" class="feature reveal" :class="`tone-${f.tone}`" :style="{ '--d': `${(i % 3) * 80}ms` }">
          <div class="feature__icon"><UiIcon :name="f.icon" :size="28" /></div>
          <h3>{{ t(`features.items.${f.key}.title`) }}</h3>
          <p>{{ t(`features.items.${f.key}.text`) }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
