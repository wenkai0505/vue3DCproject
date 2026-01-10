<template>
  <div class="home">
    <BannerCarousel />
    <AnnouncementBanner />
    <MobileMember />
    <HomeGames />
    <Footer />
  </div>
</template>

<script setup lang="ts">
import AnnouncementBanner from '@/components/AnnouncementBanner.vue'
import HomeGames from '@/components/HomeGames.vue'
import MobileMember from '@/components/MobileMember.vue'
import Footer from '@/components/Footer.vue'
import BannerCarousel from '@/components/BannerCarousel.vue'
import { onMounted } from 'vue'

onMounted(() => {
  console.log('HomeView')
})
</script>

<style scoped>
/* 首頁整體樣式 */
.home {
  min-height: 100vh;
  background-color: #f5f5f5;
  background-image: url('@/assets/images/home_bg.png');
  background-repeat: repeat;
}

/* 手機版樣式調整 */
@media (max-width: 768px) {
  .home {
    padding: 0;
    margin: 0;
    background-image: url('@/assets/images/home_bg_mobile.png');
    background-size: contain;
  }
}
</style>
