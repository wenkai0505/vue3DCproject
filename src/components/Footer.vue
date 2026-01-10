<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <div class="footer relative flex items-center justify-center flex-col pt-12">
    <div class="footer-content px-0 md:px-4">
      <div
        class="flex items-center justify-center gap-0 md:gap-4 text-[#F7DEA7] flex-wrap md:flex-nowrap"
      >
        <div
          class="text-[#F7DEA7] md:px-8 px-3 border-r border-[#F7DEA7] cursor-pointer hover:text-white transition-colors text-[12px] md:text-base"
        >
          關於我們
        </div>
        <div
          class="text-[#F7DEA7] md:px-8 px-3 border-r border-[#F7DEA7] cursor-pointer hover:text-white transition-colors text-[12px] md:text-base"
          @click="openTermsModal"
        >
          條款與條件
        </div>
        <div
          class="text-[#F7DEA7] md:px-8 px-3 border-r border-[#F7DEA7] cursor-pointer hover:text-white transition-colors text-[12px] md:text-base"
          @click="openPrivacyModal"
        >
          隱私權
        </div>
        <div
          class="text-[#F7DEA7] md:px-8 px-3 border-r border-[#F7DEA7] cursor-pointer hover:text-white transition-colors text-[12px] md:text-base"
          @click="openResponsibleGamblingModal"
        >
          責任博彩
        </div>
        <div
          class="text-[#F7DEA7] cursor-pointer hover:text-white transition-colors text-[12px] md:text-base px-3 md:px-0"
          @click="openBusinessCooperation"
        >
          商務合作
        </div>
      </div>
      <div
        class="footer-text text-[#F7DEA7] text-center mt-16 md:mt-16 mt-8 text-sm md:text-base px-2"
      >
        版權所有 © 2018-2022 PP娛樂城 保留所有版權
      </div>
    </div>

    <!-- 條款與條件彈窗 -->
    <TermsModal v-model="showTermsModal" />
    <!-- 隱私權彈窗 -->
    <PrivacyModal v-model="showPrivacyModal" />
    <!-- 責任博彩彈窗 -->
    <ResponsibleGamblingModal v-model="showResponsibleGamblingModal" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import TermsModal from './TermsModal.vue'
import PrivacyModal from './PrivacyModal.vue'
import ResponsibleGamblingModal from './ResponsibleGamblingModal.vue'

const showTermsModal = ref(false)
const showPrivacyModal = ref(false)
const showResponsibleGamblingModal = ref(false)
const openTermsModal = () => {
  showTermsModal.value = true
}
const openPrivacyModal = () => {
  showPrivacyModal.value = true
}
const openResponsibleGamblingModal = () => {
  showResponsibleGamblingModal.value = true
}
const openBusinessCooperation = () => {
  window.open('https://lin.ee/P6UGi40', '_blank')
}
</script>

<style scoped>
.footer {
  width: 100%;
  height: 16vw;
  background-image: url('@/assets/images/footer_bg.png');
  background-size: cover;
}

@media (max-width: 768px) {
  .footer {
    height: 40vw;
    min-height: 300px;
    padding-top: 8rem;
  }
}
</style>
