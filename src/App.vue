<script setup lang="ts">
import { RouterView } from 'vue-router'
// import { useRouter } from 'vue-router'
import { NMessageProvider, NDialogProvider, NConfigProvider, NLoadingBarProvider } from 'naive-ui'
import AppHeader from './components/AppHeader.vue'
import QuickEntry from './components/QuickEntry.vue'
// import SideMenu from './components/SideMenu.vue'
import { onMounted, nextTick, watch, ref, computed } from 'vue'
import { Notivue, Notification } from 'notivue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { push } from 'notivue'

// import { isLoggedIn } from './lib/api'

const route = useRoute()
const router = useRouter()

// 立即從 URL 處理分享碼（在組件創建時就執行）
const immediateHandleShareCode = () => {
  const urlParams = new URLSearchParams(window.location.search)
  const shareCode = urlParams.get('share_code')

  console.log('Immediate check - window.location.search:', window.location.search)
  console.log('Immediate check - shareCode:', shareCode)

  if (shareCode) {
    localStorage.setItem('share_code', shareCode)
    console.log('分享碼已立即存儲到 localStorage:', shareCode)

    // 清除 URL 中的參數
    urlParams.delete('share_code')
    const newUrl =
      window.location.pathname + (urlParams.toString() ? '?' + urlParams.toString() : '')
    window.history.replaceState({}, '', newUrl)
    console.log('URL 已清除分享碼參數')
  }
}

// 立即執行
immediateHandleShareCode()

// 處理分享碼邏輯 - 在應用程式啟動時立即執行
const handleShareCode = () => {
  // 方法1: 從 Vue Router 獲取
  const shareCodeFromRoute = route.query.share_code as string

  // 方法2: 直接從 URL 獲取（備用方法）
  const urlParams = new URLSearchParams(window.location.search)
  const shareCodeFromURL = urlParams.get('share_code')

  // 使用任一方法獲取到的分享碼
  const shareCode = shareCodeFromRoute || shareCodeFromURL

  console.log('route.query:', route.query)
  console.log('window.location.search:', window.location.search)
  console.log('shareCodeFromRoute:', shareCodeFromRoute)
  console.log('shareCodeFromURL:', shareCodeFromURL)
  console.log('final shareCode:', shareCode)

  if (shareCode) {
    // 將 share_code 存儲到 localStorage
    localStorage.setItem('share_code', shareCode)
    console.log('分享碼已存儲到 localStorage:', shareCode)

    // 清除 URL 中的 query string
    const newQuery = { ...route.query }
    delete newQuery.share_code

    // 也從 URL 中清除
    const newUrl = new URL(window.location.href)
    newUrl.searchParams.delete('share_code')

    // 使用 router.replace 來更新 URL，不會在瀏覽器歷史記錄中留下痕跡
    router.replace({
      path: route.path,
      query: Object.keys(newQuery).length > 0 ? newQuery : undefined,
    })
  }
}

//首頁最新遊戲推推廣
const showNewGameOverlay = ref(false)
const newGameOverlayContent = ref({
  title: '',
  description: '',
  image: '',
  link: '',
})

const fetchNewGamePromotion = async () => {
  try {
    const mockApiData = {
      title: '最新遊戲上線',
      description: '精彩刺激，立即體驗！',
      image: new URL('@/assets/images/new-img2.png', import.meta.url).href,
      link: '',
    }
    newGameOverlayContent.value = {
      title: mockApiData.title || '',
      description: mockApiData.description || '',
      image: mockApiData.image || '',
      link: mockApiData.link || '',
    }
    if (newGameOverlayContent.value.image) {
      showNewGameOverlay.value = true
    }
  }
  catch (error) {
    console.error('获取推广数据失败:', error)
    showNewGameOverlay.value = false
  }
}

const handleCloseNewGameOverlay = () => {
  showNewGameOverlay.value = false
}

// 監聽路由變化，確保能捕獲到 query 參數
watch(
  () => route.query,
  () => {
    console.log('Route query changed:', route.query)
    handleShareCode()
  },
  { immediate: true }, // 立即執行一次
)

// 全局檢查用戶是否已登入
onMounted(async () => {
  // 等待 Vue Router 完全初始化
  await nextTick()

  //獲取新遊戲推廣
  await fetchNewGamePromotion()

  // 優先處理分享碼，確保在任何重定向之前執行
  handleShareCode()

  // 如果 route.query 還是空的，再等一下再試
  setTimeout(() => {
    if (!localStorage.getItem('share_code')) {
      console.log('Retry handleShareCode after timeout')
      handleShareCode()
    }
  }, 100)

  // 檢查用戶是否已登入
  // if (!isLoggedIn() && window.location.pathname !== '/login') {
  //   router.push('/login')
  // }
})

const userStore = useUserStore()

// 導航項目配置
const navItems = [
  {
    name: '優惠',
    icon: new URL('@/assets/images/nav_icon_coupon.png', import.meta.url).href,
    path: '/user-center/coupons',
    requiresAuth: true,
  },
  {
    name: '轉點',
    icon: new URL('@/assets/images/nav_icon_transfer.png', import.meta.url).href,
    path: '/user-center/wallet',
    requiresAuth: true,
  },
  {
    name: '首頁',
    icon: new URL('@/assets/images/nav_icon_logo.png', import.meta.url).href,
    path: '/',
    requiresAuth: false,
    class: 'home-btn',
  },
  {
    name: '存取款',
    icon: new URL('@/assets/images/nav_icon_withdraw.png', import.meta.url).href,
    path: null,
    requiresAuth: true,
    action: 'showDepositWithdrawSelect'
  },
  {
    name: '我的',
    icon: new URL('@/assets/images/nav_icon_profile.png', import.meta.url).href,
    path: '/user-center/account',
    requiresAuth: true,
  },
]

// 檢查當前路徑是否活躍
const isActive = (path: string | null) => {
  if (!path) return false
  if (path === '/') {
    return route.path === '/'
  }
  return route.path.startsWith(path)
}

// 處理導航點擊
const handleNavClick = (item: (typeof navItems)[0]) => {
  // 如果需要登入但用戶未登入
  if (item.requiresAuth && !userStore.isLoggedIn) {
    push.warning('請先登入')
    return
  }

  // 如果是存取款按钮，显示选择框
  if (item.action === 'showDepositWithdrawSelect') {
    showSelectBox.value = !showSelectBox.value
    return
  }

  // 如果沒有路徑（如優惠），顯示提示
  if (!item.path) {
    push.info('功能開發中')
    return
  }

  // 導航到指定路徑
  router.push(item.path)
  showSelectBox.value = false
}

const showSelectBox = ref(false)
const selectBoxItems = [
  {
    text: '存款',
    icon: new URL('./assets/images/sleicon11.png', import.meta.url).href,
    path: '/user-center/deposit',
  },
  {
    text: '取款',
    icon: new URL('./assets/images/sleicon2.png', import.meta.url).href,
    path: '/user-center/withdraw',
  }
]
const selectDepositWithdraw = (path: string) => {
  router.push(path)
  showSelectBox.value = false
}




onMounted(() => {
  console.log('HomeView')
})
</script>

<template>
  <Notivue v-slot="item">
    <Notification :item="item" />
  </Notivue>
  <n-config-provider>
    <n-loading-bar-provider>
      <n-dialog-provider>
        <n-message-provider>
          <div class="home-layout">
            <div class="md-hidden">
              <AppHeader />
            </div>
            <div class="home-content">
              <RouterView />
            </div>
            <QuickEntry />
            <!-- 手機版置底導航列 -->
            <nav class="mobile-bottom-nav md-flex">
              <button v-for="item in navItems" :key="item.name" @click="handleNavClick(item)" class="nav-item"
                :class="{ active: isActive(item.path), 'home-btn': item.class === 'home-btn' }">
                <img :src="item.icon" :alt="item.name" class="nav-icon" />
                <span class="nav-label">{{ item.name }}</span>
              </button>
            </nav>
            <!-- 彈出選單 -->
            <Transition name="selectbox">
              <div class="selectBox" v-if="showSelectBox">
                <div class="item" v-for="(item, index) in selectBoxItems" :key='index'
                  @click="selectDepositWithdraw(item.path)">
                  <div class=" itemImg">
                    <img :src="item.icon" />
                  </div>
                  <div class="itemText">{{ item.text }}</div>
                </div>
              </div>
            </Transition>
          </div>
          <!-- 手機版進入宣傳視窗 -->
          <div class="new-game-overlay md-flex" v-if="showNewGameOverlay && newGameOverlayContent">
            <div class="content">
              <img :src="newGameOverlayContent.image" alt="">
              <button class="close-btn" @click="handleCloseNewGameOverlay"></button>
            </div>
          </div>
        </n-message-provider>
      </n-dialog-provider>
    </n-loading-bar-provider>
  </n-config-provider>
</template>

<style scoped lang="scss">
.home-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100%;
}

.home-sidebar {
  flex-shrink: 0;
  z-index: 10;
}

.home-content {
  overflow-x: hidden;
  overflow-y: visible;
  width: 100%;
}

.md-hidden {
  display: none;
}

.md-flex {
  display: none;
}

@media (min-width: 768px) {
  .md-hidden {
    display: block;
  }
}

@media (max-width: 768px) {
  .md-flex {
    display: flex;
  }
}

/* 手機版置底導航列 */
.mobile-bottom-nav {
  position: fixed;
  bottom: 1rem;
  left: 0;
  right: 0;
  height: 60px;
  background: #fff;
  border-top: 1px solid rgba(212, 175, 55, 0.3);
  justify-content: space-around;
  align-items: center;
  padding: 0 8px;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.3);
  width: 96%;
  margin: 0 auto;
  border-radius: 16px;
  z-index: 999;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1;
  gap: 4px;
  padding: 8px 4px;
  background: none;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
}

.nav-item:active {
  transform: scale(0.95);
}

.nav-icon {
  width: 20px;
  height: 20px;
  object-fit: contain;
  transition: all 0.3s ease;
}

.nav-item.active .nav-icon {
  transform: scale(1.1);
}

.nav-label {
  font-size: 12px;
  color: #999999;
  font-weight: 500;
  transition: all 0.3s ease;
  white-space: nowrap;
}

.nav-item.active .nav-label {
  color: #f9b056;
  font-weight: 600;
}

/* 活躍狀態的底部指示器 */
.nav-item.active::before {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 30px;
  height: 3px;
  background: linear-gradient(90deg, #d4af37 0%, #f0c040 100%);
  border-radius: 3px 3px 0 0;
}

.home-btn {
  margin-top: -3rem;
}

.home-btn img {
  width: 46px;
  height: 46px;
}




.selectBox {
  width: 96%;
  height: auto;
  background: rgba(255, 252, 246, 1);
  position: fixed;
  bottom: 15px;
  left: 0;
  right: 0;
  margin: 0 auto;
  z-index: 99;
  border-radius: 16px;
  border: 1px solid rgba(250, 193, 74, 1);
  display: flex;
  padding-bottom: 80px;
  padding-top: 20px;

  .item {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;

    .itemImg {
      width: 100px;
      height: 100px;

      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
    }

    .itemText {
      margin-top: .5rem;
    }
  }
}

// 从底部滑入淡入效果
.selectbox-enter-active,
.selectbox-leave-active {
  transition: all 0.3s ease;
}

.selectbox-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.selectbox-leave-to {
  opacity: 0;
  transform: translateY(20px);
}



.new-game-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.8);
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 1.5rem;

  .content {
    width: 100%;
    height: auto;
    max-height: 60%;
    position: relative;

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    .close-btn {
      width: 45px;
      height: 45px;
      background: url('@/assets/images/closeBtn.png') no-repeat center center;
      position: absolute;
      top: -10px;
      right: -10px;
      ;
    }
  }
}
</style>
