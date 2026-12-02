<script setup>
import { onMounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { GOOGLE_CLIENT_ID } from '../config.js';
import { useAuth } from '../composables/useAuth.js';

// "Google ile giriş yap" düğmesi (Google Identity Services). Düğme Google'ın kendi iframe'idir; parola bize hiç gelmez.
const props = defineProps({ width: { type: Number, default: 300 } });
const { locale } = useI18n();
const { loginWithGoogle } = useAuth();
const el = ref(null);
const failed = ref(false);
const pending = ref(false);

let scriptPromise = null;
function loadScript() {
  if (window.google?.accounts?.id) return Promise.resolve();
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://accounts.google.com/gsi/client';
      s.async = true;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  return scriptPromise;
}

async function onCredential(response) {
  pending.value = true;
  failed.value = false;
  try {
    await loginWithGoogle(response.credential);
  } catch {
    failed.value = true;
  } finally {
    pending.value = false;
  }
}

async function render() {
  if (!GOOGLE_CLIENT_ID) {
    failed.value = true;
    return;
  }
  try {
    await loadScript();
    window.google.accounts.id.initialize({ client_id: GOOGLE_CLIENT_ID, callback: onCredential, ux_mode: 'popup' });
    if (el.value) {
      el.value.innerHTML = '';
      window.google.accounts.id.renderButton(el.value, {
        theme: 'filled_blue',
        size: 'large',
        shape: 'pill',
        text: 'continue_with',
        width: props.width,
        locale: locale.value,
      });
    }
  } catch {
    failed.value = true;
  }
}

onMounted(render);
watch(locale, render);
</script>

<template>
  <div class="gbtn">
    <div ref="el" :class="{ 'gbtn--pending': pending }"></div>
    <p v-if="failed" class="gbtn__error">{{ $t('auth.error') }}</p>
  </div>
</template>
