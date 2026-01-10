<template>
  <div class="withdraw-test p-8 w-full bg-[#071025] min-h-screen">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-white text-2xl font-bold mb-8">提領確認彈窗測試</h1>

      <!-- 測試控制面板 -->
      <div class="bg-[#1a1a2e] rounded-lg p-6 mb-6">
        <h2 class="text-white text-lg font-semibold mb-4">測試設定</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-white text-sm mb-2">提領方式</label>
            <select
              v-model="testWalletType"
              class="w-full px-4 py-3 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-lg text-white text-sm focus:border-[#FFA200] focus:outline-none"
            >
              <option value="bank">銀行帳戶</option>
              <option value="usdt">USDT錢包</option>
            </select>
          </div>

          <div>
            <label class="block text-white text-sm mb-2">提領金額</label>
            <input
              v-model="testAmount"
              type="number"
              placeholder="請輸入金額"
              class="w-full px-4 py-3 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-lg text-white text-sm focus:border-[#FFA200] focus:outline-none"
            />
          </div>

          <div class="flex items-end">
            <button
              @click="showTestConfirm"
              class="w-full px-6 py-3 bg-[#FFA200] text-black rounded-lg hover:bg-[#FFD084] transition-colors font-medium"
            >
              測試確認彈窗
            </button>
          </div>
        </div>
      </div>

      <!-- 系統設定顯示 -->
      <div class="bg-[#1a1a2e] rounded-lg p-6 mb-6">
        <h2 class="text-white text-lg font-semibold mb-4">當前系統設定</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="bg-[#2a2a3e] p-4 rounded-lg">
            <h3 class="text-[#FFA200] font-medium mb-2">USDT設定</h3>
            <p class="text-white text-sm">匯率：1 USDT = {{ userStore.usdtRate }} TWD</p>
          </div>

          <div class="bg-[#2a2a3e] p-4 rounded-lg">
            <h3 class="text-[#FFA200] font-medium mb-2">金額計算</h3>
            <p class="text-white text-sm">
              提領金額：{{ testAmount }} {{ testWalletType === 'bank' ? 'TWD' : 'USDT' }}
            </p>
            <p class="text-white text-sm" v-if="testWalletType === 'usdt'">
              約等於：{{ formatTestTwdAmount }} TWD
            </p>
          </div>
        </div>
      </div>

      <!-- 模擬帳戶資訊 -->
      <div class="bg-[#1a1a2e] rounded-lg p-6 mb-6">
        <h2 class="text-white text-lg font-semibold mb-4">模擬帳戶資訊</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="bg-[#2a2a3e] p-4 rounded-lg">
            <h3 class="text-[#FFA200] font-medium mb-2">銀行帳戶</h3>
            <p class="text-white text-sm">銀行：測試銀行</p>
            <p class="text-white text-sm">分行：總行</p>
            <p class="text-white text-sm">帳號：1234567890</p>
            <p class="text-white text-sm">戶名：測試用戶</p>
          </div>

          <div class="bg-[#2a2a3e] p-4 rounded-lg">
            <h3 class="text-[#FFA200] font-medium mb-2">USDT錢包</h3>
            <p class="text-white text-sm">名稱：主要錢包</p>
            <p class="text-white text-sm">協議：TRC20</p>
            <p class="text-white text-sm">地址：TM...abc123</p>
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
            <h3 class="text-white text-xl font-bold mb-2">確認提領資訊</h3>
            <p class="text-gray-400 text-sm">請確認以下提領資訊</p>
          </div>

          <div class="space-y-4 mb-6">
            <!-- 提領方式資訊 -->
            <div class="bg-[#1a1a2e] rounded-lg p-4">
              <div class="text-white text-sm font-medium mb-2">提領方式</div>
              <div class="text-gray-300 text-sm">
                {{ testWalletType === 'bank' ? '銀行帳戶' : 'USDT錢包' }}
              </div>
            </div>

            <!-- 提領帳戶資訊 -->
            <div class="bg-[#1a1a2e] rounded-lg p-4">
              <div class="text-white text-sm font-medium mb-2">
                {{ testWalletType === 'bank' ? '提領銀行帳戶' : '提領USDT錢包' }}
              </div>
              <div class="space-y-1">
                <template v-if="testWalletType === 'bank'">
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">銀行名稱:</span>
                    <span class="text-white">測試銀行</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">分行名稱:</span>
                    <span class="text-white">總行</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">帳戶號碼:</span>
                    <span class="text-white">1234567890</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">戶名:</span>
                    <span class="text-white">測試用戶</span>
                  </div>
                </template>
                <template v-else>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">錢包名稱:</span>
                    <span class="text-white">主要錢包</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">協議類型:</span>
                    <span class="text-white">TRC20</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">錢包地址:</span>
                    <span class="text-white text-xs break-all font-mono"
                      >TMsFo2hnHVwoBu7o3Gux1UQiyiEALULtAR</span
                    >
                  </div>
                </template>
              </div>
            </div>

            <!-- 提領金額資訊 -->
            <div class="bg-[#1a1a2e] rounded-lg p-4">
              <div class="text-white text-sm font-medium mb-2">提領金額資訊</div>
              <div class="space-y-1">
                <template v-if="testWalletType === 'bank'">
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">提領金額:</span>
                    <span class="text-yellow-400">{{ formatTestAmount }} TWD</span>
                  </div>
                </template>
                <template v-else>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">提領金額:</span>
                    <span class="text-yellow-400">{{ formatTestUsdtAmount }} USDT</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">目前匯率:</span>
                    <span class="text-white">1 USDT = {{ userStore.usdtRate }} TWD</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">約等於:</span>
                    <span class="text-green-400">{{ formatTestTwdAmount }} TWD</span>
                  </div>
                </template>
              </div>
            </div>

            <!-- 提醒資訊 -->
            <div class="bg-[#2a1a1a] border border-yellow-600 rounded-lg p-4">
              <div class="text-yellow-400 text-sm font-medium mb-2">重要提醒</div>
              <div class="text-yellow-300 text-xs space-y-1">
                <p>• 請確認提領資訊無誤，訂單提交後無法修改</p>
                <p>• 提領處理時間為1-3個工作天</p>
                <p v-if="testWalletType === 'usdt'">• USDT提領將按當前匯率進行轉換</p>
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
              確認提領
            </button>
          </div>
        </div>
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
const testWalletType = ref<'bank' | 'usdt'>('bank')
const testAmount = ref('1000')
const showConfirm = ref(false)

// 計算屬性：格式化測試金額
const formatTestAmount = computed(() => {
  const amount = parseFloat(testAmount.value)
  return isNaN(amount) ? '0' : amount.toLocaleString()
})

// 計算屬性：格式化 USDT 金額
const formatTestUsdtAmount = computed(() => {
  const amount = parseFloat(testAmount.value)
  if (isNaN(amount)) return '0.00'
  return (amount / userStore.usdtRate).toFixed(2)
})

// 計算屬性：計算 TWD 金額（用於 USDT 提領顯示）
const formatTestTwdAmount = computed(() => {
  const amount = parseFloat(testAmount.value)
  if (isNaN(amount)) return '0'
  return amount.toLocaleString()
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

// 確認測試
const confirmTest = () => {
  push.success('測試確認功能正常！提領訂單已模擬創建')
  closeConfirmDialog()
}

onMounted(() => {
  loadSystemSettings()
})
</script>

<style scoped>
.withdraw-test {
  color: #ffffff;
}
</style>
