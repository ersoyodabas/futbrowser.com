import { ref } from 'vue';
import { api } from '../api.js';

// En son sürüm: numara, tarih, notlar ve dosya boyutları (API'den). Erişilemezse sessizce gizlenir.
const release = ref(null);
let started = false;

export function useRelease() {
  if (!started) {
    started = true;
    api('/api/releases/latest', { auth: false })
      .then((data) => {
        release.value = {
          version: data.version,
          date: data.publishedAt ? new Date(data.publishedAt) : null,
          notes: data.notes,
          sizes: data.sizes || {},
        };
      })
      .catch(() => {});
  }
  return release;
}

export function formatSize(bytes) {
  if (!bytes) return '';
  return `${Math.round(bytes / (1024 * 1024))} MB`;
}
