// ".reveal" öğeleri ekrana girince "is-visible" alır (yumuşak giriş animasyonu). Yeni eklenen öğeler de izlenir.
export function observeReveal() {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('no-reveal');
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  const scan = () => document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => io.observe(el));
  scan();
  new MutationObserver(scan).observe(document.getElementById('app'), { childList: true, subtree: true });
}
