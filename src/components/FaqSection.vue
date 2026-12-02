<script setup>
import { useI18n } from 'vue-i18n';
import UiIcon from './UiIcon.vue';

const { t, tm, rt } = useI18n();
</script>

<template>
  <section class="section" id="faq">
    <div class="container container--narrow">
      <header class="section__head">
        <p class="kicker">{{ t('faq.kicker') }}</p>
        <h2>{{ t('faq.title') }}</h2>
      </header>
      <details class="faq" v-for="(item, i) in tm('faq.items')" :key="i">
        <summary>
          {{ rt(item.q) }}
          <UiIcon name="chevron" :size="20" />
        </summary>
        <p>{{ rt(item.a) }}</p>
      </details>
    </div>
  </section>
</template>
