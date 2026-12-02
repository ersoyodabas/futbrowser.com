<script setup>
import NavBar from './components/NavBar.vue';
import HeroSection from './components/HeroSection.vue';
import FeaturesSection from './components/FeaturesSection.vue';
import DownloadSection from './components/DownloadSection.vue';
import InstallSection from './components/InstallSection.vue';
import FaqSection from './components/FaqSection.vue';
import SiteFooter from './components/SiteFooter.vue';
</script>

<template>
  <NavBar />
  <main>
    <HeroSection />
    <FeaturesSection />
    <DownloadSection />
    <InstallSection />
    <FaqSection />
  </main>
  <SiteFooter />
</template>
