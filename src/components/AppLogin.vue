<script setup>
import { computed, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { api, ApiError } from '../api.js';
import { useAuth } from '../composables/useAuth.js';
import GoogleButton from './GoogleButton.vue';

// Masaüstü uygulamasının Google girişi: uygulama bu sayfayı sistem tarayıcısında
//   #/app-login?port=<yerel port>&state=<rastgele>&challenge=<PKCE S256>
// ile açar. Üye Google ile giriş yapıp "Devam et" deyince API'den tek kullanımlık kod alınır ve tarayıcı
// http://127.0.0.1:<port>/callback?code=…&state=… adresine (uygulamanın kendi yerel sunucusu) yönlendirilir.
// Kod, uygulamanın elindeki PKCE doğrulayıcısı olmadan işe yaramaz; başka bir yere gönderilmez.
const props = defineProps({ query: { type: String, default: '' } });
const { t } = useI18n();
const { user, ready, isLoggedIn, logout } = useAuth();
const base = import.meta.env.BASE_URL;

const params = computed(() => {
  const q = new URLSearchParams(props.query);
  const port = Number(q.get('port'));
  const state = q.get('state') || '';
  const challenge = q.get('challenge') || '';
  const valid =
    Number.isInteger(port) && port >= 1024 && port <= 65535 && /^[A-Za-z0-9_-]{16,128}$/.test(state) && /^[A-Za-z0-9_-]{43}$/.test(challenge);
  return valid ? { port, state, challenge } : null;
});

const status = ref('idle'); // idle | pending | done | error
const error = ref('');

async function proceed() {
  if (!params.value || status.value === 'pending') return;
  status.value = 'pending';
  error.value = '';
  try {
    const { code } = await api('/api/auth/app-code', { method: 'POST', body: { codeChallenge: params.value.challenge } });
    const target = new URL(`http://127.0.0.1:${params.value.port}/callback`);
    target.searchParams.set('code', code);
    target.searchParams.set('state', params.value.state);
    status.value = 'done';
    window.location.assign(target.toString());
  } catch (e) {
    status.value = 'error';
    if (e instanceof ApiError && e.status === 401) {
      logout(); // site oturumunun süresi dolmuş: yeniden Google girişi
      error.value = t('appLogin.expired');
    } else error.value = t('appLogin.failed');
  }
}

function switchAccount() {
  status.value = 'idle';
  logout();
}

// Yeni giriş yapıldığında (Google düğmesi) beklemeden uygulamaya dön.
let wasLoggedIn = null;
watch(
  [ready, isLoggedIn],
  ([r, logged]) => {
    if (!r) return;
    if (wasLoggedIn === false && logged) proceed();
    wasLoggedIn = logged;
  },
  { immediate: true },
);
</script>

<template>
  <div class="admin-gate">
    <div class="signin app-login">
      <img :src="`${base}favicon.svg`" alt="" width="48" height="48" />
      <h3>{{ t('appLogin.title') }}</h3>

      <p v-if="!params" class="form-error">{{ t('appLogin.invalid') }}</p>

      <p v-else-if="!ready" class="muted">{{ t('admin.loading') }}</p>

      <template v-else-if="status === 'done'">
        <p class="app-login__ok">✓ {{ t('appLogin.done') }}</p>
        <small>{{ t('appLogin.doneHint') }}</small>
      </template>

      <template v-else-if="!isLoggedIn">
        <p>{{ t('appLogin.text') }}</p>
        <GoogleButton />
        <small>{{ t('auth.note') }}</small>
      </template>

      <template v-else>
        <p>{{ t('appLogin.confirm') }}</p>
        <div class="app-login__user">
          <img v-if="user.pictureUrl" :src="user.pictureUrl" alt="" width="40" height="40" referrerpolicy="no-referrer" />
          <span v-else class="app-login__initial">{{ (user.name || user.email).slice(0, 1).toUpperCase() }}</span>
          <div>
            <strong>{{ user.name || user.email }}</strong>
            <small>{{ user.email }}</small>
          </div>
        </div>
        <button type="button" class="btn btn--primary" :disabled="status === 'pending'" @click="proceed">
          {{ status === 'pending' ? t('appLogin.pending') : t('appLogin.continue') }}
        </button>
        <button type="button" class="link-btn" @click="switchAccount">{{ t('appLogin.switch') }}</button>
      </template>

      <p v-if="error" class="form-error">{{ error }}</p>
    </div>
  </div>
</template>
