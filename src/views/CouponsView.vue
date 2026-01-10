<template>
  <div class="about">
    <MobilePageHeader title="優惠活動" />
    <div class="pc">
      <img
        src="@/assets/images/pc_coupon_banner_1.jpg"
        alt="coupons"
        class="w-full rounded-lg mb-4 cursor-pointer"
        @click="openDialog(1)"
      />
      <img
        src="@/assets/images/pc_coupon_banner_2.jpg"
        alt="coupons"
        class="w-full rounded-lg mb-4 cursor-pointer"
        @click="openDialog(2)"
      />
      <img
        src="@/assets/images/pc_coupon_banner_3.jpg"
        alt="coupons"
        class="w-full rounded-lg mb-4 cursor-pointer"
        @click="openDialog(3)"
      />
    </div>
    <div class="mobile p-4">
      <img
        src="@/assets/images/mobile_coupon_banner_1.jpg"
        alt="coupons"
        class="w-full rounded-lg mb-4 cursor-pointer"
        @click="openDialog(1)"
      />
      <img
        src="@/assets/images/mobile_coupon_banner_2.jpg"
        alt="coupons"
        class="w-full rounded-lg mb-4 cursor-pointer"
        @click="openDialog(2)"
      />
      <img
        src="@/assets/images/mobile_coupon_banner_3.jpg"
        alt="coupons"
        class="w-full rounded-lg mb-4 cursor-pointer"
        @click="openDialog(3)"
      />
    </div>

    <!-- Dialog Modal -->
    <Teleport to="body">
      <div
        v-if="isDialogOpen"
        class="coupon-dialog-overlay fixed inset-0 z-50 flex items-center justify-center p-4"
        @click="closeDialog"
      >
        <div
          class="coupon-dialog-content bg-transparent max-w-4xl w-full max-h-[75vh] overflow-hidden flex flex-col relative"
          @click.stop
        >
          <!-- 關閉按鈕 -->
          <button
            @click="closeDialog"
            class="absolute top-2 right-0 text-white hover:text-gray-200 transition-colors z-10 bg-black/50 rounded-full p-2"
          >
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <!-- 圖片內容區域 -->
          <div class="coupon-dialog-scroll overflow-y-auto flex-1">
            <img
              :src="getDialogImage(currentDialogIndex)"
              :alt="`dialog-${currentDialogIndex}`"
              class="w-full"
            />
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import MobilePageHeader from '@/components/MobilePageHeader.vue'

const isDialogOpen = ref(false)
const currentDialogIndex = ref(1)

const openDialog = (index: number) => {
  currentDialogIndex.value = index
  isDialogOpen.value = true
  // 禁用 body 滾動
  document.body.style.overflow = 'hidden'
}

const closeDialog = () => {
  isDialogOpen.value = false
  // 啟用 body 滾動
  document.body.style.overflow = ''
}

const getDialogImage = (index: number) => {
  const isMobile = window.innerWidth <= 768
  const device = isMobile ? 'mobile' : 'pc'
  return new URL(`../assets/images/${device}_coupon_dialog_${index}.jpg`, import.meta.url).href
}

onMounted(() => {
  console.log('CouponsView')
})
</script>

<style scoped>
@media (min-width: 1024px) {
  .pc {
    display: block;
  }
  .mobile {
    display: none;
  }
}
@media (max-width: 768px) {
  .pc {
    display: none;
  }
  .mobile {
    display: block;
  }
}

/* Dialog Styles */
.coupon-dialog-overlay {
  background-color: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(2px);
  animation: fadeIn 0.3s ease-out;
}

.coupon-dialog-content {
  animation: slideUp 0.3s ease-out;
}

.coupon-dialog-scroll {
  /* 自定義滾動條樣式 */
  scrollbar-width: thin;
}

.coupon-dialog-scroll::-webkit-scrollbar {
  width: 8px;
}

.coupon-dialog-scroll::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
}

.coupon-dialog-scroll::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 4px;
}

.coupon-dialog-scroll::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    transform: translateY(30px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
</style>
