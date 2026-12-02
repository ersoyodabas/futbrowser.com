import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// BASE_PATH: sitenin sunulduğu alt yol. Özel alan adında (futbrowser.com) "/",
// alan adı bağlanmadan önce ersoyodabas.github.io/futbrowser.com/ adresinde "/futbrowser.com/".
// GitHub Actions bunu actions/configure-pages çıktısından otomatik verir (bkz. .github/workflows/pages.yml).
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [vue()],
});
