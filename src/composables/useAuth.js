import { ref, computed } from 'vue';
import { api, getToken, setToken } from '../api.js';

// Üyelik durumu (tüm bileşenler aynı nesneyi paylaşır). Ücretsiz üyelik = Google hesabıyla giriş.
const user = ref(null);
const ready = ref(false);
let loading = null;

async function loadMe() {
  if (!getToken()) {
    ready.value = true;
    return;
  }
  try {
    user.value = await api('/api/me');
  } catch {
    user.value = null;
    setToken(null);
  } finally {
    ready.value = true;
  }
}

// Google Identity Services'ın verdiği ID token API'de doğrulanır, karşılığında kendi oturum anahtarımız alınır.
async function loginWithGoogle(credential) {
  const data = await api('/api/auth/google', { method: 'POST', body: { credential }, auth: false });
  setToken(data.token);
  user.value = data.user;
  return data.user;
}

function logout() {
  setToken(null);
  user.value = null;
  if (window.google?.accounts?.id) window.google.accounts.id.disableAutoSelect();
}

export function useAuth() {
  if (!loading) loading = loadMe();
  return {
    user,
    ready,
    isLoggedIn: computed(() => Boolean(user.value)),
    isAdmin: computed(() => Boolean(user.value?.isAdmin)),
    loginWithGoogle,
    logout,
  };
}
