<template>
  <MobilePageHeader title="VIP特權" />
  <div class="vip-privileges min-h-screen text-white">
    <!-- VIP特權標題 -->
    <div class="mb-4 account-header md:px-2 px-4 py-2 mx-2 mt-2 md:mx-0 md:mt-0 rounded-lg md:rounded-none">
      <div class="md:flex items-center justify-between">
        <div class="flex items-center">
          <h1 class="text-[#DBB275] text-[16px] font-normal mr-4">VIP特權</h1>
          <div class="text-[#FBFBFB] text-[14px]">會員權利與升級條件</div>
        </div>
      </div>
    </div>

    <!-- 當前VIP等級狀態 -->
    <div class="relative overflow-hidden px-2 pt-4 pb-8">
      <!-- 升級VIP按鈕 -->
      <!-- <button
        @click="handleVipUpgrade"
        :disabled="isUpgrading || !canUpgrade"
        class="vip-upgrade-btn bg-gradient-to-r from-[#DBB275] to-[#F9B156] text-[#071025] px-4 py-2 rounded-lg text-[14px] font-medium transition-all duration-200 hover:from-[#F9B156] hover:to-[#DBB275] disabled:opacity-50 disabled:cursor-not-allowed float-right"
      >
        <span v-if="isUpgrading" class="flex items-center gap-2">
          <svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            ></circle>
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          升級中...
        </span>
        <span v-else>升級 VIP</span>
      </button> -->
      <div class="flex items-start md:gap-8 gap-2">
        <!-- VIP等級圖標 -->
        <div class="vip-level-icon relative flex-shrink-0">
          <img :src="vipBadgeImages[userData.vip_level]" :alt="`VIP ${userData.vip_level}`"
            class="w-[80px] h-[80px] md:w-[150px] md:h-[150px] object-contain" />
        </div>

        <!-- 右側內容區 -->
        <div class="w-full md:w-[40%]">
          <!-- VIP等級名稱 -->
          <h2 class="text-[#DBB275] text-[20px] md:text-[28px] md:mt-8 mb-4">
            {{ userData.vip_level_name || `VIP ${userData.vip_level}` }}
          </h2>

          <!-- 進度條區域 - 並排顯示 -->
          <div class="grid md:grid-cols-2 grid-cols-1 gap-8" v-if="nextVipConfig">
            <!-- 當前流水進度 -->
            <div class="progress-item">
              <!-- 標籤在上方 -->
              <!-- 進度條 -->
              <div class="vip-progress-bar mb-3">
                <div class="vip-progress-fill" :style="{
                  width: `${Math.min((userData.total_bet_amount / nextVipConfig.turnover_requirement) * 100, 100)}%`,
                }"></div>
              </div>
              <div class="flex items-center justify-between">
                <!-- 數值在下方 -->
                <div class="flex items-center justify-start">
                  <span class="text-white text-[14px] font-medium">
                    {{ formatAmount(userData.total_bet_amount) }}/{{
                      formatAmount(nextVipConfig.turnover_requirement)
                    }}
                  </span>
                </div>
                <div class="flex items-center justify-end">
                  <span class="text-[#ABABAB] text-[14px]">當前流水</span>
                </div>
              </div>
            </div>
            <!-- 當前存款進度 -->
            <div class="progress-item">
              <!-- 進度條 -->
              <div class="vip-progress-bar mb-3">
                <div class="vip-progress-fill" :style="{
                  width: `${Math.min((userData.total_recharge_amount / nextVipConfig.deposit_requirement) * 100, 100)}%`,
                }"></div>
              </div>
              <!-- 數值在下方 -->
              <div class="flex items-center justify-between">
                <div class="flex items-center justify-start">
                  <span class="text-white text-[14px] font-medium">
                    {{ formatAmount(userData.total_recharge_amount) }}/{{
                      formatAmount(nextVipConfig.deposit_requirement)
                    }}
                  </span>
                </div>
                <div class="flex items-center justify-end">
                  <span class="text-[#ABABAB] text-[14px]">當前存款</span>
                </div>
              </div>
            </div>
          </div>
          <!-- 已達最高等級提示 -->
          <div v-else class="text-center text-[#DBB275] text-[16px] py-4">
            您已達到最高 VIP 等級
          </div>
        </div>
      </div>
    </div>

    <!-- VIP流水區域 -->
    <div class="">
      <div class="mb-4 account-header md:px-2 px-4 py-2 mx-2 mt-2 md:mx-0 md:mt-0 rounded-lg md:rounded-none">
        <div class="md:flex items-center justify-between">
          <div class="flex items-center">
            <h1 class="text-[#DBB275] text-[16px] font-normal mr-4">VIP流水</h1>
          </div>
        </div>
      </div>

      <!-- VIP等級標籤 -->
      <!-- <div class="vip-tabs flex justify-center mb-6">
        <div class="flex bg-[#071025] rounded-lg p-1">
          <button
            v-for="level in vipLevels"
            :key="level.name"
            @click="selectedLevel = level.name"
            :class="[
              'px-4 py-2 rounded-md text-[14px] font-medium transition-all duration-200',
              selectedLevel === level.name
                ? 'bg-[#DBB275] text-[#071025]'
                : 'text-[#ABABAB] hover:text-white',
            ]"
          >
            {{ level.label }}
          </button>
        </div>
      </div> -->

      <!-- VIP等級輪播 -->
      <div class="vip-level-carousel relative py-8">
        <!-- 桌面版 -->
        <div class="hidden md:flex items-center justify-center gap-6">
          <!-- 左箭頭 -->
          <button @click="previousLevel"
            class="vip-carousel-btn w-12 h-12 bg-gradient-to-br from-[#2a3548] to-[#1a2538] rounded-full flex items-center justify-center hover:from-[#3a4558] hover:to-[#2a3548] transition-all duration-200 border-2 border-[#4a5568] shadow-lg">
            <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd"
                d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                clip-rule="evenodd" />
            </svg>
          </button>

          <!-- VIP等級卡片 -->
          <div class="flex gap-6 items-center">
            <div v-for="(level, index) in visibleLevels" :key="level.vip_level" :class="[
              'vip-level-card-wrapper relative transition-all duration-300',
              index === 1 ? 'scale-120 opacity-100' : 'scale-85 opacity-50',
            ]">
              <div class="vip-card-container relative">
                <!-- 卡片背景圖 -->
                <img :src="vipCardImages[level.vip_level]" :alt="`VIP ${level.vip_level} Card`"
                  class="w-[280px] h-[140px] object-cover rounded-2xl" />

                <!-- 卡片內容疊加層 -->
                <div class="absolute inset-0 flex items-center justify-between px-8">
                  <!-- 左側：VIP 文字和等級圖標 -->
                  <!-- <div class="flex flex-col items-start">
                    <span
                      class="vip-text text-[36px] font-bold mb-2"
                      :style="{ color: getVipColor(level.vip_level) }"
                    >
                      VIP{{ level.vip_level }}
                    </span>
                  </div> -->

                  <!-- 右側：徽章圖標 -->
                  <!-- <div class="flex flex-col items-center gap-2">
                    <img
                      :src="vipBadgeImages[level.vip_level]"
                      :alt="`VIP ${level.vip_level}`"
                      class="w-20 h-20 object-contain"
                    />
                  </div> -->
                </div>

                <!-- 底部要求條件 -->
                <div class="absolute bottom-4 left-4 right-8 flex justify-start text-[12px]">
                  <div class="vip-requirement border-r border-[#977B48] pr-2 text-center">
                    <span class="text-[#977B48]">{{
                      formatAmount(level.turnover_requirement)
                    }}</span>
                    <br />
                    <span class="text-[#977B48]">流水要求</span>
                  </div>
                  <div class="vip-requirement pl-2 text-center">
                    <span class="text-[#977B48]">{{
                      formatAmount(level.deposit_requirement)
                    }}</span>
                    <br />
                    <span class="text-[#977B48]">存款要求</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 右箭頭 -->
          <button @click="nextLevel"
            class="vip-carousel-btn w-12 h-12 bg-gradient-to-br from-[#2a3548] to-[#1a2538] rounded-full flex items-center justify-center hover:from-[#3a4558] hover:to-[#2a3548] transition-all duration-200 border-2 border-[#4a5568] shadow-lg">
            <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clip-rule="evenodd" />
            </svg>
          </button>
        </div>

        <!-- 手機版 -->
        <div class="md:hidden">
          <div class="vip-mobile-carousel overflow-hidden relative" @touchstart="handleTouchStart"
            @touchmove="handleTouchMove" @touchend="handleTouchEnd"
            :style="{ cursor: isDragging ? 'grabbing' : 'grab' }">

            <!-- 添加拖动视觉反馈 -->
            <div class="flex items-center justify-center transition-transform duration-300" :style="{
              transform: isDragging ? `translateX(${dragOffset}px)` : 'translateX(0)'
            }">
              <div v-for="(level, index) in visibleLevels" :key="level.vip_level" :class="[
                'vip-mobile-card transition-all duration-300',
                index === 1 ? 'active' : 'inactive',
              ]">
                <div class="vip-card-container relative">
                  <!-- 卡片背景圖 -->
                  <img :src="vipCardImages[level.vip_level]" :alt="`VIP ${level.vip_level} Card`"
                    class="w-full h-[120px] object-cover rounded-xl" />

                  <!-- 底部要求條件 -->
                  <div class="absolute bottom-2 left-2 right-2 flex justify-start text-[10px]">
                    <div class="vip-requirement border-r border-[#977B48] pr-2 text-center">
                      <span class="text-[#977B48]">{{
                        formatAmount(level.turnover_requirement)
                      }}</span>
                      <br />
                      <span class="text-[#977B48]">流水要求</span>
                    </div>
                    <div class="vip-requirement pl-2 text-center">
                      <span class="text-[#977B48]">{{
                        formatAmount(level.deposit_requirement)
                      }}</span>
                      <br />
                      <span class="text-[#977B48]">存款要求</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 指示器 -->
          <div class="flex justify-center gap-2 mt-4">
            <button v-for="(config, index) in vipConfigs" :key="config.vip_level" @click="currentLevelIndex = index"
              :class="[
                'w-2 h-2 rounded-full transition-all duration-300',
                currentLevelIndex === index ? 'bg-[#F9B156] w-6' : 'bg-[#4a5568]',
              ]"></button>
          </div>
        </div>
      </div>
    </div>

    <!-- VIP尊享特權 -->
    <div class="vip-benefits-section" v-if="currentVipConfig">
      <div class="mb-4 account-header md:px-2 px-4 py-2 mx-2 mt-2 md:mx-0 md:mt-0 rounded-lg md:rounded-none">
        <div class="md:flex items-center justify-between">
          <div class="flex items-center">
            <h1 class="text-[#DBB275] text-[16px] font-normal mr-4">
              {{ currentVipConfig.title }} 尊享
            </h1>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-5 gap-2">
        <!-- 升級禮金 -->
        <div class="benefit-card">
          <div class="flex flex-col items-center gap-4 content p-2 md:p-6 transition-all duration-200">
            <div class="benefit-icon w-12 h-12">
              <img class="w-full h-full" src="/src/assets/images/upgrade_icon.png" alt="升級禮金" />
            </div>
            <div>
              <h4 class="text-white text-[18px] mb-1">升級禮金</h4>
              <p class="text-[#DBB275] text-[18px] text-center">
                $ {{ formatAmount(currentVipConfig.upgrade_bonus) }}
              </p>
            </div>
          </div>
          <div class="frame"></div>
        </div>

        <!-- 生日禮金 -->
        <div class="benefit-card">
          <div class="flex flex-col items-center gap-4 content p-2 md:p-6 transition-all duration-200">
            <div class="benefit-icon w-12 h-12">
              <img class="w-full h-full" src="/src/assets/images/birthday_icon.png" alt="生日禮金" />
            </div>
            <div>
              <h4 class="text-white text-[18px] mb-1">生日禮金</h4>
              <p class="text-[#DBB275] text-[18px] text-center">
                $ {{ formatAmount(currentVipConfig.birthday_bonus) }}
              </p>
            </div>
          </div>
          <div class="frame"></div>
        </div>
      </div>
    </div>

    <!-- VIP 特權詳情圖 -->
    <div class="vip-detail-images px-2 md:px-4 pb-8 mt-8 space-y-4 max-w-[912px] mx-auto">
      <img :src="vipBg1" alt="日日高返水" class="w-full rounded-lg object-contain" />
      <img :src="vipBg2" alt="尊榮至上" class="w-full rounded-lg object-contain" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import MobilePageHeader from '@/components/MobilePageHeader.vue'
import {
  getUserFind,
  getVipLevelConfig,
  userVipUpdate,
  type VipLevelConfig,
} from '@/lib/frontend_api'
import { push } from 'notivue'
import vipLv1Badge from '@/assets/images/vip_lv1_badge.png'
import vipLv2Badge from '@/assets/images/vip_lv2_badge.png'
import vipLv3Badge from '@/assets/images/vip_lv3_badge.png'
import vipLv4Badge from '@/assets/images/vip_lv4_badge.png'
import vipLv5Badge from '@/assets/images/vip_lv5_badge.png'
import vipLv6Badge from '@/assets/images/vip_lv6_badge.png'
import vipLv7Badge from '@/assets/images/vip_lv7_badge.png'
import vipLv1Card from '@/assets/images/vip_lv1_card.png'
import vipLv2Card from '@/assets/images/vip_lv2_card.png'
import vipLv3Card from '@/assets/images/vip_lv3_card.png'
import vipLv4Card from '@/assets/images/vip_lv4_card.png'
import vipLv5Card from '@/assets/images/vip_lv5_card.png'
import vipLv6Card from '@/assets/images/vip_lv6_card.png'
import vipLv7Card from '@/assets/images/vip_lv7_card.png'
import vipBg1 from '@/assets/images/vip_bg_1.jpg'
import vipBg2 from '@/assets/images/vip_bg_2.jpg'

// VIP等級圖片映射
const vipBadgeImages: Record<number, string> = {
  1: vipLv1Badge,
  2: vipLv2Badge,
  3: vipLv3Badge,
  4: vipLv4Badge,
  5: vipLv5Badge,
  6: vipLv6Badge,
  7: vipLv7Badge,
}

// VIP等級卡片圖片映射
const vipCardImages: Record<number, string> = {
  1: vipLv1Card,
  2: vipLv2Card,

  3: vipLv3Card,
  4: vipLv4Card,
  5: vipLv5Card,
  6: vipLv6Card,
  7: vipLv7Card,
}

// 用戶資料
const userData = ref({
  vip_level: 0,
  vip_level_name: '',
  total_recharge_amount: 0, // 總存款
  total_bet_amount: 0, // 總流水
})

// VIP等級配置列表
const vipConfigs = ref<VipLevelConfig[]>([])

// 當前VIP等級的配置
const currentVipConfig = computed(() => {
  return vipConfigs.value.find((config) => config.vip_level == userData.value.vip_level)
})

// 下一個VIP等級的配置（用於進度條計算）
const nextVipConfig = computed(() => {
  const nextLevel = userData.value.vip_level + 1
  return vipConfigs.value.find((config) => config.vip_level == nextLevel)
})

const currentLevelIndex = ref(0)

// 升級相關狀態
const isUpgrading = ref(false)
const canUpgrade = computed(() => {
  // 檢查是否可以升級：當前等級不是最高等級，且滿足升級條件
  const nextConfig = nextVipConfig.value
  if (!nextConfig) return false // 已經是最高等級

  // 檢查是否滿足下一個等級的升級條件
  const depositMet = userData.value.total_recharge_amount >= nextConfig.deposit_requirement
  const turnoverMet = userData.value.total_bet_amount >= nextConfig.turnover_requirement

  return depositMet && turnoverMet
})

// 計算可見的VIP等級（支援循環顯示）
const visibleLevels = computed(() => {
  const total = vipConfigs.value.length
  if (total === 0) return []

  const result = []
  // 顯示當前項目的前一個、當前、後一個（共三個）
  for (let i = -1; i <= 1; i++) {
    let index = currentLevelIndex.value + i
    // 處理循環：如果索引小於0，從尾部循環；如果索引超出，從頭部循環
    if (index < 0) {
      index = total + index
    } else if (index >= total) {
      index = index - total
    }
    result.push(vipConfigs.value[index])
  }
  return result
})

// 切換到上一個等級（無限循環）
const previousLevel = () => {
  if (currentLevelIndex.value > 0) {
    currentLevelIndex.value--
  } else {
    // 如果在第一個，跳到最後一個
    currentLevelIndex.value = vipConfigs.value.length - 1
  }
}

// 切換到下一個等級（無限循環）
const nextLevel = () => {
  if (currentLevelIndex.value < vipConfigs.value.length - 1) {
    currentLevelIndex.value++
  } else {
    // 如果在最後一個，跳回第一個
    currentLevelIndex.value = 0
  }
}

// 手機版觸屏滑動
const touchStartX = ref(0)
const touchEndX = ref(0)
const isDragging = ref(false)
const dragOffset = ref(0)
const hasDragged = ref(false)



// 開始觸屏
const handleTouchStart = (e: TouchEvent) => {
  touchStartX.value = e.touches[0].clientX
  isDragging.value = true
  hasDragged.value = false
}

// 觸屏移動
const handleTouchMove = (e: TouchEvent) => {
  if (!isDragging.value) return

  touchEndX.value = e.touches[0].clientX
  dragOffset.value = touchEndX.value - touchStartX.value

  if (Math.abs(dragOffset.value) > 10) {
    hasDragged.value = true
    e.preventDefault()
  }
}

// 觸屏結束
const handleTouchEnd = () => {
  if (!isDragging.value) return

  const swipeThreshold = 50
  const diff = touchEndX.value - touchStartX.value

  // 只有真正拖動，且滑動距離超過，才執行切換
  if (hasDragged.value && Math.abs(diff) > swipeThreshold) {
    if (diff > 0) {
      // 向右滑 = 上一個
      previousLevel()
    } else {
      // 向左滑 = 下一個
      nextLevel()
    }
  }

  // 重置狀態
  isDragging.value = false
  dragOffset.value = 0
  touchStartX.value = 0
  touchEndX.value = 0

  // 延遲重置，防止點擊事件
  setTimeout(() => {
    hasDragged.value = false
  }, 100)
}




// 格式化金額（除以1000轉換為元）
const formatAmount = (amount: number) => {
  return (amount / 1000).toLocaleString('zh-TW', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
}

// 載入用戶資料
const loadUserData = async () => {
  try {
    const response = await getUserFind()
    if (response.status === 0 && response.data) {
      // 從API回傳的data中提取需要的欄位
      const data = response.data
      // 使用類型斷言來處理可能不存在的欄位
      const vipLevel = 'vip_level' in data ? String(data.vip_level) : '1'
      const vipLevelName = 'vip_level_name' in data ? String(data.vip_level_name) : ''
      const totalRecharge =
        'total_recharge_amount' in data ? String(data.total_recharge_amount) : '0'
      const totalBet = 'total_bet_amount' in data ? String(data.total_bet_amount) : '0'

      userData.value = {
        vip_level: parseInt(vipLevel) || 1,
        vip_level_name: vipLevelName,
        total_recharge_amount: parseFloat(totalRecharge) || 0,
        total_bet_amount: parseFloat(totalBet) || 0,
      }
      // 設定當前等級索引（索引從0開始，所以等級-1）
      currentLevelIndex.value = userData.value.vip_level - 1
    }
  } catch (error) {
    console.error('載入用戶資料失敗:', error)
  }
}

// 載入VIP等級配置
const loadVipConfig = async () => {
  try {
    const response = await getVipLevelConfig()
    if (response.status === 0 && response.data) {
      vipConfigs.value = response.data.sort((a, b) => a.vip_level - b.vip_level)
    }
  } catch (error) {
    console.error('載入VIP等級配置失敗:', error)
  }
}

// 處理VIP升級
// const handleVipUpgrade = async () => {
//   if (isUpgrading.value || !canUpgrade.value) return

//   try {
//     isUpgrading.value = true

//     const response = await userVipUpdate()

//     if (response.status === 0 && response.data) {
//       const { old_vip_level, vip_level_name, upgrade_bonus } = response.data

//       // 顯示升級成功訊息
//       push.success(
//         `恭喜！您已成功從 VIP${old_vip_level} 升級到 ${vip_level_name}，獲得升級禮金 $${formatAmount(upgrade_bonus)}`,
//       )

//       // 重新載入用戶資料以更新VIP等級和相關資訊
//       await loadUserData()

//       // 更新當前等級索引
//       currentLevelIndex.value = userData.value.vip_level - 1
//     } else {
//       push.error(response.desc || '升級失敗，請稍後再試')
//     }
//   } catch (error) {
//     console.error('VIP升級失敗:', error)
//     push.error('升級失敗，請稍後再試')
//   } finally {
//     isUpgrading.value = false
//   }
// }

// 頁面載入時獲取數據
onMounted(async () => {
  await Promise.all([loadUserData(), loadVipConfig()])
})
</script>

<style scoped>
.vip-privileges {
  min-height: 100vh;
}

.account-header {
  background: rgba(7, 16, 37, 0.8);
  box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
  border-radius: 12px 0 0 0;
  border: 1px solid;
  border-image: linear-gradient(0deg, #2f4577, #9e9e9e) 1 1;
  height: 44px;
}

.current-vip-status {
  background: linear-gradient(135deg, #232c40 0%, #2a3548 100%);
  box-shadow: 0px 8px 32px rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(249, 177, 86, 0.2);
}

.progress-bar {
  width: 100%;
  height: 8px;
  background: #071025;
  border-radius: 4px;
  overflow: hidden;
  position: relative;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #4a90e2 0%, #dbb275 100%);
  border-radius: 4px;
  transition: width 0.3s ease;
}

/* VIP 進度條樣式 - 根據圖片設計 */
.vip-progress-bar {
  width: 100%;
  height: 8px;
  background: linear-gradient(90deg, rgba(249, 177, 86, 0.2) 0%, rgba(47, 69, 119, 0.3) 100%);
  border-radius: 6px;
  overflow: hidden;
  position: relative;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.3);
}

.vip-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #dbb275 0%, #dba960 50%, #dbb275 100%);
  border-radius: 6px;
  transition: width 0.5s ease;
  box-shadow: 0 0 10px rgba(249, 177, 86, 0.5);
  position: relative;
}

.vip-progress-fill::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 50%;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.3) 0%, transparent 100%);
  border-radius: 6px 6px 0 0;
}

.vip-flow-section {
  background: linear-gradient(135deg, #232c40 0%, #2a3548 100%);
  box-shadow: 0px 8px 32px rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(249, 177, 86, 0.1);
}

/* VIP 卡片樣式 */
.vip-level-card-wrapper {
  transition: all 0.3s ease;
}

.vip-card-container {
  position: relative;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

.vip-text {
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  font-weight: 900;
  letter-spacing: 1px;
}

/* 輪播按鈕樣式 */
.vip-carousel-btn {
  cursor: pointer;
  transition: all 0.3s ease;
}

.vip-carousel-btn:hover {
  transform: scale(1.1);
  box-shadow: 0 0 20px rgba(74, 144, 226, 0.5);
}

.vip-carousel-btn:active {
  transform: scale(0.95);
}

.benefit-card {
  background: #071025;
  box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;

  >.frame {
    content: '';
    width: calc(100% + 2px);
    height: calc(100% + 2px);
    position: absolute;
    border-radius: 8px;
    background: linear-gradient(0deg, #2f4577, #9e9e9e);
    top: -1px;
    left: -1px;
    z-index: 0;

    &.active {
      background: linear-gradient(0deg, #ab8b5a, #b78c49);
    }
  }

  >.content {
    width: 100%;
    height: 100%;
    background: #263042;
    box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
    border-radius: 8px;
    transition: all 0.3s ease;
    position: relative;
    z-index: 1;
  }
}

/* .benefit-card {
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.benefit-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(249, 177, 86, 0.1), transparent);
  transition: left 0.5s ease;
}

.benefit-card:hover::before {
  left: 100%;
}

.benefit-card:hover {
  transform: translateY(-2px);
  box-shadow: 0px 8px 24px rgba(249, 177, 86, 0.2);
} */

.vip-tabs button {
  transition: all 0.3s ease;
}

.vip-tabs button:hover {
  transform: translateY(-1px);
}

/* 手機版輪播樣式 */
.vip-mobile-carousel {
  padding: 0 1rem;
}

.vip-mobile-card {
  flex-shrink: 0;
  padding: 0 0.5rem;
}

.vip-mobile-card.active {
  width: 280px;
  opacity: 1;
}

.vip-mobile-card.inactive {
  width: 80px;
  opacity: 0.5;
  transform: scale(0.85);
}

.vip-mobile-card .vip-card-container {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  border-radius: 0.75rem;
  overflow: hidden;
}

/* 響應式設計 */
@media (max-width: 768px) {
  .vip-privileges {
    padding: 1rem;
  }

  .current-vip-status {
    padding: 1rem;
  }

  /* VIP 等級區塊響應式 */
  .vip-level-icon img {
    width: 80px !important;
    height: 80px !important;
  }

  .flex-1 h2 {
    font-size: 20px !important;
    margin-bottom: 1rem !important;
  }

  /* 升級按鈕響應式 */
  .vip-upgrade-btn {
    padding: 0.5rem 0.75rem !important;
    font-size: 12px !important;
  }

  /* VIP 卡片輪播響應式 - 手機版 */
  .vip-card-container img {
    width: 280px !important;
    height: 140px !important;
  }

  .vip-carousel-btn {
    width: 40px !important;
    height: 40px !important;
  }

  .vip-carousel-btn svg {
    width: 20px !important;
    height: 20px !important;
  }

  .vip-text {
    font-size: 24px !important;
  }

  .vip-card-container .absolute.inset-0 {
    padding-left: 1rem !important;
    padding-right: 1rem !important;
  }

  .vip-card-container .absolute.bottom-4 {
    left: 1rem !important;
    right: 1rem !important;
    font-size: 10px !important;
  }

  .vip-level-card-wrapper img.w-20 {
    width: 50px !important;
    height: 50px !important;
  }
}
</style>
