<template>
  <div class="deposit-test p-8 w-full bg-[#071025] min-h-screen">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-white text-2xl font-bold mb-8">充值確認彈窗測試</h1>

      <!-- 測試按鈕 -->
      <div class="space-y-4 mb-8">
        <div>
          <label class="block text-white text-sm mb-2">充值金額測試</label>
          <input
            v-model="testAmount"
            type="text"
            placeholder="請輸入金額"
            class="w-full max-w-md px-4 py-3 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-lg text-white text-sm focus:border-[#FFA200] focus:outline-none"
          />
        </div>

        <button
          @click="showTestConfirm"
          class="px-6 py-3 bg-[#FFA200] text-black rounded-lg hover:bg-[#FFD084] transition-colors font-medium"
        >
          測試確認彈窗
        </button>
      </div>

      <!-- 系統設定顯示 -->
      <div class="bg-[#1a1a2e] rounded-lg p-6 mb-6">
        <h2 class="text-white text-lg font-semibold mb-4">當前系統設定</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="bg-[#2a2a3e] p-4 rounded-lg">
            <h3 class="text-[#FFA200] font-medium mb-2">USDT設定</h3>
            <p class="text-white text-sm">匯率：{{ userStore.usdtRate }}</p>
            <p class="text-white text-sm">TRC20：{{ userStore.usdtTrc20Address || '未設定' }}</p>
            <p class="text-white text-sm">ERC20：{{ userStore.usdtErc20Address || '未設定' }}</p>
          </div>

          <div class="bg-[#2a2a3e] p-4 rounded-lg">
            <h3 class="text-[#FFA200] font-medium mb-2">金額計算</h3>
            <p class="text-white text-sm">充值金額：{{ formatTestAmount }} USDT</p>
            <p class="text-white text-sm">約等於：{{ formatTestTwdAmount }} TWD</p>
          </div>
        </div>
      </div>

      <!-- 確認彈窗 -->
      <div
        v-if="showConfirm"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        @click="closeConfirmDialog"
      >
        <div
          class="bg-[#16213e] rounded-lg p-6 max-w-lg w-full mx-4 border border-[#374151]"
          @click.stop
        >
          <div class="text-center mb-6">
            <h3 class="text-white text-xl font-bold mb-2">確認充值資訊</h3>
            <p class="text-gray-400 text-sm">請保存好以下資訊</p>
          </div>

          <div class="space-y-4 mb-6">
            <!-- USDT TRC20收款錢包 -->
            <div class="bg-[#1a1a2e] rounded-lg p-4">
              <div class="flex items-center justify-between mb-2">
                <span class="text-white text-sm font-medium">USDT TRC20收款錢包</span>
                <button
                  @click="copyAddress(userStore.usdtTrc20Address)"
                  class="px-3 py-1 bg-[#d4af37] text-black text-xs rounded hover:bg-[#f0c040] transition-colors"
                >
                  複製地址
                </button>
              </div>
              <div class="text-gray-300 text-xs break-all font-mono">
                {{ userStore.usdtTrc20Address || '未設定' }}
              </div>
            </div>

            <!-- USDT ERC20收款錢包 -->
            <div class="bg-[#1a1a2e] rounded-lg p-4">
              <div class="flex items-center justify-between mb-2">
                <span class="text-white text-sm font-medium">USDT ERC20收款錢包</span>
                <button
                  @click="copyAddress(userStore.usdtErc20Address)"
                  class="px-3 py-1 bg-[#d4af37] text-black text-xs rounded hover:bg-[#f0c040] transition-colors"
                >
                  複製地址
                </button>
              </div>
              <div class="text-gray-300 text-xs break-all font-mono">
                {{ userStore.usdtErc20Address || '未設定' }}
              </div>
            </div>

            <!-- 充值金額資訊 -->
            <div class="bg-[#1a1a2e] rounded-lg p-4">
              <div class="text-white text-sm font-medium mb-2">充值金額資訊</div>
              <div class="space-y-1">
                <div class="flex justify-between text-sm">
                  <span class="text-gray-400">充值金額:</span>
                  <span class="text-yellow-400">{{ formatTestAmount }} USDT</span>
                </div>
                <div class="flex justify-between text-sm">
                  <span class="text-gray-400">目前匯率:</span>
                  <span class="text-white">1 USDT = {{ userStore.usdtRate }} TWD</span>
                </div>
                <div class="flex justify-between text-sm">
                  <span class="text-gray-400">約等於:</span>
                  <span class="text-green-400">{{ formatTestTwdAmount }} TWD</span>
                </div>
              </div>
            </div>
          </div>

          <div class="flex gap-3">
            <button
              @click="closeConfirmDialog"
              class="flex-1 px-4 py-2 bg-[#374151] text-white rounded-lg hover:bg-[#4b5563] transition-colors"
            >
              取消
            </button>
            <button
              @click="confirmTest"
              class="flex-1 px-4 py-2 bg-[#d4af37] text-black rounded-lg hover:bg-[#f0c040] transition-colors"
            >
              確認充值
            </button>
          </div>
        </div>
      </div>

      <!-- 複製成功提示 -->
      <div
        v-if="showCopySuccess"
        class="fixed top-4 right-4 z-50 bg-[#16213e] rounded-lg p-4 border border-[#d4af37] shadow-lg"
      >
        <div class="text-white">地址已複製到剪貼板</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
import { getSystemSetting } from '@/lib/frontend_api'
import { push } from 'notivue'

const userStore = useUserStore()
const testAmount = ref('5000')
const showConfirm = ref(false)
const showCopySuccess = ref(false)

// 計算屬性：格式化測試金額
const formatTestAmount = computed(() => {
  const amount = parseFloat(testAmount.value.replace(/,/g, ''))
  return isNaN(amount) ? '0' : (amount / 1000).toFixed(2)
})

// 計算屬性：計算台幣金額
const formatTestTwdAmount = computed(() => {
  const amount = parseFloat(testAmount.value.replace(/,/g, ''))
  if (isNaN(amount)) return '0'
  const usdtAmount = amount / 1000
  const twdAmount = usdtAmount * userStore.usdtRate
  return twdAmount.toLocaleString()
})

// 載入系統設定
const loadSystemSettings = async () => {
  try {
    const response = await getSystemSetting()
    if (response.status === 0) {
      userStore.setSystemSettings(response.data)
      console.log('系統設定載入成功:', response.data)
    } else {
      console.error('獲取系統設定失敗:', response.desc)
    }
  } catch (error) {
    console.error('載入系統設定失敗:', error)
  }
}

// 顯示測試確認彈窗
const showTestConfirm = () => {
  if (!testAmount.value) {
    push.warning('請輸入測試金額')
    return
  }
  showConfirm.value = true
}

// 關閉確認彈窗
const closeConfirmDialog = () => {
  showConfirm.value = false
}

// 複製地址到剪貼板
const copyAddress = async (address: string) => {
  if (!address) {
    push.warning('地址未設定')
    return
  }

  try {
    await navigator.clipboard.writeText(address)
    showCopySuccess.value = true
    setTimeout(() => {
      showCopySuccess.value = false
    }, 2000)
  } catch (error) {
    console.error('複製失敗:', error)
    // 備用方案：使用舊的複製方法
    const textArea = document.createElement('textarea')
    textArea.value = address
    document.body.appendChild(textArea)
    textArea.select()
    try {
      document.execCommand('copy')
      showCopySuccess.value = true
      setTimeout(() => {
        showCopySuccess.value = false
      }, 2000)
    } catch (err) {
      console.error('複製失敗:', err)
      push.error('複製失敗，請手動複製地址')
    }
    document.body.removeChild(textArea)
  }
}

// 確認測試
const confirmTest = () => {
  push.success('測試確認功能正常！')
  closeConfirmDialog()
}

onMounted(() => {
  loadSystemSettings()
})
</script>

<style scoped>
.deposit-test {
  color: #ffffff;
}
</style>
