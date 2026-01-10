<template>
  <div
    class="announcement max-w-[1280px] w-full mx-auto h-[42px] md:h-[56px] bg-white flex items-center justify-center border-2 border-[#FFDE9A] ml-4 md:ml-auto"
  >
    <div class="max-w-[1280px] w-full mx-auto flex items-center justify-center px-4 relative">
      <img
        src="@/assets/images/labubu_announce.png"
        alt=""
        class="labubu_announce h-[56px] absolute top-[-15px] left-[-15px]"
      />
      <img
        src="@/assets/images/announce_icon.png"
        alt="announce_icon"
        class="w-[24px] md:w-[20px] mr-[8px] md:mr-[22px] flex-shrink-0"
      />
      <span
        class="announce_text text-black font-bold text-[16px] md:text-[16px] mr-[8px] md:mr-[22px] whitespace-nowrap"
      >
        最新公告:
      </span>
      <div
        class="announce_container text-black font-normal text-[15px] md:text-[15px] w-full overflow-hidden"
      >
        <div class="announce_content whitespace-nowrap animate-marquee">
          {{ currentAnnouncement?.title || '暫無公告' }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getFrontendAnnouncements, type FrontendAnnouncement } from '@/lib/frontend_api'

// 響應式數據
const announcements = ref<FrontendAnnouncement[]>([])
const currentAnnouncement = ref<FrontendAnnouncement | null>(null)
const loading = ref(false)

// 獲取公告數據
const fetchAnnouncements = async () => {
  try {
    loading.value = true
    const response = await getFrontendAnnouncements()

    if (response.status === 0 && response.data) {
      announcements.value = response.data
      // 顯示第一個公告，如果有的話
      currentAnnouncement.value = response.data.length > 0 ? response.data[0] : null
    }
  } catch (error) {
    console.error('獲取公告失敗:', error)
    currentAnnouncement.value = null
  } finally {
    loading.value = false
  }
}

// 組件掛載時獲取數據
onMounted(() => {
  fetchAnnouncements()
})
</script>

<style scoped>
@keyframes marquee {
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(-100%);
  }
}

.animate-marquee {
  animation: marquee 35s linear infinite;
}

.announce_container:hover .animate-marquee {
  animation-play-state: paused;
}
</style>
