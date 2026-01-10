<template>
  <div class="system-settings-demo p-8 w-full bg-[#071025] min-h-screen">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-white text-2xl font-bold mb-8">系統設定演示</h1>

      <!-- 系統設定顯示 -->
      <div class="bg-[#1a1a2e] rounded-lg p-6 mb-6">
        <h2 class="text-white text-lg font-semibold mb-4">系統設定資訊</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="bg-[#2a2a3e] p-4 rounded-lg">
            <h3 class="text-[#FFA200] font-medium mb-2">客服資訊</h3>
            <p class="text-white text-sm">LINE客服：{{ userStore.lineCustomerService }}</p>
            <p class="text-white text-sm">TG客服：{{ userStore.telegramCustomerService }}</p>
          </div>

          <div class="bg-[#2a2a3e] p-4 rounded-lg">
            <h3 class="text-[#FFA200] font-medium mb-2">USDT設定</h3>
            <p class="text-white text-sm">USDT匯率：{{ userStore.usdtRate }}</p>
            <p class="text-white text-sm">ERC20錢包：{{ userStore.usdtErc20Address }}</p>
            <p class="text-white text-sm">TRC20錢包：{{ userStore.usdtTrc20Address }}</p>
          </div>

          <div class="bg-[#2a2a3e] p-4 rounded-lg">
            <h3 class="text-[#FFA200] font-medium mb-2">平台設定</h3>
            <p class="text-white text-sm">網站盤口模式：{{ websiteBettingModeText }}</p>
          </div>
        </div>
      </div>

      <!-- 所有設定列表 -->
      <div class="bg-[#1a1a2e] rounded-lg p-6">
        <h2 class="text-white text-lg font-semibold mb-4">所有系統設定</h2>
        <div class="space-y-3">
          <div
            v-for="setting in userStore.systemSettings"
            :key="setting.key_name"
            class="bg-[#2a2a3e] p-4 rounded-lg"
          >
            <div class="flex justify-between items-start mb-2">
              <h3 class="text-[#FFA200] font-medium">{{ setting.name }}</h3>
              <span class="text-xs text-gray-400">{{ setting.key_name }}</span>
            </div>
            <p class="text-white text-sm mb-1">值：{{ setting.key_value }}</p>
            <p class="text-gray-400 text-xs">{{ setting.description }}</p>
          </div>
        </div>
      </div>

      <!-- 操作按鈕 -->
      <div class="mt-6 flex gap-4">
        <button
          @click="loadSettings"
          :disabled="loading"
          class="px-6 py-2 bg-[#FFA200] text-black rounded-lg hover:bg-[#FFD084] transition-colors disabled:opacity-50"
        >
          {{ loading ? '載入中...' : '重新載入設定' }}
        </button>

        <button
          @click="clearSettings"
          class="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          清除設定
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useUserStore } from '@/stores/user'
import { getSystemSetting } from '@/lib/frontend_api'

const userStore = useUserStore()
const loading = ref(false)

// 計算屬性：網站盤口模式文字
const websiteBettingModeText = computed(() => {
  const mode = userStore.websiteBettingMode
  switch (mode) {
    case 1:
      return '現金'
    case 2:
      return 'USDTG'
    case 3:
      return '信用'
    default:
      return '未知'
  }
})

// 載入系統設定
const loadSettings = async () => {
  loading.value = true
  try {
    const response = await getSystemSetting()
    if (response.status === 0) {
      userStore.setSystemSettings(response.data)
      console.log('系統設定載入成功')
    } else {
      console.error('載入系統設定失敗:', response.desc)
    }
  } catch (error) {
    console.error('載入系統設定失敗:', error)
  } finally {
    loading.value = false
  }
}

// 清除設定
const clearSettings = () => {
  userStore.clearSystemSettings()
  console.log('系統設定已清除')
}

// 頁面載入時自動載入設定
loadSettings()
</script>

<style scoped>
.system-settings-demo {
  color: #ffffff;
}
</style>
