<template>
  <Teleport to="body">
    <div
      v-if="isVisible"
      class="auth-modal fixed inset-0 bg-black/50 flex items-center justify-center z-[9999] p-4"
      style="z-index: 9999 !important"
    >
      <div
        class="modal-content relative max-w-md w-full max-h-[952vh] z-[10000] overflow-hidden"
        @click.stop
        style="z-index: 10000 !important"
      >
        <!-- Logo -->
        <div class="flex justify-center pt-6 pb-4">
          <img class="logo w-auto h-[50px]" src="@/assets/images/logo.png" alt="logo" />
        </div>

        <!-- 標籤頁 -->
        <div class="flex border-b px-2">
          <button
            @click="activeTab = 'login'"
            :class="[
              'flex-1 py-3 text-center font-medium transition-colors rounded-tl-2xl border-t-1 border-l-1 border-[#FCE6B8]',
              activeTab === 'login' ? 'bg-[#DCB476] text-white' : 'bg-transparent text-[#DBB375]',
            ]"
          >
            用戶登入
          </button>
          <button
            @click="activeTab = 'register'"
            :class="[
              'flex-1 py-3 text-center font-medium transition-colors rounded-tr-xl border-t-1 border-r-1 border-[#FCE6B8]',
              activeTab === 'register'
                ? 'bg-[#DCB476] text-white'
                : 'bg-transparent text-[#DBB375]',
            ]"
          >
            用戶註冊
          </button>
        </div>

        <div
          class="rounded-xl p-2 border-1 border-[#FCE6B8] flex flex-col max-h-[calc(90vh-120px)]"
        >
          <!-- 登入表單 -->
          <div
            v-if="activeTab === 'login'"
            class="p-6 bg-white rounded-xl flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
          >
            <form @submit.prevent="handleLogin">
              <div class="mb-4 flex flex-col sm:flex-row sm:items-center gap-2">
                <label
                  class="whitespace-nowrap block text-gray-700 text-sm font-medium w-full sm:w-[25%]"
                  >帳號:</label
                >
                <input
                  v-model="loginForm.username"
                  type="text"
                  class="w-full px-2 sm:px-3 py-2 border-2 border-[#FCE6B8] rounded-md focus:outline-none focus:border-[#DCB476] text-sm sm:text-base"
                  placeholder="請輸入帳號"
                />
              </div>

              <div class="mb-4 flex flex-col sm:flex-row sm:items-center gap-2">
                <label
                  class="whitespace-nowrap block text-gray-700 text-sm font-medium w-full sm:w-[25%]"
                  >密碼:</label
                >
                <input
                  v-model="loginForm.password"
                  type="password"
                  class="w-full px-2 sm:px-3 py-2 border-2 border-[#FCE6B8] rounded-md focus:outline-none focus:border-[#DCB476] text-sm sm:text-base"
                  placeholder="請輸入密碼"
                />
              </div>

              <div class="flex items-center justify-between mb-4">
                <label class="flex items-center ml-19">
                  <input v-model="loginForm.rememberMe" type="checkbox" class="mr-2" />
                  <span class="text-sm text-gray-600">記住密碼</span>
                </label>
                <a
                  href="#"
                  @click.prevent="handleForgotPassword"
                  class="text-sm !text-gray-600 !hover:text-gray-800"
                  >忘記密碼</a
                >
              </div>

              <!-- <div class="flex items-center mb-4">
            <input v-model="loginForm.isHuman" type="checkbox" class="mr-2" />
            <span class="text-sm text-gray-600">驗證您是真人</span>
            <div class="ml-auto">
              <img src="@/assets/images/captcha-icon.png" alt="驗證" class="w-8 h-8" />
            </div>
          </div> -->

              <div class="flex space-x-3">
                <button
                  type="submit"
                  :disabled="isLoading"
                  class="flex-1 bg-gradient-to-r from-[#DCB476] to-[#B78C49] text-white py-3 rounded-md font-medium hover:from-[#DCB476] hover:to-yellow-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {{ isLoading ? '登入中...' : '立即登入' }}
                </button>
                <button
                  type="button"
                  @click="closeModal"
                  class="flex-1 bg-gradient-to-r from-[#000] to-[#52514F] text-[#FFD084] py-3 rounded-md font-medium hover:bg-gray-600 transition-all"
                >
                  先去逛逛
                </button>
              </div>
            </form>
          </div>

          <!-- 註冊表單 -->
          <div
            v-if="activeTab === 'register'"
            class="p-6 bg-white rounded-xl flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
          >
            <form @submit.prevent="handleRegister">
              <div class="mb-4 flex flex-col sm:flex-row sm:items-center gap-2">
                <label
                  class="whitespace-nowrap block text-gray-700 text-sm font-medium w-full sm:w-[25%]"
                  >推薦碼:</label
                >
                <input
                  v-model="registerForm.referralCode"
                  type="text"
                  required
                  class="w-full px-2 sm:px-3 py-2 border-2 border-[#FCE6B8] rounded-md focus:outline-none focus:border-[#DCB476] text-sm sm:text-base"
                  placeholder="請輸入推薦碼"
                />
              </div>

              <div class="mb-4 flex flex-col sm:flex-row sm:items-center gap-2">
                <label
                  class="whitespace-nowrap block text-gray-700 text-sm font-medium w-full sm:w-[25%]"
                  >登入帳號:</label
                >
                <input
                  v-model="registerForm.username"
                  type="text"
                  class="w-full px-2 sm:px-3 py-2 border-2 border-[#FCE6B8] rounded-md focus:outline-none focus:border-[#DCB476] text-sm sm:text-base"
                  placeholder="請輸入登入帳號"
                />
              </div>

              <div class="mb-4 flex flex-col sm:flex-row sm:items-center gap-2">
                <label
                  class="whitespace-nowrap block text-gray-700 text-sm font-medium w-full sm:w-[25%]"
                  >登入密碼:</label
                >
                <input
                  v-model="registerForm.password"
                  type="password"
                  class="w-full px-2 sm:px-3 py-2 border-2 border-[#FCE6B8] rounded-md focus:outline-none focus:border-[#DCB476] text-sm sm:text-base"
                  placeholder="請輸入登入密碼"
                />
              </div>

              <div class="mb-4 flex flex-col sm:flex-row sm:items-center gap-2">
                <label
                  class="whitespace-nowrap block text-gray-700 text-sm font-medium w-full sm:w-[25%]"
                  >確認密碼:</label
                >
                <input
                  v-model="registerForm.confirmPassword"
                  type="password"
                  class="w-full px-2 sm:px-3 py-2 border-2 border-[#FCE6B8] rounded-md focus:outline-none focus:border-[#DCB476] text-sm sm:text-base"
                  placeholder="請再次輸入登入密碼"
                />
              </div>

              <div class="mb-4 flex flex-col sm:flex-row sm:items-center gap-2">
                <label
                  class="whitespace-nowrap block text-gray-700 text-sm font-medium w-full sm:w-[25%]"
                  >Line ID:</label
                >
                <input
                  v-model="registerForm.lineId"
                  type="text"
                  class="w-full px-2 sm:px-3 py-2 border-2 border-[#FCE6B8] rounded-md focus:outline-none focus:border-[#DCB476] text-sm sm:text-base"
                  placeholder="請輸入您的Line ID"
                />
              </div>

              <div class="mb-4 flex flex-col sm:flex-row sm:items-center gap-2">
                <label
                  class="whitespace-nowrap block text-gray-700 text-sm font-medium w-full sm:w-[20%]"
                  >手機號碼:</label
                >
                <div class="flex w-full sm:w-[75%]">
                  <select
                    v-model="registerForm.countryCode"
                    class="px-2 sm:px-3 py-2 border-2 border-[#FCE6B8] rounded-l-md focus:outline-none focus:border-[#DCB476] text-sm sm:text-base min-w-0 flex-shrink-0"
                  >
                    <option value="+886">台灣(886)</option>
                    <!-- <option value="+86">中國(86)</option>
                  <option value="+852">香港(852)</option> -->
                  </select>
                  <input
                    v-model="registerForm.phoneNumber"
                    type="tel"
                    class="flex-1 px-2 sm:px-3 py-2 border-2 border-l-0 border-[#FCE6B8] rounded-r-md focus:outline-none focus:border-[#DCB476] text-sm sm:text-base min-w-0"
                    placeholder="請輸入手機號碼"
                  />
                </div>
              </div>

              <div class="mb-4 flex flex-col sm:flex-row sm:items-center gap-2">
                <label
                  class="whitespace-nowrap block text-gray-700 text-sm font-medium w-full sm:w-[20%]"
                  >驗證碼:</label
                >
                <div class="flex w-full sm:w-[75%]">
                  <input
                    v-model="registerForm.verificationCode"
                    type="text"
                    class="flex-1 px-2 sm:px-3 py-2 border-2 border-[#FCE6B8] rounded-l-md focus:outline-none focus:border-[#DCB476] text-sm sm:text-base min-w-0"
                    placeholder="輸入手機驗證碼"
                  />
                  <button
                    type="button"
                    @click="sendVerificationCode"
                    :disabled="isLoading || countdown > 0"
                    class="px-2 sm:px-4 py-2 bg-gradient-to-r from-[#DCB476] to-[#B78C49] text-white rounded-r-md hover:from-[#DCB476] hover:to-yellow-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap text-xs sm:text-sm flex-shrink-0"
                  >
                    {{
                      isLoading
                        ? '發送中...'
                        : countdown > 0
                          ? `重新發送(${countdown}s)`
                          : '獲取驗證碼'
                    }}
                  </button>
                </div>
              </div>

              <div class="flex items-center mb-4">
                <input v-model="registerForm.agreeTerms" type="checkbox" class="mr-2" />
                <span class="text-sm text-gray-600">
                  我已滿18歲並同意相關規範及
                  <a href="#" class="text-blue-600 underline">開戶協議</a>
                </span>
              </div>

              <div class="flex space-x-3">
                <button
                  type="submit"
                  :disabled="isLoading"
                  class="flex-1 bg-gradient-to-r from-[#DCB476] to-[#B78C49] text-white py-3 rounded-md font-medium hover:from-[#DCB476] hover:to-yellow-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {{ isLoading ? '註冊中...' : '立即註冊' }}
                </button>
                <button
                  type="button"
                  @click="closeModal"
                  class="flex-1 bg-gradient-to-r from-[#000] to-[#52514F] text-[#FFD084] py-3 rounded-md font-medium hover:bg-gray-600 transition-all"
                >
                  先去逛逛
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted, watch } from 'vue'
import { userLogin, sendVerifyCode, userRegister, getSystemSetting } from '@/lib/frontend_api'
import { useUserStore } from '@/stores/user'
import { push } from 'notivue'

interface Props {
  isVisible: boolean
  defaultTab?: 'login' | 'register'
}

interface LoginData {
  username: string
  password: string
  rememberMe: boolean
  isHuman: boolean
}

interface RegisterData {
  referralCode: string
  username: string
  password: string
  confirmPassword: string
  lineId: string
  countryCode: string
  phoneNumber: string
  verificationCode: string
  agreeTerms: boolean
}

interface Emits {
  (e: 'close'): void
  (e: 'login', data: LoginData): void
  (e: 'register', data: RegisterData): void
}

const props = withDefaults(defineProps<Props>(), {
  defaultTab: 'login',
})

const emit = defineEmits<Emits>()
const userStore = useUserStore()

const activeTab = ref<'login' | 'register'>(props.defaultTab)
const isLoading = ref(false)

// 新增倒數相關狀態
const countdown = ref(0)
const countdownInterval = ref<number | null>(null)

const loginForm = reactive({
  username: '',
  password: '',
  rememberMe: false,
  isHuman: false,
})

const registerForm = reactive({
  referralCode: '',
  username: '',
  password: '',
  confirmPassword: '',
  lineId: '',
  countryCode: '+886',
  phoneNumber: '',
  verificationCode: '',
  agreeTerms: false,
})

const defaultShareCode = ref('')

const getShareCodeFromSettings = () => {
  const setting = userStore.systemSettings.find((item) => item.key_name === 'DEFAULT_SHARE_CODE')
  return setting?.key_value || ''
}

const fetchDefaultShareCode = async () => {
  if (defaultShareCode.value) {
    return defaultShareCode.value
  }

  const fromStore = getShareCodeFromSettings()
  if (fromStore) {
    defaultShareCode.value = fromStore
    return fromStore
  }

  try {
    const response = await getSystemSetting()
    if (response.status === 0) {
      userStore.setSystemSettings(response.data)
      const fromSettings = getShareCodeFromSettings()
      if (fromSettings) {
        defaultShareCode.value = fromSettings
        return fromSettings
      }
    } else {
      console.error('獲取系統設定失敗:', response.desc)
    }
  } catch (error) {
    console.error('獲取系統設定錯誤:', error)
  }

  return ''
}

const closeModal = () => {
  emit('close')
}

const handleForgotPassword = () => {
  push.info('請聯絡客服協助重設密碼')
}

const handleLogin = async () => {
  if (!loginForm.username || !loginForm.password) {
    push.warning('請填寫完整資料')
    return
  }

  isLoading.value = true

  try {
    const response = await userLogin({
      account_name: loginForm.username,
      password: loginForm.password,
    })

    if (response.status === 0) {
      // 登入成功，存儲用戶資料到全局狀態
      userStore.setUserData(response.data)
      emit('login', { ...loginForm })
      closeModal()
      push.success('登入成功！')
    } else {
      push.error(response.desc || '登入失敗')
    }
  } catch (error) {
    console.error('登入錯誤:', error)
    push.error('登入失敗，請檢查網路連線')
  } finally {
    isLoading.value = false
  }
}

const handleRegister = async () => {
  if (
    !registerForm.referralCode ||
    !registerForm.username ||
    !registerForm.password ||
    !registerForm.confirmPassword
  ) {
    push.warning('請填寫完整必填資料')
    return
  }
  if (registerForm.password !== registerForm.confirmPassword) {
    push.warning('密碼確認不一致')
    return
  }
  if (!registerForm.phoneNumber || !registerForm.verificationCode) {
    push.warning('請填寫手機號碼和驗證碼')
    return
  }
  if (!registerForm.agreeTerms) {
    push.warning('請同意相關規範及開戶協議')
    return
  }

  isLoading.value = true

  try {
    const response = await userRegister({
      account_name: registerForm.username,
      password: registerForm.password,
      confirm_password: registerForm.confirmPassword,
      phone_num: registerForm.phoneNumber,
      verify_code: registerForm.verificationCode,
      share_code: registerForm.referralCode,
    })

    if (response.status === 0) {
      emit('register', { ...registerForm })
      closeModal()
      push.success('註冊成功！請重新登入')
      localStorage.removeItem('share_code')
      // 切換到登入標籤頁
      activeTab.value = 'login'
    } else {
      push.error(response.desc || '註冊失敗')
    }
  } catch (error) {
    console.error('註冊錯誤:', error)
    push.error('註冊失敗，請檢查網路連線')
  } finally {
    isLoading.value = false
  }
}

// 儲存倒數到 localStorage
const saveCountdownToStorage = (endTime: number) => {
  localStorage.setItem('sms_countdown_end_time', endTime.toString())
}

// 從 localStorage 讀取倒數
const loadCountdownFromStorage = () => {
  const endTime = localStorage.getItem('sms_countdown_end_time')
  if (endTime) {
    const remaining = Math.max(0, Math.floor((Number(endTime) - Date.now()) / 1000))
    if (remaining > 0) {
      startCountdown(remaining)
    }
  }
}

// 開始倒數
const startCountdown = (seconds: number) => {
  countdown.value = seconds

  if (countdownInterval.value) {
    clearInterval(countdownInterval.value)
  }

  countdownInterval.value = window.setInterval(() => {
    countdown.value--

    if (countdown.value <= 0) {
      if (countdownInterval.value) {
        clearInterval(countdownInterval.value)
      }
      countdownInterval.value = null
      localStorage.removeItem('sms_countdown_end_time')
    }
  }, 1000)
}

// 清理倒數
const clearCountdown = () => {
  if (countdownInterval.value) {
    clearInterval(countdownInterval.value)
    countdownInterval.value = null
  }
  countdown.value = 0
  localStorage.removeItem('sms_countdown_end_time')
}

const sendVerificationCode = async () => {
  if (!registerForm.phoneNumber) {
    push.warning('請先輸入手機號碼')
    return
  }

  if (countdown.value > 0) {
    return
  }

  isLoading.value = true

  try {
    const fullPhoneNumber = registerForm.phoneNumber
    const response = await sendVerifyCode(fullPhoneNumber, 'register')

    if (response.status === 0) {
      push.success('驗證碼已發送到您的手機')

      // 開始 60 秒倒數
      const endTime = Date.now() + 60 * 1000
      saveCountdownToStorage(endTime)
      startCountdown(60)
    } else {
      push.error(response.desc || '發送驗證碼失敗')
    }
  } catch (error) {
    console.error('發送驗證碼錯誤:', error)
    push.error('發送驗證碼失敗，請檢查網路連線')
  } finally {
    isLoading.value = false
  }
}

// 從 localStorage 載入分享碼到註冊表單
const loadShareCodeToForm = async () => {
  if (registerForm.referralCode) {
    return
  }

  const storedShareCode = localStorage.getItem('share_code')
  if (storedShareCode) {
    registerForm.referralCode = storedShareCode
    console.log('已自動填入推薦碼:', storedShareCode)
    return
  }

  const fallbackShareCode = await fetchDefaultShareCode()
  if (fallbackShareCode) {
    registerForm.referralCode = fallbackShareCode
    console.log('使用預設推薦碼:', fallbackShareCode)
  }
}

// 組件掛載時檢查倒數狀態
onMounted(() => {
  loadCountdownFromStorage()
})

// 組件銷毀時清理計時器
onUnmounted(() => {
  clearCountdown()
})

// 監聽 props 變化來更新 activeTab
watch(
  () => props.defaultTab,
  (newTab) => {
    activeTab.value = newTab
  },
)

// 監聽 activeTab 變化，當切換到註冊頁面時自動載入分享碼
watch(
  activeTab,
  (newTab) => {
    if (newTab === 'register') {
      void loadShareCodeToForm()
    }
  },
  { immediate: true },
)

// 監聽彈窗顯示狀態，當彈窗打開且為註冊頁面時載入分享碼
watch(
  () => props.isVisible,
  (isVisible) => {
    if (isVisible && activeTab.value === 'register') {
      void loadShareCodeToForm()
    }
  },
)
</script>

<style scoped>
.auth-modal {
  animation: fadeIn 0.3s ease-out;
}

.modal-content {
  animation: slideUp 0.3s ease-out;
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
    transform: translateY(50px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

/* 自定義滾動條樣式 */
.scrollbar-thin {
  scrollbar-width: thin;
}

.scrollbar-thin::-webkit-scrollbar {
  width: 6px;
}

.scrollbar-thin::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 3px;
}

.scrollbar-thin::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 3px;
}

.scrollbar-thin::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>
