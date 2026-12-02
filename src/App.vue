<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue';
import NavBar from './components/NavBar.vue';
import HeroSection from './components/HeroSection.vue';
import FeaturesSection from './components/FeaturesSection.vue';
import DownloadSection from './components/DownloadSection.vue';
import InstallSection from './components/InstallSection.vue';
import FaqSection from './components/FaqSection.vue';
import SiteFooter from './components/SiteFooter.vue';
import AdminPanel from './components/AdminPanel.vue';

// Tek sayfa; yönetici paneli "#/admin" adresinde (router gerekmez, GitHub Pages'te 404 sorunu olmaz).
const isAdminRoute = () => window.location.hash.startsWith('#/admin');
const adminView = ref(isAdminRoute());
const onHash = () => (adminView.value = isAdminRoute());
onMounted(() => window.addEventListener('hashchange', onHash));
onBeforeUnmount(() => window.removeEventListener('hashchange', onHash));
watch(adminView, () => window.scrollTo(0, 0));
</script>

<template>
  <NavBar :admin-view="adminView" />
  <AdminPanel v-if="adminView" />
  <main v-else>
    <HeroSection />
    <FeaturesSection />
    <DownloadSection />
    <InstallSection />
    <FaqSection />
  </main>
  <SiteFooter />
</template>
