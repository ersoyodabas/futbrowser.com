import { useI18n } from 'vue-i18n';

// Tarih biçimlendirme (yönetim paneli tabloları).
export function useFormat() {
  const { locale } = useI18n();
  const tag = () => (locale.value === 'tr' ? 'tr-TR' : 'en-US');
  return {
    fmtDate: (d) => (d ? new Date(d).toLocaleString(tag(), { dateStyle: 'medium', timeStyle: 'short' }) : '—'),
    fmtDay: (d) => (d ? new Date(d).toLocaleDateString(tag(), { dateStyle: 'medium' }) : '—'),
  };
}
