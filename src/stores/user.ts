import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { UserData, UserFindData, SystemSetting } from '@/lib/frontend_api'
import { formatMoney } from '@/lib/utils'

export const useUserStore = defineStore(
  'user',
  () => {
    // 用戶資料
    const userData = ref<UserData | null>(null)
    // Token
    const token = ref<string | null>(null)
    // 系統設定
    const systemSettings = ref<SystemSetting[]>([])
    // 是否需要顯示登入彈窗（用於 token 過期等情況）
    const shouldShowAuthModal = ref(false)
    const authModalDefaultTab = ref<'login' | 'register'>('login')
    // 是否需要關閉公告彈窗（當登入彈窗顯示時）
    const shouldCloseAnnouncementModal = ref(false)

    // 觸發顯示登入彈窗
    const triggerAuthModal = (tab: 'login' | 'register' = 'login') => {
      authModalDefaultTab.value = tab
      shouldShowAuthModal.value = true
      // 同時觸發關閉公告彈窗
      shouldCloseAnnouncementModal.value = true
    }

    // 重置登入彈窗觸發狀態
    const resetAuthModalTrigger = () => {
      shouldShowAuthModal.value = false
    }

    // 重置公告彈窗關閉觸發狀態
    const resetAnnouncementModalTrigger = () => {
      shouldCloseAnnouncementModal.value = false
    }

    // 計算屬性：登入狀態
    const isLoggedIn = computed(() => {
      return !!(userData.value && token.value)
    })

    // 計算屬性：用戶頭像
    const userAvatar = computed(() => {
      return (
        userData.value?.avatar_url ||
        'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPGRlZnM+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImJnR3JhZGllbnQiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojRDNDREE4O3N0b3Atb3BhY2l0eToxIiAvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNCNzhDNDk7c3RvcC1vcGFjaXR5OjEiIC8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogIDwvZGVmcz4KICA8Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI1MCIgZmlsbD0idXJsKCNiZ0dyYWRpZW50KSIvPgogIDxnIGZpbGw9IiNGRkZGRkYiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDUwLDUwKSI+CiAgICA8Y2lyY2xlIGN4PSIwIiBjeT0iLTEwIiByPSIxMiIvPgogICAgPHBhdGggZD0iTSAtMjAsMjAgUSAtMjAsMTAgLTE1LDUgUSAtMTAsMCAwLDAgUSAxMCwwIDE1LDUgUSAyMCwxMCAyMCwyMCBMIDIwLDI1IEwgLTIwLDI1IFoiLz4KICA8L2c+Cjwvc3ZnPg=='
      )
    })

    // 計算屬性：用戶名稱
    const userName = computed(() => {
      return userData.value?.account_name || ''
    })

    //計算屬性：用戶等級
    const userVipLavel = computed(() => {
      return userData.value?.vip_level || 0
    })

    // 計算屬性：用戶餘額（格式化顯示）
    const userBalance = computed(() => {
      if (!userData.value?.gold) return '$ 0.00'
      return `$ ${formatMoney(userData.value.gold.toString())}`
    })

    // 計算屬性：系統設定便利獲取
    const getSystemSetting = (keyName: string): string => {
      const setting = systemSettings.value.find((s) => s.key_name === keyName)
      return setting?.key_value || ''
    }

    // 計算屬性：LINE客服
    const lineCustomerService = computed(() => {
      return getSystemSetting('LINE_CUSTOMER_SERVICE_ACCOUNT')
    })

    // 計算屬性：TG客服
    const telegramCustomerService = computed(() => {
      return getSystemSetting('TELEGRAM_CUSTOMER_SERVICE_ACCOUNT')
    })

    // 計算屬性：USDT匯率
    const usdtRate = computed(() => {
      return parseInt(getSystemSetting('USDT_RATE')) || 32
    })

    // 計算屬性：USDT ERC20收款錢包
    const usdtErc20Address = computed(() => {
      return getSystemSetting('COMPANY_USDT_ERC20_ADDRESS')
    })

    // 計算屬性：USDT TRC20收款錢包
    const usdtTrc20Address = computed(() => {
      return getSystemSetting('COMPANY_USDT_TRC20_ADDRESS')
    })

    // 計算屬性：網站盤口模式
    const websiteBettingMode = computed(() => {
      return parseInt(getSystemSetting('WEBSITE_BETTING_MODE')) || 3
    })

    // 設置用戶資料
    const setUserData = (user: UserData) => {
      userData.value = user
      token.value = user.token
    }

    // 設置系統設定
    const setSystemSettings = (settings: SystemSetting[]) => {
      systemSettings.value = settings
    }

    // 清除系統設定
    const clearSystemSettings = () => {
      systemSettings.value = []
    }

    // 更新用戶資料（從 getUserFind API 響應）
    const updateUserDataFromFind = (findData: UserFindData) => {
      if (userData.value) {
        // 將字串類型轉換為數字類型（如果需要）
        userData.value.uid = parseInt(findData.uid)
        userData.value.account_name = findData.account_name
        userData.value.nick_name = findData.nick_name
        userData.value.real_name = findData.real_name
        userData.value.phone_num = findData.phone_num
        userData.value.gold = parseInt(findData.gold)
        userData.value.gender = parseInt(findData.gender)
        userData.value.vip_level = parseInt(findData.vip_level)
        userData.value.risk_level = parseInt(findData.risk_level)
        userData.value.avatar_url = findData.avatar_url || ''
        userData.value.line = findData.line
        userData.value.weixin = findData.weixin || ''
        userData.value.id_card_number = findData.id_card_number
        userData.value.id_card_front_img_path = findData.id_card_front_img_path
        userData.value.id_card_back_img = findData.id_card_back_img
        userData.value.issue_site_id = findData.issue_site_id
        userData.value.apply_code = findData.apply_code
        userData.value.apply_yymmdd = findData.apply_yymmdd
        userData.value.account_status = parseInt(findData.account_status)
        userData.value.birthday = findData.birthday
        userData.value.account_verify_status = parseInt(findData.account_verify_status)
        userData.value.verify_completed_at = findData.verify_completed_at || ''
        userData.value.last_login_ip = findData.last_login_ip
        userData.value.last_login_at = findData.last_login_at
        userData.value.created_at = findData.created_at
        userData.value.updated_at = findData.updated_at
        userData.value.is_test = parseInt(findData.is_test)
        userData.value.remark = findData.remark || ''
        userData.value.ibon_store_id = findData.ibon_store_id || ''
        userData.value.share_code = findData.share_code || ''
        // 如果 UserData 有 register_time 欄位，設置它
        if ('register_time' in userData.value) {
          userData.value.register_time = findData.register_time
        }
      }
    }

    // 清除用戶資料
    const clearUserData = () => {
      userData.value = null
      token.value = null
      clearSystemSettings()
      localStorage.removeItem('token')
      localStorage.removeItem('admin_id')
      localStorage.removeItem('account_name')
      localStorage.removeItem('role_id')
    }

    // 更新用戶金幣
    const updateGold = (newGold: number) => {
      if (userData.value) {
        userData.value.gold = newGold
      }
    }

    // 登出
    const logout = () => {
      clearUserData()
      // 清除三方平台餘額記錄
      localStorage.removeItem('dc-third-party-wallet-store')
      // 可以在這裡添加其他登出邏輯，如 API 調用
    }

    return {
      userData,
      token,
      systemSettings,
      isLoggedIn,
      userAvatar,
      userName,
      userBalance,
      lineCustomerService,
      telegramCustomerService,
      usdtRate,
      usdtErc20Address,
      usdtTrc20Address,
      websiteBettingMode,
      shouldShowAuthModal,
      authModalDefaultTab,
      shouldCloseAnnouncementModal,
      userVipLavel,
      setUserData,
      setSystemSettings,
      clearSystemSettings,
      updateUserDataFromFind,
      clearUserData,
      updateGold,
      logout,
      triggerAuthModal,
      resetAuthModalTrigger,
      resetAnnouncementModalTrigger,
    }
  },
  {
    persist: {
      key: 'dc-user-store',
      storage: localStorage,
    },
  },
)
