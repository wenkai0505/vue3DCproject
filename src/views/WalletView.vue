<template>
  <div class="wallet bg-[#1a1a2e] min-h-screen">
    <!-- 手機版 Header -->
    <MobilePageHeader title="錢包中心" />
    <img
      src="@/assets/images/page_wallet_bg.png"
      alt="notis-bg"
      class="fixed bottom-0 right-0 opacity-10"
    />
    <div class="md:p-4 p-4 relative z-1">
      <!-- 頂部區塊 -->
      <!-- 電腦版頂部區塊 -->
      <div class="bg-[rgba(22,33,62,.4)] rounded-lg p-6 mb-6 hidden md:block">
        <div class="flex items-center justify-between">
          <!-- 手動模式/錢包模式區塊 -->
          <div class="flex flex-col items-center justify-center w-1/4">
            <div class="text-[#fff] text-lg mb-4">手動模式</div>
            <div class="text-[#999999] text-sm">錢包模式</div>
          </div>

          <!-- 分隔線 -->
          <div class="wallet-border mx-4"></div>

          <!-- 第三方餘額區塊 -->
          <div class="flex flex-col items-center justify-center w-1/4">
            <div class="text-white text-lg mb-4">
              TWD {{ (totalThirdPartyBalance / 10).toFixed(2) }}
            </div>
            <div class="text-[#999999] text-sm">第三方餘額</div>
          </div>

          <!-- 分隔線 -->
          <div class="wallet-border mx-4"></div>

          <!-- 中心錢包餘額區塊 -->
          <div class="flex flex-col items-center justify-center w-1/4">
            <div class="text-white text-lg mb-4">
              TWD {{ formatMoney(centerWalletBalance.toString()) }}
            </div>
            <div class="text-[#999999] text-sm">中心錢包餘額</div>
          </div>

          <!-- 一鍵取回按鈕 -->
          <button
            @click="withdrawAllBalance"
            class="recycle-btn relative flex items-center flex-col justify-center text-white font-medium transition-all duration-200 hover:brightness-110 text-[16px]"
          >
            <img src="/src/assets/images/recycle-icon.png" alt="一鍵取回" class="w-6 h-6 mb-1" />
            一鍵取回
          </button>
        </div>
      </div>

      <!-- 手機版頂部區塊 -->
      <div class="bg-[rgba(22,33,62,.4)] rounded-lg p-4 mb-6 md:hidden">
        <!-- 錢包模式 -->
        <div class="text-center mb-4">
          <div class="text-[#999999] text-sm mb-1">錢包模式：</div>
          <div class="text-white text-lg">手動模式</div>
        </div>

        <!-- 餘額區域 -->
        <div class="grid grid-cols-2 gap-4 mb-4">
          <!-- 第三方餘額 -->
          <div class="text-center">
            <div class="text-white text-lg font-bold mb-1">
              TWD {{ (totalThirdPartyBalance / 10).toFixed(2) }}
            </div>
            <div class="text-[#999999] text-sm">第三方餘額</div>
          </div>

          <!-- 中心錢包餘額 -->
          <div class="text-center">
            <div class="text-white text-lg font-bold mb-1">
              TWD {{ formatMoney(centerWalletBalance.toString()) }}
            </div>
            <div class="text-[#999999] text-sm">中心錢包餘額</div>
          </div>
        </div>

        <!-- 一鍵取回按鈕 -->
        <button
          @click="withdrawAllBalance"
          class="recycle-btn w-full text-black font-medium py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
        >
          <img src="/src/assets/images/recycle-icon.png" alt="一鍵取回" class="w-5 h-5" />
          一鍵取回
        </button>
      </div>

      <!-- 轉點區域 -->
      <!-- 電腦版轉點區域 -->
      <div class="bg-[rgba(22,33,62,.4)] rounded-lg p-6 mb-6 hidden md:block">
        <div class="grid grid-cols-4 gap-6 mb-6 items-center">
          <div>
            <CustomSelect
              v-model="transferForm.fromPlatform"
              :options="transferPlatformOptions"
              placeholder="選擇轉出平台"
              @change="handleFromPlatformChange"
            />
          </div>
          <div>
            <CustomSelect
              v-model="transferForm.toPlatform"
              :options="transferToPlatformOptions"
              placeholder="選擇轉入平台"
            />
          </div>
          <div>
            <input
              v-model="transferForm.amount"
              type="number"
              step="0.01"
              min="0"
              placeholder="請輸入轉點金額"
              class="w-full px-4 py-3 bg-[#1a1a2e] border border-[#374151] rounded-lg text-white text-sm placeholder-[#666] focus:border-[#d4af37] focus:outline-none"
            />
          </div>
          <button
            @click="confirmTransfer"
            :disabled="!canTransfer"
            :class="[
              'transfer-submit-btn relative flex items-center justify-center text-white font-medium transition-all duration-200',
              canTransfer ? 'hover:brightness-110' : 'opacity-50 cursor-not-allowed',
            ]"
          >
            確認
          </button>
        </div>
      </div>

      <!-- 手機版轉點區域 -->
      <div class="bg-[rgba(22,33,62,.4)] rounded-lg p-4 mb-6 md:hidden">
        <div class="space-y-4">
          <!-- 轉出平台 -->
          <div>
            <label class="block text-white text-sm mb-2">轉出平台</label>
            <CustomSelect
              v-model="transferForm.fromPlatform"
              :options="transferPlatformOptions"
              placeholder="選擇轉出平台"
              @change="handleFromPlatformChange"
            />
          </div>

          <!-- 轉入平台 -->
          <div>
            <label class="block text-white text-sm mb-2">轉入平台</label>
            <CustomSelect
              v-model="transferForm.toPlatform"
              :options="transferToPlatformOptions"
              placeholder="選擇轉入平台"
            />
          </div>

          <!-- 轉點金額 -->
          <div>
            <label class="block text-white text-sm mb-2">轉點金額</label>
            <input
              v-model="transferForm.amount"
              type="number"
              step="0.01"
              min="0"
              placeholder="請輸入轉點金額"
              class="w-full px-4 py-3 bg-[#1a1a2e] border border-[#374151] rounded-lg text-white text-sm placeholder-[#666] focus:border-[#d4af37] focus:outline-none"
            />
          </div>

          <!-- 確認按鈕 -->
          <button
            @click="confirmTransfer"
            :disabled="!canTransfer"
            :class="[
              'w-full py-3 rounded-lg font-medium transition-all duration-200',
              canTransfer
                ? 'bg-[#d4af37] text-black hover:bg-[#f0c040]'
                : 'bg-gray-500 text-gray-300 cursor-not-allowed opacity-50',
            ]"
          >
            確認
          </button>
        </div>
      </div>

      <!-- 平台卡片列表 -->
      <!-- 電腦版：5列布局 -->
      <div class="hidden md:grid grid-cols-5 gap-4">
        <div
          v-for="platform in thirdPartyWalletStore.platforms"
          :key="platform.company"
          class="pt-8"
        >
          <div class="game-card-content">
            <div class="content px-4 pb-4 flex flex-col pt-4">
              <div class="flex flex-col items-center mb-4">
                <div class="text-[#DBB275] text-xl text-center mb-2">{{ platform.name }}</div>
                <div class="text-white text-lg mb-4">
                  <span v-if="platform.status === 'loading'"> 讀取中... </span>
                  <span v-else-if="platform.status === 'error'"> 讀取失敗 </span>
                  <span v-else>${{ platform.balance.toFixed(2) }}</span>
                </div>
              </div>
              <button
                @click="withdrawPlatformBalance(platform.company)"
                :disabled="platform.balance <= 0"
                class="third-game-withdraw-btn-inline relative w-full text-white text-sm font-medium transition-all duration-200 hover:brightness-110"
              >
                取回餘額
              </button>
            </div>
            <div class="frame"></div>
          </div>
        </div>
      </div>

      <!-- 手機版：2列布局 -->
      <div class="md:hidden grid grid-cols-2 gap-3">
        <div
          v-for="platform in thirdPartyWalletStore.platforms"
          :key="platform.company"
          class="pt-4"
        >
          <div class="game-card-content-mobile">
            <div class="content-mobile px-3 pb-3 flex flex-col pt-3">
              <div class="flex flex-col items-center mb-3">
                <div class="text-[#DBB275] text-sm text-center mb-2 leading-tight">
                  {{ platform.name }}
                </div>
                <div class="text-white text-base mb-3">
                  <span v-if="platform.status === 'loading'" class="text-xs"> 讀取中... </span>
                  <span v-else-if="platform.status === 'error'" class="text-xs"> 讀取失敗 </span>
                  <span v-else>${{ platform.balance.toFixed(2) }}</span>
                </div>
              </div>
              <button
                @click="withdrawPlatformBalance(platform.company)"
                :disabled="platform.balance <= 0"
                class="w-full py-2 px-3 bg-[#d4af37] text-black font-medium text-xs rounded transition-all duration-200 hover:bg-[#f0c040] disabled:bg-gray-500 disabled:text-gray-300 disabled:cursor-not-allowed"
              >
                取回餘額
              </button>
            </div>
            <div class="frame-mobile"></div>
          </div>
        </div>
      </div>

      <!-- 確認彈窗 -->
      <div
        v-if="showConfirmDialog"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        @click="closeConfirmDialog"
      >
        <div class="bg-[rgba(22,33,62,.4)] rounded-lg p-6 max-w-md w-full mx-4" @click.stop>
          <h3 class="text-white text-lg font-bold mb-4">確認操作</h3>
          <p class="text-[#8b9dc3] mb-6">{{ confirmMessage }}</p>
          <div class="flex gap-3">
            <button
              @click="closeConfirmDialog"
              class="flex-1 px-4 py-2 bg-[#374151] text-white rounded-lg hover:bg-[#4b5563] transition-colors"
            >
              取消
            </button>
            <button
              @click="executeConfirmedAction"
              class="flex-1 px-4 py-2 bg-[#d4af37] text-black rounded-lg hover:bg-[#f0c040] transition-colors"
            >
              確認
            </button>
          </div>
        </div>
      </div>

      <!-- 加載中遮罩 -->
      <div
        v-if="loading"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      >
        <div class="bg-[rgba(22,33,62,.4)] rounded-lg p-6">
          <div class="flex items-center gap-3">
            <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-[#d4af37]"></div>
            <span class="text-white">處理中...</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
import { useThirdPartyWalletStore } from '@/stores/thirdPartyWallet'
import MobilePageHeader from '@/components/MobilePageHeader.vue'
import type { ThirdPartyPlatform } from '@/stores/thirdPartyWallet'
import {
  getUserPlayerThirdGame,
  userIncBalanceThirdGame,
  userDecBalanceThirdGame,
  getThirdPartyGames,
  getUserFind,
  type GameMenu,
  type GameProvider,
} from '@/lib/frontend_api'
import { formatMoney } from '@/lib/utils'
import { push } from 'notivue'
import CustomSelect from '@/components/CustomSelect.vue'

const userStore = useUserStore()
const thirdPartyWalletStore = useThirdPartyWalletStore()

const gameMenuData = ref<GameMenu | null>(null)

const transferForm = ref({
  fromPlatform: 'center',
  toPlatform: '',
  amount: '',
})

const showConfirmDialog = ref(false)
const confirmMessage = ref('')
const confirmAction = ref<() => void>(() => {})
const loading = ref(false)

// 計算屬性
const centerWalletBalance = computed(() => {
  return userStore.userData?.gold || 0
})

const totalThirdPartyBalance = computed(() => {
  return thirdPartyWalletStore.totalThirdPartyBalance * 10
})

const canTransfer = computed(() => {
  return (
    transferForm.value.fromPlatform &&
    transferForm.value.toPlatform &&
    transferForm.value.amount &&
    transferForm.value.fromPlatform !== transferForm.value.toPlatform &&
    parseFloat(transferForm.value.amount) > 0
  )
})

// 動態生成轉帳平台選項
const transferPlatformOptions = computed(() => {
  const options = [{ value: 'center', label: '中心平台' }]

  thirdPartyWalletStore.platforms.forEach((platform) => {
    options.push({
      value: platform.company,
      label: platform.name,
    })
  })

  return options
})

// 動態生成轉入平台選項（確保其中一邊一定是中心平台）
const transferToPlatformOptions = computed(() => {
  if (transferForm.value.fromPlatform === 'center') {
    // 如果轉出平台是中心平台，轉入平台只能選擇第三方平台
    return transferPlatformOptions.value.filter((option) => option.value !== 'center')
  } else {
    // 如果轉出平台是第三方平台，轉入平台只能是中心平台
    return transferPlatformOptions.value.filter((option) => option.value === 'center')
  }
})

// 監聽轉出平台變化，自動設置對應的轉入平台
const handleFromPlatformChange = (option?: { value: string | number; label: string }) => {
  // 從 option 對象獲取值，如果沒有則使用當前表單值
  const fromPlatform = String(option?.value || transferForm.value.fromPlatform)

  if (fromPlatform === 'center') {
    // 如果選擇中心平台，轉入平台設為第一個第三方平台
    const thirdPartyOptions = transferPlatformOptions.value.filter(
      (option) => option.value !== 'center',
    )
    transferForm.value.toPlatform = thirdPartyOptions.length > 0 ? thirdPartyOptions[0].value : ''
  } else {
    // 如果選擇第三方平台，轉入平台設為中心平台
    transferForm.value.toPlatform = 'center'
  }
}

// 更新用戶資訊（特別是中心錢包餘額）
const updateUserInfo = async () => {
  try {
    const response = await getUserFind()
    if (response.status === 0) {
      // 更新 userStore 中的金額
      if (userStore.userData) {
        userStore.userData.gold = response.data.gold
      }
    } else {
      push.error(response.desc)
      console.error('獲取用戶資訊失敗:', response.desc)
    }
  } catch (error) {
    console.error('獲取用戶資訊失敗:', error)
  }
}

// 獲取三方平台餘額 - 逐個請求避免同時請求過多
const fetchPlatformBalances = async () => {
  try {
    // 並行處理所有平台的餘額查詢，每個平台讀取到就立即更新
    // const promises = thirdPartyWalletStore.platforms.map(async (platform) => {
    // 逐個處理每個平台的餘額查詢，避免同時請求過多
    for (const platform of thirdPartyWalletStore.platforms) {
      try {
        const response = await getUserPlayerThirdGame(platform.company)
        if (response.status === 0) {
          const balance = response.data.player_info ? response.data.player_info.balance / 10 : 0
          // 立即更新單個平台的餘額
          thirdPartyWalletStore.updatePlatformBalance(platform.company, balance)
        } else {
          console.error(`獲取 ${platform.name} 平台餘額失敗:`, response.desc)
          // 設置為錯誤狀態
          thirdPartyWalletStore.updatePlatformBalance(platform.company, 0)
        }
      } catch (error) {
        console.error(`獲取 ${platform.name} 平台餘額異常:`, error)
        // 設置為錯誤狀態
        thirdPartyWalletStore.updatePlatformBalance(platform.company, -1)
      }
    // })
    // 等待所有請求完成
    // await Promise.all(promises)
    }
  } catch (error) {
    console.error('獲取平台餘額失敗:', error)
  }
}

// 動態獲取平台列表
const fetchPlatforms = async () => {
  try {
    const response = await getThirdPartyGames(0) // 傳入 0 只獲取平台代號

    if (response.status === 0 && response.data?.gameMenu) {
      gameMenuData.value = response.data.gameMenu
      const platformMap = new Map<string, ThirdPartyPlatform>() // 用於過濾重複平台

      // 從 API 回應中提取平台資訊
      Object.values(gameMenuData.value).forEach((categoryProviders) => {
        Object.values(categoryProviders).forEach((provider: GameProvider) => {
          // 使用平台代號作為 key 來過濾重複的平台
          if (!platformMap.has(provider.game_code)) {
            platformMap.set(provider.game_code, {
              company: provider.game_code,
              name: provider.name,
              logo: `/images/platforms/${provider.game_code}.svg`,
              balance: 0,
              status: 'loading',
            })
          }
        })
      })

      // 將 Map 轉換為陣列
      const uniquePlatformList = Array.from(platformMap.values())

      // 設置平台列表到 store
      thirdPartyWalletStore.setPlatforms(uniquePlatformList)

      // 設置轉帳表單的預設目標平台（確保邏輯正確）
      if (uniquePlatformList.length > 0 && !transferForm.value.toPlatform) {
        // 根據轉出平台自動設置轉入平台
        if (transferForm.value.fromPlatform === 'center') {
          // 轉出是中心平台，轉入設為第一個第三方平台
          transferForm.value.toPlatform = uniquePlatformList[0].company
        } else {
          // 轉出是第三方平台，轉入設為中心平台
          transferForm.value.toPlatform = 'center'
        }
      }

      // 獲取平台後立即獲取餘額
      await fetchPlatformBalances()
    } else {
      console.error('獲取平台列表失敗:', response.desc)
    }
  } catch (error) {
    console.error('獲取平台列表失敗:', error)
  }
}

// 確認轉點
const confirmTransfer = () => {
  const amount = parseFloat(transferForm.value.amount)
  const fromPlatformOption = transferPlatformOptions.value.find(
    (option) => option.value === transferForm.value.fromPlatform,
  )
  const toPlatformOption = transferPlatformOptions.value.find(
    (option) => option.value === transferForm.value.toPlatform,
  )

  const fromPlatformName = fromPlatformOption?.label || transferForm.value.fromPlatform
  const toPlatformName = toPlatformOption?.label || transferForm.value.toPlatform

  confirmMessage.value = `確認從 ${fromPlatformName} 轉點 $${amount.toFixed(2)} 到 ${toPlatformName}？`
  confirmAction.value = executeTransfer
  showConfirmDialog.value = true
}

// 執行轉點
const executeTransfer = async () => {
  try {
    loading.value = true
    closeConfirmDialog()

    const amount = parseFloat(transferForm.value.amount)

    if (
      transferForm.value.fromPlatform === 'center' &&
      transferForm.value.toPlatform !== 'center'
    ) {
      // 從中心錢包轉到第三方平台
      const response = await userIncBalanceThirdGame(transferForm.value.toPlatform, amount * 1000)
      if (response.status !== 0) {
        push.error(response.desc)
        loading.value = false
        return
      } else {
        push.success('轉點成功')
        // 更新 store 中的餘額記錄
        thirdPartyWalletStore.handleTransferToThirdParty(transferForm.value.toPlatform, amount)
        loading.value = false // 立即關閉 loading
        // 背景更新資料
        updateUserInfo()
        fetchPlatformBalances()
      }
    } else if (
      transferForm.value.fromPlatform !== 'center' &&
      transferForm.value.toPlatform === 'center'
    ) {
      // 從第三方平台轉到中心錢包
      const response = await userDecBalanceThirdGame(transferForm.value.fromPlatform, amount * 1000)
      if (response.status !== 0) {
        push.error(response.desc)
        loading.value = false
        return
      } else {
        push.success('取回餘額成功')
        // 更新 store 中的餘額記錄
        thirdPartyWalletStore.handleTransferFromThirdParty(transferForm.value.fromPlatform, amount)
        loading.value = false // 立即關閉 loading
        // 背景更新資料
        updateUserInfo()
        fetchPlatformBalances()
      }
    }

    // 清空表單
    transferForm.value.amount = ''
  } catch (error) {
    console.error('轉點失敗:', error)
    push.error('轉點失敗，請稍後再試')
    loading.value = false
  }
}

// 取回平台餘額
const withdrawPlatformBalance = (company: string) => {
  const platform = thirdPartyWalletStore.getPlatformByCompany(company)
  if (!platform || platform.balance === 0) return

  confirmMessage.value = `確認取回 ${platform.name} 的所有餘額 $${platform.balance.toFixed(2)}？`
  confirmAction.value = () => executeWithdraw(company)
  showConfirmDialog.value = true
}

// 執行取回
const executeWithdraw = async (company: string) => {
  try {
    loading.value = true
    closeConfirmDialog()

    const platform = thirdPartyWalletStore.getPlatformByCompany(company)
    if (!platform) return

    const originalBalance = platform.balance

    // 取回餘額（負數表示減少三方平台餘額）
    const response = await userDecBalanceThirdGame(company, platform.balance * 1000)

    if (response.status !== 0) {
      push.error(response.desc)
      loading.value = false
      return
    } else {
      push.success('取回餘額成功')
      // 更新 store 中的餘額記錄
      thirdPartyWalletStore.handleTransferFromThirdParty(company, originalBalance)
      loading.value = false // 立即關閉 loading
      // 背景更新資料
      updateUserInfo()
      fetchPlatformBalances()
    }
  } catch (error) {
    console.error('取回餘額失敗:', error)
    push.error('取回餘額失敗，請稍後再試')
    loading.value = false
  }
}

// 一鍵取回所有餘額
const withdrawAllBalance = () => {
  const totalBalance = totalThirdPartyBalance.value
  if (totalBalance === 0) return

  confirmMessage.value = `確認取回所有平台的餘額 $${(totalBalance / 10).toFixed(2)}？`
  confirmAction.value = executeWithdrawAll
  showConfirmDialog.value = true
}

// 執行一鍵取回
const executeWithdrawAll = async () => {
  try {
    loading.value = true
    closeConfirmDialog()

    let totalWithdrawnAmount = 0
    let hasErrors = false
    const errorMessages: string[] = []

    // 逐個取回所有平台餘額
    for (const platform of thirdPartyWalletStore.platforms) {
      if (platform.balance > 0) {
        const response = await userDecBalanceThirdGame(platform.company, platform.balance * 1000)
        if (response.status !== 0) {
          // 失敗時記錄錯誤
          hasErrors = true
          errorMessages.push(`${platform.name}: ${response.desc}`)
        } else {
          // 成功時累加金額
          totalWithdrawnAmount += platform.balance
        }
      }
    }

    // 顯示結果
    if (hasErrors) {
      if (totalWithdrawnAmount > 0) {
        // 部分成功，部分失敗
        push.error(`部分取回成功，但有以下錯誤：\n${errorMessages.join('\n')}`)
      } else {
        // 全部失敗
        push.error(`一鍵取回失敗：\n${errorMessages.join('\n')}`)
      }
    } else if (totalWithdrawnAmount > 0) {
      // 全部成功
      push.success('一鍵取回成功')
    } else {
      // 沒有可取回的餘額
      push.error('沒有可取回的餘額')
    }

    loading.value = false // 立即關閉 loading

    // 如果有成功的操作，更新 store 和背景資料
    if (totalWithdrawnAmount > 0) {
      thirdPartyWalletStore.handleWithdrawAll()
      updateUserInfo()
      fetchPlatformBalances()
    }
  } catch (error) {
    console.error('一鍵取回失敗:', error)
    push.error('一鍵取回失敗，請稍後再試')
    loading.value = false
  }
}

// 關閉確認彈窗
const closeConfirmDialog = () => {
  showConfirmDialog.value = false
  confirmMessage.value = ''
  confirmAction.value = () => {}
}

// 執行確認的操作
const executeConfirmedAction = () => {
  confirmAction.value()
}

// 僅獲取平台列表（不獲取餘額）
const fetchPlatformListOnly = async () => {
  try {
    const response = await getThirdPartyGames(0) // 傳入 0 只獲取平台代號

    if (response.status === 0 && response.data?.gameMenu) {
      gameMenuData.value = response.data.gameMenu
      const platformMap = new Map<string, ThirdPartyPlatform>() // 用於過濾重複平台

      // 從 API 回應中提取平台資訊並過濾重複
      Object.values(gameMenuData.value).forEach((categoryProviders) => {
        Object.values(categoryProviders).forEach((provider: GameProvider) => {
          // 使用平台代號作為 key 來過濾重複的平台
          if (!platformMap.has(provider.game_code)) {
            platformMap.set(provider.game_code, {
              company: provider.game_code,
              name: provider.name,
              logo: `/images/platforms/${provider.game_code}.svg`,
              balance: 0,
              status: 'loading',
            })
          }
        })
      })

      // 將 Map 轉換為陣列並設置到 store
      const uniquePlatformList = Array.from(platformMap.values())
      thirdPartyWalletStore.setPlatforms(uniquePlatformList)

      // 設置轉帳表單的預設目標平台（確保邏輯正確）
      if (uniquePlatformList.length > 0 && !transferForm.value.toPlatform) {
        // 根據轉出平台自動設置轉入平台
        if (transferForm.value.fromPlatform === 'center') {
          // 轉出是中心平台，轉入設為第一個第三方平台
          transferForm.value.toPlatform = uniquePlatformList[0].company
        } else {
          // 轉出是第三方平台，轉入設為中心平台
          transferForm.value.toPlatform = 'center'
        }
      }
    } else {
      console.error('獲取平台列表失敗:', response.desc)
    }
  } catch (error) {
    console.error('獲取平台列表失敗:', error)
  }
}

// 組件掛載時獲取平台列表和餘額，並更新用戶資訊
onMounted(async () => {
  await updateUserInfo() // 首先更新用戶資訊

  // 檢查是否需要重新獲取數據
  if (thirdPartyWalletStore.shouldRefreshData()) {
    // 沒有有效的本地記錄，獲取新數據（包含平台列表和餘額）
    await fetchPlatforms()
  } else {
    // 有有效的本地記錄，只需要初始化遊戲菜單數據以支持轉帳選項，不重新獲取餘額
    await fetchPlatformListOnly()
    console.log('使用本地緩存的平台餘額數據')
  }
})
</script>

<style scoped>
/* 分隔線樣式 */
.wallet-border {
  width: 2px;
  height: 100px;
  background-image: url('/src/assets/images/wallet-border.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

/* 一鍵取回按鈕樣式 */
.recycle-btn {
  background-image: url('/src/assets/images/recycle-btn.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  width: 200px;
  height: 80px;
  border: none;
  color: white;
}

@media (max-width: 768px) {
  .recycle-btn {
    width: 100%;
    height: auto;
    background-size: cover;
    border-radius: 10px;
    overflow: hidden;
  }
}

/* 確認按鈕樣式 */
.transfer-submit-btn {
  background-image: url('/src/assets/images/transfer-submit-btn.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  width: 120px;
  height: 48px;
  border: none;
  color: white;
}

/* 第三方遊戲取回按鈕樣式 */
.third-game-withdraw-btn {
  background-image: url('/src/assets/images/third-game-withdraw-btn.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  width: 104.1%;
  height: 44%;
  border: none;
  color: white;
  margin-left: -2%;
  margin-top: -1.2%;
}

.third-game-withdraw-btn:hover:not(:disabled) {
  background-image: url('/src/assets/images/third-game-withdraw-btn-hover.png');
  width: 102.1%;
  height: 44%;
  border: none;
  color: white;
  margin-left: -0.8%;
  margin-top: -1.2%;
}

.third-game-withdraw-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* 內聯第三方遊戲取回按鈕樣式 */
.third-game-withdraw-btn-inline {
  background: linear-gradient(135deg, #dbb275 0%, #e5c48a 100%);
  border: 1px solid #dbb275;
  border-radius: 6px;
  width: 100%;
  height: 40px;
  color: #000;
  font-weight: 600;
  padding: 8px 16px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(219, 178, 117, 0.2);
}

.third-game-withdraw-btn-inline:hover:not(:disabled) {
  background: linear-gradient(135deg, #e5c48a 0%, #dbb275 100%);
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(219, 178, 117, 0.3);
}

.third-game-withdraw-btn-inline:disabled {
  background: linear-gradient(135deg, #666 0%, #888 100%);
  border-color: #666;
  color: #999;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.game-card-content {
  background: #071025;
  box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
  border-radius: 8px;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
  transition: all 0.3s ease;
  position: relative;
  > .frame {
    content: '';
    width: calc(100% + 2px);
    height: calc(100% + 2px);
    position: absolute;
    border-radius: 8px;
    border-bottom-left-radius: 0 !important;
    border-bottom-right-radius: 0 !important;
    background: linear-gradient(0deg, #2f4577, #9e9e9e);
    top: -1px;
    left: -1px;
    z-index: 0;

    &.active {
      background: linear-gradient(0deg, #ab8b5a, #b78c49);
    }
  }
  > .content {
    width: 100%;
    height: 100%;
    background: #071025;
    box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
    border-radius: 8px;
    border-bottom-left-radius: 0 !important;
    border-bottom-right-radius: 0 !important;
    transition: all 0.3s ease;
    position: relative;
    z-index: 1;
  }
}

/* 手機版卡片樣式 */
.game-card-content-mobile {
  background: #071025;
  box-shadow: 0px 3px 8px 0px rgba(4, 0, 0, 0.25);
  border-radius: 6px;
  transition: all 0.3s ease;
  position: relative;
  min-height: 120px;

  > .frame-mobile {
    content: '';
    width: calc(100% + 2px);
    height: calc(100% + 2px);
    position: absolute;
    border-radius: 6px;
    background: linear-gradient(0deg, #2f4577, #9e9e9e);
    top: -1px;
    left: -1px;
    z-index: 0;

    &.active {
      background: linear-gradient(0deg, #ab8b5a, #b78c49);
    }
  }

  > .content-mobile {
    width: 100%;
    height: 100%;
    background: #071025;
    box-shadow: 0px 3px 8px 0px rgba(4, 0, 0, 0.25);
    border-radius: 6px;
    transition: all 0.3s ease;
    position: relative;
    z-index: 1;
    min-height: 120px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
}
</style>
