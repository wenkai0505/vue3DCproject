<template>
  <div class="banner-carousel w-full relative overflow-hidden">
    <!-- 輪播容器 -->
    <div class="carousel-container flex transition-transform duration-500 ease-in-out"
      :style="{ transform: `translateX(-${currentIndex * 100}%)` }">
      <div v-for="banner in banners" :key="banner.id" class="carousel-slide w-full flex-shrink-0">
        <a :href="banner.link_url || '#'" :target="banner.target || '_self'" class="carousel-slide-link"
          @click="handleBannerClick(banner)">
          <img :src="banner.img_url" :alt="banner.title" class="banner-img" loading="lazy" />
        </a>
      </div>
    </div>

    <!-- 輪播指示器 -->
    <div v-if="banners.length > 1"
      class="carousel-indicators absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
      <button v-for="(banner, index) in banners" :key="banner.id"
        class="indicator w-3 h-3 rounded-full transition-all duration-300"
        :class="currentIndex === index ? 'bg-white' : 'bg-white/50'" @click="goToSlide(index)" />
    </div>

    <!-- 左右導航按鈕 -->
    <div v-if="banners.length > 1" class="carousel-navigation">
      <button
        class="nav-btn nav-prev absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/30 hover:bg-black/50 text-white rounded-full flex items-center justify-center transition-all duration-300"
        @click="prevSlide">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        class="nav-btn nav-next absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/30 hover:bg-black/50 text-white rounded-full flex items-center justify-center transition-all duration-300"
        @click="nextSlide">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>

    <!-- 載入狀態 -->
    <div v-if="isLoading" class="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
      <div class="text-gray-500">載入中...</div>
    </div>

    <!-- 錯誤狀態 -->
    <div v-if="error && !isLoading" class="w-full h-48 bg-gray-100 flex items-center justify-center text-gray-500">
      載入橫幅失敗
    </div>

    <!-- 沒有資料時顯示預設圖片 -->
    <div v-if="!isLoading && !error && banners.length === 0" class="w-full banner-fallback">
      <img src="@/assets/images/banner.png" alt="預設橫幅" class="banner-img" />
    </div>
  </div>

</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { getSiteBanners, type SiteBanner } from '@/lib/frontend_api'

const banners = ref<SiteBanner[]>([])
const currentIndex = ref(0)
const isLoading = ref(true)
const error = ref(false)
const showCouponsModel = ref<boolean>(true)
let autoPlayInterval: number | null = null

// 載入橫幅資料
const loadBanners = async () => {
  try {
    isLoading.value = true
    error.value = false

    const response = await getSiteBanners()

    if (response.status === 0) {
      // 過濾狀態為啟用的橫幅，並按 sort 排序
      banners.value = response.data
        .filter((banner) => banner.status === '1')
        .sort((a, b) => a.sort - b.sort)
    } else {
      error.value = true
      console.error('載入橫幅失敗:', response.message)
    }
  } catch (err) {
    error.value = true
    console.error('載入橫幅出錯:', err)
  } finally {
    isLoading.value = false
  }
}

// 跳轉到指定幻燈片
const goToSlide = (index: number) => {
  currentIndex.value = index
  resetAutoPlay()
}

// 上一張
const prevSlide = () => {
  currentIndex.value = currentIndex.value === 0 ? banners.value.length - 1 : currentIndex.value - 1
  resetAutoPlay()
}

// 下一張
const nextSlide = () => {
  currentIndex.value = currentIndex.value === banners.value.length - 1 ? 0 : currentIndex.value + 1
  resetAutoPlay()
}

// 自動輪播
const startAutoPlay = () => {
  if (banners.value.length > 1) {
    autoPlayInterval = window.setInterval(() => {
      nextSlide()
    }, 4000) // 4秒切換一次
  }
}

// 重置自動輪播
const resetAutoPlay = () => {
  if (autoPlayInterval) {
    clearInterval(autoPlayInterval)
    autoPlayInterval = null
  }
  startAutoPlay()
}

// 處理橫幅點擊
const handleBannerClick = (banner: SiteBanner) => {
  // 如果沒有連結，阻止預設行為
  if (!banner.link_url || banner.link_url === '#') {
    event?.preventDefault()
  }
}

onMounted(() => {
  loadBanners().then(() => {
    if (banners.value.length > 1) {
      startAutoPlay()
    }
  })
})

onUnmounted(() => {
  if (autoPlayInterval) {
    clearInterval(autoPlayInterval)
  }
})


const haneleCloseCouponsModel = () => {
  showCouponsModel.value = false
}
</script>

<style scoped lang="scss">
.banner-carousel {
  width: 100%;
  height: 29vw;
  max-width: 1920px;
  height: auto;
  // background: red;

}

.carousel-container {
  height: 100%;
}

.carousel-slide {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  // background: #1a1a2e;
  /* 多出的區域用深色填充 */
}

.carousel-slide-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 0;
}

.carousel-slide .banner-img,
.carousel-slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* 完整顯示圖片不裁切，多出的部分留空由背景色填充 */
  object-position: center;
}

.banner-fallback {
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #1a1a2e;
}

.banner-fallback .banner-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
}

.nav-btn {
  opacity: 0;
  transition: opacity 0.3s ease;
}

.banner-carousel:hover .nav-btn {
  opacity: 1;
}

@media (max-width: 768px) {
  .banner-carousel {
    margin: 0 0px;
    // height: auto;
    height: 35vw;
    width: 100%;
    overflow: hidden;
    border-bottom: 8px solid rgb(253, 237, 199)
  }

  .carousel-slide .banner-img,
  .carousel-slide img {
    height: 100%;
    object-fit: cover;
    object-position: center;
  }

  .nav-btn {
    width: 32px;
    height: 32px;
  }

  .nav-btn svg {
    width: 16px;
    height: 16px;
  }

  .indicator {
    width: 6px;
    height: 6px;
  }

  .banner-fallback {
    height: 220px;
  }

  .carousel-indicators {
    bottom: 8px;
  }

  .nav-prev {
    left: 8px;
  }

  .nav-next {
    right: 8px;
  }
}
</style>
