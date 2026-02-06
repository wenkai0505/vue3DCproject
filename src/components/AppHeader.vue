<template>
  <div
    class="header bg-white md:bg-[rgba(9,22,41,0.7)] w-full md:h-[60px] h-[50px] md:absolute relative top-0 left-0 z-20 flex items-center justify-between md:px-[90px] px-4">
    <a href="/" class="cursor-pointer">
      <img class="logo w-auto md:h-[50px] h-[35px]" src="@/assets/images/logo.png" alt="logo" />
    </a>

    <div class="flex items-center md:gap-6 gap-1">
      <!-- 未登入狀態：顯示登入註冊按鈕 -->
      <div v-if="!userStore.isLoggedIn" class="flex items-center md:gap-2 gap-1">
        <div @click="showAuthModal('register')"
          class="register-btn relative md:w-[115px] w-[80px] md:h-[40px] h-[32px] bg-transparent flex items-center justify-center cursor-pointer transition-all duration-300 hover:bg-black group"
          style="
            transform: skewX(-25deg);
            border: 2px solid;
            border-image: linear-gradient(0deg, #d7a457, #b78c49) 2;
          ">
          <span class="text-[#D3CDA8] md:text-[16px] text-[14px] transition-colors duration-300"
            style="transform: skewX(25deg)">
            註冊
          </span>
        </div>
        <div @click="showAuthModal('login')"
          class="login-btn relative md:w-[115px] w-[80px] md:h-[40px] h-[32px] bg-transparent flex items-center justify-center cursor-pointer transition-all duration-300 hover:bg-black group"
          style="
            transform: skewX(-25deg);
            border: 2px solid;
            border-image: linear-gradient(0deg, #d7a457, #b78c49) 2;
          ">
          <span class="text-[#FFA200] md:text-[16px] text-[14px] transition-colors duration-300"
            style="transform: skewX(25deg)">
            登入
          </span>
        </div>
      </div>

      <!-- 已登入狀態：顯示用戶資訊和功能按鈕 -->
      <div v-else class="flex items-center md:gap-6 gap-1">
        <!-- 用戶資訊區域 -->
        <div class="flex items-center md:gap-4 gap-2 userInfo">
          <!-- 大頭貼 -->
          <div @click="goToUserCenter"
            class="md:w-[40px] w-[32px] md:h-[40px] h-[32px] rounded-full overflow-hidden border-2 border-[#D3CDA8] cursor-pointer hover:border-[#FFA200] transition-colors duration-300">
            <img :src="userStore.userAvatar" :alt="userStore.userName" class="w-full h-full object-cover"
              @error="handleAvatarError" />
          </div>

          <!-- 用戶名稱和餘額 -->
          <div class="flex flex-col">
            <div class="text-[#DBB375] md:text-[16px] text-[14px] font-medium flex items-center ">
              {{ userStore.userName }}
              <!-- vip等級 -->
              <div class="vip-level">
                <img :src="vipLevelImages[7]" />
              </div>
            </div>
            <div @click="refreshUserData"
              class="flex items-center gap-1 md:text-white text-[black] md:text-[14px] text-[12px] cursor-pointer hover:text-[#FFA200] transition-colors duration-300"
              :class="{ 'pointer-events-none opacity-50': isRefreshing }" title="點擊刷新餘額">
              <img src="@/assets/images/header_coin.png" alt="餘額" class="md:w-[14px] md:h-[14px] w-[12px] h-[12px]"
                :class="{ 'animate-spin': isRefreshing }" />
              {{ isRefreshing ? '更新中...' : userStore.userBalance }}
            </div>
          </div>

          <div class="dropDownMenu">
            <ul class="dropDownMenuList">
              <li class="listItem" v-for="(item, index) in dropDownMenuList" :key="index"
                @click="handleNavClick(item.path)">
                <div class="icon" :style="{
                  '--icon-default': `url(${item.icon})`,
                  '--icon-hover': `url(${item.icon2})`
                }"></div>
                <div class="text">{{ item.text }}</div>
                <div class="icon2" :style="{
                  '--icon-default': `url(${item.icon2})`,
                  '--icon-hover': `url(${item.icon})`
                }"></div>
              </li>
            </ul>
            <div class="button" @click="handleLogout">登出</div>
          </div>
        </div>

        <!-- 功能按鈕區域 -->
        <div class="md:flex hidden items-center">
          <!-- 存款按鈕 -->
          <button @click="handleDeposit"
            class="action-btn flex flex-col items-center justify-center w-[60px] h-[60px] bg-opacity-50 border-l border-r border-[#BBBBBB] hover:text-[#FFD084] transition-all duration-300 group">
            <div class="w-[30px] h-[30px] mb-1">
              <img src="@/assets/images/header_deposit.png" alt="存款" class="w-full h-full object-contain" />
            </div>
            <span class="text-[#fff] text-[12px] group-hover:text-[#FFD084] transition-colors duration-300">存款
            </span>
          </button>

          <!-- 轉點按鈕 -->
          <button @click="handleTransfer"
            class="action-btn flex flex-col items-center justify-center w-[60px] h-[60px] bg-opacity-50 border-r border-[#BBBBBB] hover:text-[#FFD084] transition-all duration-300 group">
            <div class="w-[30px] h-[30px] mb-1">
              <img src="@/assets/images/header_transfer.png" alt="轉點" class="w-full h-full object-contain" />
            </div>
            <span class="text-[#fff] text-[12px] group-hover:text-[#FFD084] transition-colors duration-300">轉點</span>
          </button>

          <!-- 提領按鈕 -->
          <button @click="handleWithdraw"
            class="action-btn flex flex-col items-center justify-center w-[60px] h-[60px] bg-opacity-50 border-r border-[#BBBBBB] hover:text-[#FFD084] transition-all duration-300 group">
            <div class="w-[30px] h-[30px] mb-1">
              <img src="@/assets/images/header_withdraw.png" alt="提領" class="w-full h-full object-contain" />
            </div>
            <span class="text-[#fff] text-[12px] group-hover:text-[#FFD084] transition-colors duration-300">提領</span>
          </button>

          <!-- 登出按鈕 -->
          <!-- <button
            @click="handleLogout"
            class="ml-4 px-4 py-2 bg-transparent border border-[#FFA200] text-[#FFA200] rounded hover:bg-[#FFA200] hover:text-black transition-all duration-300"
          >
            登出
          </button> -->
        </div>
      </div>

      <!-- 音效按鈕和登出按鈕 (始終顯示在最右邊) -->
      <div class="flex items-center gap-2">
        <!-- 音效按鈕 -->
        <button @click="toggleSound"
          class="sound-btn flex-col items-center justify-center md:w-[36px] w-[28px] md:h-[36px] h-[28px] md:flex hidden"
          :class="{ 'bg-opacity-80': isSoundEnabled }">
          <!-- 音效開啟圖標 -->
          <img v-if="isSoundEnabled" src="@/assets/images/play-audio-active.png" alt="音效開啟"
            class="w-full h-full object-contain" />
          <!-- 音效關閉圖標 -->
          <img v-else src="@/assets/images/play-audio.png" alt="音效關閉" class="w-full h-full object-contain" />
        </button>

        <!-- 登出按鈕 (僅在已登入時顯示) -->
        <button v-if="userStore.isLoggedIn" @click="handleLogout"
          class="logout-btn flex items-center justify-center md:w-[36px] w-[28px] md:h-[36px] h-[28px] bg-transparent border border-[#BBBBBB] text-[#BBBBBB] rounded hover:bg-[#BBBBBB] hover:text-black transition-all duration-300"
          title="登出">
          <svg class="md:w-[20px] md:h-[20px] w-[16px] h-[16px]" fill="none" stroke="currentColor" viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </div>
    </div>

    <!-- 登入/註冊彈窗 -->
    <AuthModal :is-visible="isAuthModalVisible" :default-tab="authModalTab" @close="hideAuthModal" @login="handleLogin"
      @register="handleRegister" />

    <!-- 隱藏的音頻元素 -->
    <audio ref="backgroundAudio" loop preload="auto" @loadeddata="onAudioLoaded" @error="onAudioError">
      <source src="@/assets/music/song1.mp3" type="audio/mpeg" />
      您的瀏覽器不支援音頻播放。
    </audio>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import AuthModal from './AuthModal.vue'
import { useUserStore } from '@/stores/user'
import { getUserFind } from '@/lib/frontend_api'
import { push } from 'notivue'
import vipl1 from '@/assets/images/level1.png'
import vipl2 from '@/assets/images/level2.png'
import vipl3 from '@/assets/images/level3.png'
import vipl4 from '@/assets/images/level4.png'
import vipl5 from '@/assets/images/level5.png'
import vipl6 from '@/assets/images/level6.png'
import vipl7 from '@/assets/images/level7.png'


const vipLevelImages = {
  1: vipl1, 2: vipl2, 3: vipl3, 4: vipl4, 5: vipl5, 6: vipl6, 7: vipl7
}


const router = useRouter()
const userStore = useUserStore()

const isAuthModalVisible = ref(false)
const authModalTab = ref<'login' | 'register'>('login')

// 音效相關
const isSoundEnabled = ref(false)
const backgroundAudio = ref<HTMLAudioElement | null>(null)
const isAudioLoaded = ref(false)

// 刷新資料相關
const isRefreshing = ref(false)
let refreshTimeout: number | null = null

const showAuthModal = (tab: 'login' | 'register') => {
  authModalTab.value = tab
  isAuthModalVisible.value = true
}

const hideAuthModal = () => {
  isAuthModalVisible.value = false
}

const dropDownMenuList = [
  {
    icon: new URL('@/assets/images/dropitem/dropItem1.png', import.meta.url).href,
    text: '賬戶管理',
    path: '/user-center/account',
    icon2: new URL('@/assets/images/dropitem/dropItem1-1.png', import.meta.url).href,
  },
  {
    icon: new URL('@/assets/images/dropitem/dropItem2.png', import.meta.url).href,
    text: '消息通知',
    path: '/user-center/notifications',
    icon2: new URL('@/assets/images/dropitem/dropItem2-1.png', import.meta.url).href,
  },
  {
    icon: new URL('@/assets/images/dropitem/dropItem3.png', import.meta.url).href,
    text: '交易紀錄',
    path: '/user-center/transactions',
    icon2: new URL('@/assets/images/dropitem/dropItem3-1.png', import.meta.url).href,
  },
  {
    icon: new URL('@/assets/images/dropitem/dropItem4.png', import.meta.url).href,
    text: '錢包中心',
    path: '/user-center/wallet',
    icon2: new URL('@/assets/images/dropitem/dropItem4-1.png', import.meta.url).href,
  },
  {
    icon: new URL('@/assets/images/dropitem/dropItem5.png', import.meta.url).href,
    text: '遊戲紀錄',
    path: '/user-center/game-records',
    icon2: new URL('@/assets/images/dropitem/dropItem5-1.png', import.meta.url).href,
  },
  {
    icon: new URL('@/assets/images/dropitem/dropItem6.png', import.meta.url).href,
    text: '任務中心',
    path: '/user-center/tasks',
    icon2: new URL('@/assets/images/dropitem/dropItem6-1.png', import.meta.url).href,
  },
  {
    icon: new URL('@/assets/images/dropitem/dropItem7.png', import.meta.url).href,
    text: '超級商城',
    path: '',
    icon2: new URL('@/assets/images/dropitem/dropItem7-1.png', import.meta.url).href,
  },
  {
    icon: new URL('@/assets/images/dropitem/dropItem8.png', import.meta.url).href,
    text: 'VIP特權',
    path: '/user-center/vip-privileges',
    icon2: new URL('@/assets/images/dropitem/dropItem8-1.png', import.meta.url).href,
  }
]

// 處理頭像加載錯誤
const handleAvatarError = (event: Event) => {
  const target = event.target as HTMLImageElement
  target.src =
    'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPGRlZnM+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImJnR3JhZGllbnQiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojRDNDREE4O3N0b3Atb3BhY2l0eToxIiAvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNCNzhDNDk7c3RvcC1vcGFjaXR5OjEiIC8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogIDwvZGVmcz4KICA8Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI1MCIgZmlsbD0idXJsKCNiZ0dyYWRpZW50KSIvPgogIDxnIGZpbGw9IiNGRkZGRkYiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDUwLDUwKSI+CiAgICA8Y2lyY2xlIGN4PSIwIiBjeT0iLTEwIiByPSIxMiIvPgogICAgPHBhdGggZD0iTSAtMjAsMjAgUSAtMjAsMTAgLTE1LDUgUSAtMTAsMCAwLDAgUSAxMCwwIDE1LDUgUSAyMCwxMCAyMCwyMCBMIDIwLDI1IEwgLTIwLDI1IFoiLz4KICA8L2c+Cjwvc3ZnPg=='
}

const navigateTo = (routePath: string) => {
  router.push(routePath)
}

// 跳轉到用戶中心 - 根據螢幕尺寸決定使用電腦版或手機版
const goToUserCenter = () => {
  // 檢測螢幕寬度，如果小於 768px 則導航到手機版
  if (window.innerWidth < 768) {
    router.push({ name: 'mobile-user-center' })
  } else {
    router.push({ name: 'user-center' })
  }
}

// 功能按鈕處理函數
const handleDeposit = () => {
  navigateTo('/user-center/deposit')
  // TODO: 實現存款
}

const handleTransfer = () => {
  console.log('轉點功能')
  navigateTo('/user-center/wallet')
  // TODO: 實現轉點功能
}

const handleWithdraw = () => {
  navigateTo('/user-center/withdraw')
  // TODO: 實現提領功能
}

const handleLogout = () => {
  userStore.logout()
  router.push({ name: 'home' })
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

const handleLogin = (loginData: LoginData) => {
  console.log('登入資料:', loginData)
  // 登入處理已在 AuthModal 中完成
}

const handleRegister = (registerData: RegisterData) => {
  console.log('註冊資料:', registerData)
  // 註冊處理已在 AuthModal 中完成
}

// 音效相關函數
const toggleSound = async () => {
  isSoundEnabled.value = !isSoundEnabled.value

  if (backgroundAudio.value) {
    if (isSoundEnabled.value) {
      try {
        await backgroundAudio.value.play()
        console.log('背景音樂已開始播放')
      } catch (error) {
        console.warn('無法播放背景音樂:', error)
        isSoundEnabled.value = false
      }
    } else {
      backgroundAudio.value.pause()
      console.log('背景音樂已暫停')
    }
  }
}

const onAudioLoaded = () => {
  isAudioLoaded.value = true
  console.log('音頻檔案載入完成')
}

const onAudioError = (error: Event) => {
  console.warn('音頻載入失敗:', error)
  isAudioLoaded.value = false
}

// 刷新用戶資料
const refreshUserData = async () => {
  if (!userStore.isLoggedIn || isRefreshing.value) return

  // 防抖機制：如果在500ms內重複點擊，取消前一次請求
  if (refreshTimeout) {
    clearTimeout(refreshTimeout)
  }

  refreshTimeout = window.setTimeout(async () => {
    isRefreshing.value = true

    try {
      const response = await getUserFind()
      if (response.status === 0) {
        userStore.updateUserDataFromFind(response.data)
        console.log('用戶資料已更新')
      }
    } catch (error) {
      console.warn('刷新用戶資料失敗:', error)
    } finally {
      isRefreshing.value = false
    }
  }, 500)
}

// 監聯登入狀態變化
watch(
  () => userStore.isLoggedIn,
  (isLoggedIn) => {
    if (isLoggedIn) {
      // 用戶登入時刷新資料
      refreshUserData()
    }
  },
  { immediate: true },
)

// 監聽 token 過期等情況觸發的登入彈窗
watch(
  () => userStore.shouldShowAuthModal,
  (shouldShow) => {
    if (shouldShow) {
      authModalTab.value = userStore.authModalDefaultTab
      isAuthModalVisible.value = true
      // 重置觸發狀態
      userStore.resetAuthModalTrigger()
    }
  },
)


// 處理來自 MobileMember 的事件
const handleAuthModalEvent = (event: CustomEvent) => {
  const { type } = event.detail
  showAuthModal(type)
}

// 組件生命週期
onMounted(() => {
  // 設置音量
  if (backgroundAudio.value) {
    backgroundAudio.value.volume = 0.3 // 設置較低的音量
  }

  // 監聽來自 MobileMember 的認證模態框事件
  window.addEventListener('open-auth-modal', handleAuthModalEvent as EventListener)
})

onUnmounted(() => {
  // 清理音頻資源
  if (backgroundAudio.value) {
    backgroundAudio.value.pause()
    backgroundAudio.value.currentTime = 0
  }

  // 清理刷新定時器
  if (refreshTimeout) {
    clearTimeout(refreshTimeout)
  }

  // 移除事件監聽器
  window.removeEventListener('open-auth-modal', handleAuthModalEvent as EventListener)
})

const handleNavClick = (path: string) => {
  if (!path) {
    push.warning({
      message: '超級商城功能開發中，敬請期待！',
      duration: 3000,  // 3秒后消失
    })
    return
  }

  navigateTo(path)
}


</script>

<style scoped lang="scss">
.vip-level {
  width: 20px;
  height: 20px;
  margin-left: .5rem;
}

.userInfo {
  position: relative;

  &:hover {
    .dropDownMenu {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
    }
  }


  .dropDownMenu {
    position: absolute;
    top: 120%;
    left: 0;
    background: rgba(9, 22, 41, .8);
    width: 200px;
    border-radius: 5px;
    visibility: hidden;
    pointer-events: none;
    transition: all .3s ease;


    &::before {
      content: '';
      position: absolute;
      top: -10px;
      /* 填补间隙 */
      left: 0;
      right: 0;
      height: 10px;
    }

    .dropDownMenuList {
      .listItem {
        display: flex;
        height: 50px;
        flex: 1;
        align-items: center;
        padding: 0 1rem;

        .icon {
          width: 25px;
          height: 25px;
          margin-right: 1rem;
          flex-shrink: 0;
          background-image: var(--icon-default);
        }

        .text {
          color: #CCCCCC;
          flex: 1;
        }

        .icon2 {
          width: 25px;
          height: 25px;
          flex-shrink: 0;
          background-image: var(--icon-default);
        }

        &:hover {
          background: rgba(255, 255, 255, .2);

          .icon {
            background-image: var(--icon-hover);
          }

          .text {
            color: white;
          }

          .icon2 {
            background-image: var(--icon-hover);
          }
        }
      }

    }

    .button {
      width: 80%;
      height: 40px;
      background: rgba(9, 22, 41, 1);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      color: #ccc;
      cursor: pointer;
      transition: all 0.3s ease;
      border-radius: 5px;

      margin: .5rem auto;

      &:hover {
        color: white;
      }

    }
  }
}
</style>
