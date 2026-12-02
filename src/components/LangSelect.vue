<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { LOCALES, applyLocale } from '../i18n/index.js';

// Dil seçimi: bayraklı açılır menü. Dış tıklama ve Esc kapatır; ok tuşlarıyla gezinilir.
const { t, locale } = useI18n();
const base = import.meta.env.BASE_URL;

const META = {
  tr: { name: 'Türkçe', flag: 'tr' },
  en: { name: 'English', flag: 'gb' },
};
const flagSrc = (code) => `${base}img/flags/${META[code]?.flag || code}.svg`;
const current = computed(() => META[locale.value] || META.en);

const open = ref(false);
const root = ref(null);
const items = ref([]);

async function toggle() {
  open.value = !open.value;
  if (open.value) {
    await nextTick();
    items.value[Math.max(LOCALES.indexOf(locale.value), 0)]?.focus();
  }
}

function choose(code) {
  applyLocale(code);
  open.value = false;
  root.value?.querySelector('.lang-select__btn')?.focus();
}

function onKey(e, i) {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    const next = (i + (e.key === 'ArrowDown' ? 1 : -1) + LOCALES.length) % LOCALES.length;
    items.value[next]?.focus();
  }
}

const onDocClick = (e) => {
  if (open.value && root.value && !root.value.contains(e.target)) open.value = false;
};
const onDocKey = (e) => {
  if (open.value && e.key === 'Escape') {
    open.value = false;
    root.value?.querySelector('.lang-select__btn')?.focus();
  }
};
onMounted(() => {
  document.addEventListener('click', onDocClick);
  document.addEventListener('keydown', onDocKey);
});
onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick);
  document.removeEventListener('keydown', onDocKey);
});
</script>

<template>
  <div ref="root" class="lang-select" :class="{ 'lang-select--open': open }">
    <button
      type="button"
      class="lang-select__btn"
      :aria-label="`${t('nav.language')}: ${current.name}`"
      aria-haspopup="listbox"
      :aria-expanded="open"
      @click.stop="toggle"
    >
      <img :src="flagSrc(locale)" alt="" width="22" height="15" />
      <span class="lang-select__code">{{ locale.toUpperCase() }}</span>
      <svg class="lang-select__caret" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
    </button>
    <ul v-show="open" class="lang-select__menu" role="listbox" :aria-label="t('nav.language')">
      <li v-for="(code, i) in LOCALES" :key="code" role="presentation">
        <button
          :ref="(el) => (items[i] = el)"
          type="button"
          role="option"
          class="lang-select__item"
          :class="{ active: locale === code }"
          :aria-selected="locale === code"
          @click="choose(code)"
          @keydown="onKey($event, i)"
        >
          <img :src="flagSrc(code)" alt="" width="22" height="15" />
          <span>{{ META[code]?.name || code }}</span>
          <svg v-if="locale === code" class="lang-select__check" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </button>
      </li>
    </ul>
  </div>
</template>

<style>
.lang-select {
  position: relative;
}

.lang-select__btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 10px;
  border: 1px solid var(--glass-line, rgba(255, 255, 255, 0.14));
  border-radius: 10px;
  background: var(--glass, rgba(255, 255, 255, 0.06));
  color: #fff;
  font: inherit;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.lang-select__btn:hover,
.lang-select--open .lang-select__btn {
  border-color: var(--lime, #b6f23a);
}

.lang-select__btn:focus-visible,
.lang-select__item:focus-visible {
  outline: 3px solid var(--water, #4dd4f0);
  outline-offset: 2px;
}

.lang-select img {
  width: 22px;
  height: 15px;
  object-fit: cover;
  border-radius: 3px;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.25);
  flex: none;
}

.lang-select__caret {
  opacity: 0.7;
  transition: transform 0.15s;
}

.lang-select--open .lang-select__caret {
  transform: rotate(180deg);
}

.lang-select__menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  min-width: 168px;
  margin: 0;
  padding: 6px;
  list-style: none;
  border-radius: 12px;
  background: #0d1430;
  border: 1px solid var(--glass-line, rgba(255, 255, 255, 0.14));
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45);
  z-index: 30;
}

.lang-select__item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 9px 10px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #e8ecff;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
}

.lang-select__item:hover,
.lang-select__item:focus-visible {
  background: rgba(255, 255, 255, 0.08);
}

.lang-select__item.active {
  color: #fff;
}

.lang-select__check {
  margin-left: auto;
  color: var(--lime, #b6f23a);
}
</style>
