import { createI18n } from 'vue-i18n';
import tr from './tr.json';
import en from './en.json';

export const LOCALES = ['tr', 'en'];
const STORAGE_KEY = 'futbrowser.locale';

function initialLocale() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LOCALES.includes(saved)) return saved;
  } catch {}
  const langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
  for (const lang of langs) {
    const code = String(lang).slice(0, 2).toLowerCase();
    if (LOCALES.includes(code)) return code;
  }
  return 'en';
}

export const i18n = createI18n({
  legacy: false,
  locale: initialLocale(),
  fallbackLocale: 'en',
  messages: { tr, en },
});

// Dil değişince <html lang>, sayfa başlığı ve açıklama da güncellenir; seçim tarayıcıda hatırlanır.
export function applyLocale(locale) {
  i18n.global.locale.value = locale;
  try {
    localStorage.setItem(STORAGE_KEY, locale);
  } catch {}
  syncDocument();
}

export function syncDocument() {
  const { t, locale } = i18n.global;
  document.documentElement.lang = locale.value;
  document.title = t('meta.title');
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', t('meta.description'));
}
