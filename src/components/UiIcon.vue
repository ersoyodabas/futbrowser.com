<script setup>
// Basit çizgi ikonları (24×24, currentColor). Marka logosu kullanılmaz.
defineProps({ name: { type: String, required: true }, size: { type: [Number, String], default: 24 } });

const PATHS = {
  download: 'M12 3v12m0 0-5-5m5 5 5-5M4 19h16',
  mac: 'M4 5h16a1 1 0 0 1 1 1v10H3V6a1 1 0 0 1 1-1Zm-3 13h22l-1 2H2l-1-2Z',
  win: 'M3 4h8v8H3zM13 4h8v8h-8zM3 14h8v6H3zM13 14h8v6h-8z',
  profiles: 'M3 5h7v14H3zM14 5h7v14h-7zM3 9h7M14 9h7',
  grid: 'M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z',
  groups: 'M3 7h6l2 2h10v10H3zM3 7V5h6',
  session: 'M9 9V5h10v10h-4M5 9h10v10H5z',
  passwords: 'M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5zM12 15v2',
  extensions: 'M10 3h4v3a2 2 0 1 0 0 4v0h3v4h-3a2 2 0 1 0 0 4v3h-4v-3a2 2 0 1 0-4 0v3H3v-7h3a2 2 0 1 0 0-4H3V6h7z',
  resources: 'M3 20h18M6 16v-4M10 16V8M14 16v-6M18 16V5',
  privacy: 'M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Zm-3 9 2 2 4-4',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-9 9h18M12 3c2.5 2.5 3.8 5.5 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3Z',
  chevron: 'm6 9 6 6 6-6',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  check: 'm5 12 5 5L20 7',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
};
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path :d="PATHS[name]" />
  </svg>
</template>
