import { ref } from 'vue';
import { api } from '../api.js';
import { useAuth } from './useAuth.js';

// Üye indirmesi: API giriş yapmış kullanıcıya kısa ömürlü imzalı bir indirme adresi verir; tarayıcı oraya yönlenir.
const busy = ref(null); // indirilmekte olan platform
const error = ref('');

export function useDownload() {
  const { isLoggedIn } = useAuth();

  async function download(platform) {
    error.value = '';
    if (!isLoggedIn.value) {
      document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    busy.value = platform;
    try {
      const { url } = await api(`/api/downloads/${platform}`, { method: 'POST' });
      window.location.href = url;
    } catch (e) {
      error.value = e.status === 401 ? 'auth' : 'failed';
    } finally {
      setTimeout(() => (busy.value = null), 1500);
    }
  }

  return { download, busy, error };
}
