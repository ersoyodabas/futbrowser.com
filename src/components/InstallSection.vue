<script setup>
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import UiIcon from './UiIcon.vue';

const { t, tm, rt } = useI18n();
const XATTR = 'xattr -cr /Applications/fut-browser.app';
const copied = ref(false);

async function copyCommand() {
  try {
    await navigator.clipboard.writeText(XATTR);
    copied.value = true;
    setTimeout(() => (copied.value = false), 1800);
  } catch {}
}
</script>

<template>
  <section class="section section--dark" id="install">
    <div class="container">
      <header class="section__head">
        <p class="kicker">{{ t('install.kicker') }}</p>
        <h2>{{ t('install.title') }}</h2>
        <p>{{ t('install.subtitle') }}</p>
      </header>
      <div class="install">
        <article class="install__card reveal">
          <h3><UiIcon name="mac" :size="22" /> {{ t('install.mac.title') }}</h3>
          <ol>
            <li v-for="(step, i) in tm('install.mac.steps')" :key="i">{{ rt(step) }}</li>
          </ol>
          <div class="note">
            <strong>{{ t('install.mac.damagedTitle') }}</strong>
            <p>{{ t('install.mac.damagedText') }}</p>
            <div class="code">
              <code>{{ XATTR }}</code>
              <button type="button" @click="copyCommand">
                <UiIcon :name="copied ? 'check' : 'copy'" :size="16" />
                {{ copied ? t('install.copied') : t('install.copy') }}
              </button>
            </div>
          </div>
        </article>
        <article class="install__card reveal">
          <h3><UiIcon name="win" :size="22" /> {{ t('install.win.title') }}</h3>
          <ol>
            <li v-for="(step, i) in tm('install.win.steps')" :key="i">{{ rt(step) }}</li>
          </ol>
        </article>
      </div>
    </div>
  </section>
</template>
