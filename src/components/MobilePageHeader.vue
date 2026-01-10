<template>
  <div
    class="mobile-page-header bg-[#394665] h-[50px] flex items-center justify-between px-4 relative"
  >
    <!-- 返回按鈕 -->
    <button
      @click="goBack"
      class="flex items-center justify-center w-8 h-8 text-white hover:text-[#FFA200] transition-colors duration-200"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M15 19l-7-7 7-7"
        ></path>
      </svg>
    </button>

    <!-- 頁面標題 -->
    <h1 class="text-white text-[16px] font-medium absolute left-1/2 transform -translate-x-1/2">
      {{ title }}
    </h1>

    <!-- 右側佔位符（保持對稱） -->
    <div class="w-8 h-8"></div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

interface Props {
  title: string
  customBackRoute?: string
}

const props = withDefaults(defineProps<Props>(), {
  customBackRoute: '',
})

const router = useRouter()

const goBack = () => {
  if (props.customBackRoute) {
    router.push(props.customBackRoute)
  } else {
    // 預設返回手機版會員中心首頁
    router.push('/mobile-user-center')
  }
}
</script>

<style scoped>
.mobile-page-header {
  /* 確保在手機版時顯示 */
  display: flex;
}

/* 在桌面版時隱藏 */
@media (min-width: 768px) {
  .mobile-page-header {
    display: none;
  }
}
</style>
