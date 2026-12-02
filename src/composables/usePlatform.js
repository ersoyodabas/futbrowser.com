import { ref } from 'vue';

// Ziyaretçinin masaüstü işletim sistemi: 'mac' | 'win' | null (Linux, mobil, bilinmeyen).
export function detectPlatform() {
  if (typeof navigator === 'undefined') return null;
  const uaData = navigator.userAgentData;
  const platform = (uaData && uaData.platform) || navigator.platform || '';
  const ua = navigator.userAgent || '';
  if (uaData && uaData.mobile) return null;
  if (/iPhone|iPad|iPod|Android/i.test(ua)) return null;
  // iPadOS kendini "MacIntel" olarak bildirir; dokunmatik ekranlı "Mac" mobil sayılır.
  if (/mac/i.test(platform) || /Mac OS X/.test(ua)) {
    return navigator.maxTouchPoints > 1 ? null : 'mac';
  }
  if (/win/i.test(platform) || /Windows/.test(ua)) return 'win';
  return null;
}

export function usePlatform() {
  return ref(detectPlatform());
}
