<script setup>
import { useI18n } from 'vue-i18n';
import UiIcon from './UiIcon.vue';

// Nasıl çalışır: üç adım, aralarında pas çizgisi ve giden top.
const { t } = useI18n();
const STEPS = [
  { key: 'join', icon: 'user' },
  { key: 'add', icon: 'jersey' },
  { key: 'play', icon: 'trophy' },
];
</script>

<template>
  <section class="section section--pitch" id="how">
    <div class="container">
      <header class="section__head">
        <p class="kicker">{{ t('how.kicker') }}</p>
        <h2>{{ t('how.title') }}</h2>
        <p>{{ t('how.subtitle') }}</p>
      </header>
      <div class="how">
        <svg class="how__pass" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">
          <path id="how-path" d="M120 80 C 300 0, 400 0, 500 60 S 760 130, 880 50" fill="none" stroke="#b6f23a" stroke-opacity=".5" stroke-width="3" stroke-dasharray="10 12" class="how__dash" />
          <g class="how__ball">
            <circle r="11" fill="#fff" />
            <path d="M0 -4.4 4.2 -1.4 2.6 3.6h-5.2l-1.6-5z" fill="#10163a" />
            <animateMotion dur="5s" repeatCount="indefinite" rotate="auto" keyPoints="0;1;1" keyTimes="0;0.8;1" calcMode="linear">
              <mpath href="#how-path" />
            </animateMotion>
          </g>
        </svg>
        <ol class="how__steps">
          <li v-for="(s, i) in STEPS" :key="s.key" class="step reveal" :style="{ '--d': `${i * 120}ms` }">
            <span class="step__num">{{ i + 1 }}</span>
            <div class="step__icon"><UiIcon :name="s.icon" :size="30" /></div>
            <h3>{{ t(`how.steps.${s.key}.title`) }}</h3>
            <p>{{ t(`how.steps.${s.key}.text`) }}</p>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
