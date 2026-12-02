<script setup>
// Çizgi + yarı saydam dolgu (duotone) ikonlar, 24×24, currentColor. Hepsi özgün çizimdir; marka logosu kullanılmaz.
// Her parça: [path, 'f' (dolgu) | 's' (çizgi)].
defineProps({ name: { type: String, required: true }, size: { type: [Number, String], default: 24 } });

const ICONS = {
  download: [['M12 3v12m0 0-5-5m5 5 5-5M4 19h16', 's']],
  mac: [['M4 5h16a1 1 0 0 1 1 1v10H3V6a1 1 0 0 1 1-1Z', 'f'], ['M4 5h16a1 1 0 0 1 1 1v10H3V6a1 1 0 0 1 1-1Zm-3 13h22l-1 2H2l-1-2Z', 's']],
  win: [['M3 4h8v8H3zM13 14h8v6h-8z', 'f'], ['M3 4h8v8H3zM13 4h8v8h-8zM3 14h8v6H3zM13 14h8v6h-8z', 's']],
  // Forma yığını: çok hesap
  jersey: [
    ['M8 4 4 6.5 5.5 10 7 9.5V20h10V9.5l1.5.5L20 6.5 16 4c-.6 1.4-2.2 2.3-4 2.3S8.6 5.4 8 4Z', 'f'],
    ['M8 4 4 6.5 5.5 10 7 9.5V20h10V9.5l1.5.5L20 6.5 16 4c-.6 1.4-2.2 2.3-4 2.3S8.6 5.4 8 4ZM10 13h4M12 11v4', 's'],
  ],
  // Anahtar: tek tıkla giriş
  key: [
    ['M8 15.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9Z', 'f'],
    ['M8 15.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9ZM12.5 11H21l-2 2.2M17.5 11v2.5M8 10.4v1.2', 's'],
  ],
  // Saha: ızgara görünümü
  pitch: [
    ['M3 5h18v14H3z', 'f'],
    ['M3 5h18v14H3zM12 5v14M12 14.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4ZM3 9h3v6H3M21 9h-3v6h3', 's'],
  ],
  // Diziliş: kadro ve görevler
  formation: [
    ['M6 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM12 20a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM18 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM8 11.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM16 11.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM12 5.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z', 'f'],
    ['M6 17 8 10l4-6 4 6 2 7M8 10h8M12 18.5V4', 's'],
  ],
  // İki kart: oturum kopyalama
  cards: [
    ['M9 7h10v13H9z', 'f'],
    ['M9 7h10v13H9zM5 17V4h10M12 11h4M12 14h4', 's'],
  ],
  // Arma: gruplar
  shield: [
    ['M12 3 4 6v5.5c0 4.6 3.3 8.4 8 9.5 4.7-1.1 8-4.9 8-9.5V6l-8-3Z', 'f'],
    ['M12 3 4 6v5.5c0 4.6 3.3 8.4 8 9.5 4.7-1.1 8-4.9 8-9.5V6l-8-3ZM12 8l1.2 2.5 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4L12 8Z', 's'],
  ],
  // Yapboz: eklentiler
  puzzle: [
    ['M10 3h4v3a2 2 0 1 0 0 4h3v4h-3a2 2 0 1 0 0 4v3h-4v-3a2 2 0 1 0-4 0v3H3v-7h3a2 2 0 1 0 0-4H3V6h7z', 'f'],
    ['M10 3h4v3a2 2 0 1 0 0 4h3v4h-3a2 2 0 1 0 0 4v3h-4v-3a2 2 0 1 0-4 0v3H3v-7h3a2 2 0 1 0 0-4H3V6h7z', 's'],
  ],
  // Kronometre: canlı CPU/RAM
  stopwatch: [
    ['M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z', 'f'],
    ['M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM12 13V9M10 2h4M18.5 6.5 20 5', 's'],
  ],
  // Kilitli kalkan: gizlilik
  lock: [
    ['M6 11h12v10H6z', 'f'],
    ['M8 11V8a4 4 0 0 1 8 0v3M6 11h12v10H6zM12 15v2', 's'],
  ],
  ball: [
    ['M12 7.5 15.8 10.3 14.4 14.8H9.6L8.2 10.3 12 7.5Z', 'f'],
    ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7.5l3.8 2.8-1.4 4.5H9.6l-1.4-4.5L12 7.5ZM12 3v4.5M15.8 10.3l4.6-1.6M14.4 14.8l2.8 4M9.6 14.8l-2.8 4M8.2 10.3 3.6 8.7', 's'],
  ],
  trophy: [
    ['M7 4h10v5a5 5 0 0 1-10 0V4Z', 'f'],
    ['M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v3M8 20h8M9.5 17h5', 's'],
  ],
  user: [['M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z', 'f'], ['M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0', 's']],
  chevron: [['m6 9 6 6 6-6', 's']],
  copy: [['M9 9h11v11H9zM5 15H4V4h11v1', 's']],
  check: [['m5 12 5 5L20 7', 's']],
  arrow: [['M5 12h14m-6-6 6 6-6 6', 's']],
  spark: [['M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z', 'f'], ['M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z', 's']],
};
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path
      v-for="([d, mode], i) in ICONS[name] || []"
      :key="i"
      :d="d"
      :fill="mode === 'f' ? 'currentColor' : 'none'"
      :fill-opacity="mode === 'f' ? 0.22 : undefined"
      :stroke="mode === 'f' ? 'none' : undefined"
    />
  </svg>
</template>
