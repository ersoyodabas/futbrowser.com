import { ref } from 'vue';
import { LATEST_RELEASE_API, DOWNLOADS } from '../config.js';

// En son sürümün numarası, tarihi ve dosya boyutları (yalnızca bilgi amaçlı).
// İndirme butonları buna bağlı değildir: API erişilemezse (ağ hatası, saatlik sınır, henüz sürüm yok) sessizce gizlenir.
const release = ref(null);
let started = false;

function fetchRelease() {
  if (started) return;
  started = true;
  fetch(LATEST_RELEASE_API, { headers: { Accept: 'application/vnd.github+json' } })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data || !data.tag_name) return;
      const sizeOf = (file) => {
        const asset = (data.assets || []).find((a) => a.name === file);
        return asset ? asset.size : null;
      };
      release.value = {
        version: String(data.tag_name).replace(/^v/, ''),
        date: data.published_at ? new Date(data.published_at) : null,
        sizes: {
          mac: sizeOf(DOWNLOADS.mac.file),
          win: sizeOf(DOWNLOADS.win.file),
        },
      };
    })
    .catch(() => {});
}

export function useRelease() {
  fetchRelease();
  return release;
}

export function formatSize(bytes) {
  if (!bytes) return '';
  return `${Math.round(bytes / (1024 * 1024))} MB`;
}
