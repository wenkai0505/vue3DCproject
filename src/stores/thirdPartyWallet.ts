import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface ThirdPartyPlatform {
  company: string
  name: string
  logo: string
  balance: number
  status?: 'loading' | 'error' | 'success'
  lastUpdated?: number // 時間戳
}

export const useThirdPartyWalletStore = defineStore(
  'thirdPartyWallet',
  () => {
    // 平台餘額記錄
    const platforms = ref<ThirdPartyPlatform[]>([])

    // 數據最後更新時間
    const lastUpdated = ref<number>(0)

    // 數據有效期（60分鐘）
    const DATA_VALIDITY_PERIOD = 60 * 60 * 1000

    // 計算屬性：檢查數據是否還有效
    const isDataValid = computed(() => {
      if (!lastUpdated.value || platforms.value.length === 0) return false
      return Date.now() - lastUpdated.value < DATA_VALIDITY_PERIOD
    })

    // 計算屬性：總第三方餘額
    const totalThirdPartyBalance = computed(() => {
      return platforms.value.reduce((sum, platform) => sum + platform.balance, 0)
    })

    // 設置平台列表
    const setPlatforms = (platformList: ThirdPartyPlatform[]) => {
      platforms.value = platformList.map((platform) => ({
        ...platform,
        lastUpdated: Date.now(),
      }))
      lastUpdated.value = Date.now()
    }

    // 更新單個平台餘額
    const updatePlatformBalance = (company: string, balance: number) => {
      const platform = platforms.value.find((p) => p.company === company)
      if (platform) {
        platform.balance = balance
        platform.status = balance >= 0 ? 'success' : 'error'
        platform.lastUpdated = Date.now()
        lastUpdated.value = Date.now()
      }
    }

    // 更新多個平台餘額
    const updatePlatformsBalance = (balanceUpdates: { company: string; balance: number }[]) => {
      balanceUpdates.forEach((update) => {
        updatePlatformBalance(update.company, update.balance)
      })
    }

    // 根據公司代碼獲取平台
    const getPlatformByCompany = (company: string): ThirdPartyPlatform | undefined => {
      return platforms.value.find((p) => p.company === company)
    }

    // 清除所有數據
    const clearData = () => {
      platforms.value = []
      lastUpdated.value = 0
    }

    // 檢查是否需要重新獲取數據
    const shouldRefreshData = (): boolean => {
      console.log('isDataValid.value', isDataValid.value)
      return true
    }

    // 轉帳後更新餘額（從中心錢包轉到第三方平台）
    const handleTransferToThirdParty = (company: string, amount: number) => {
      const platform = platforms.value.find((p) => p.company === company)
      if (platform) {
        platform.balance += amount
        platform.lastUpdated = Date.now()
        lastUpdated.value = Date.now()
      }
    }

    // 轉帳後更新餘額（從第三方平台轉到中心錢包）
    const handleTransferFromThirdParty = (company: string, amount: number) => {
      const platform = platforms.value.find((p) => p.company === company)
      if (platform) {
        platform.balance = Math.max(0, platform.balance - amount) // 確保餘額不會變成負數
        platform.lastUpdated = Date.now()
        lastUpdated.value = Date.now()
      }
    }

    // 一鍵取回後清空所有平台餘額
    const handleWithdrawAll = () => {
      platforms.value.forEach((platform) => {
        platform.balance = 0
        platform.lastUpdated = Date.now()
      })
      lastUpdated.value = Date.now()
    }

    return {
      platforms,
      lastUpdated,
      isDataValid,
      totalThirdPartyBalance,
      setPlatforms,
      updatePlatformBalance,
      updatePlatformsBalance,
      getPlatformByCompany,
      clearData,
      shouldRefreshData,
      handleTransferToThirdParty,
      handleTransferFromThirdParty,
      handleWithdrawAll,
    }
  },
  {
    persist: {
      key: 'dc-third-party-wallet-store',
      storage: localStorage,
    },
  },
)
