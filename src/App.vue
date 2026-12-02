<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue';
import NavBar from './components/NavBar.vue';
import HeroSection from './components/HeroSection.vue';
import FeaturesSection from './components/FeaturesSection.vue';
import DownloadSection from './components/DownloadSection.vue';
import InstallSection from './components/InstallSection.vue';
import FaqSection from './components/FaqSection.vue';
import HowSection from './components/HowSection.vue';
import SiteFooter from './components/SiteFooter.vue';
import AdminLayout from './components/admin/AdminLayout.vue';

// Tek sayfa; yönetim paneli "#/admin", "#/admin/users", "#/admin/releases" adreslerinde (router gerekmez, GitHub Pages'te 404 olmaz).
const hash = ref(window.location.hash);
const onHash = () => (hash.value = window.location.hash);
onMounted(() => window.addEventListener('hashchange', onHash));
onBeforeUnmount(() => window.removeEventListener('hashchange', onHash));

const adminView = computed(() => hash.value.startsWith('#/admin'));
const adminPage = computed(() => hash.value.replace(/^#\/admin\/?/, '').split(/[/?]/)[0] || 'overview');
watch(adminView, () => window.scrollTo(0, 0));
watch(adminView, (v) => document.body.classList.toggle('is-admin', v), { immediate: true });
</script>

<template>
  <AdminLayout v-if="adminView" :page="adminPage" />
  <div v-else class="site">
    <NavBar />
    <main>
      <HeroSection />
      <FeaturesSection />
      <HowSection />
      <DownloadSection />
      <InstallSection />
      <FaqSection />
    </main>
    <SiteFooter />
  </div>
</template>
