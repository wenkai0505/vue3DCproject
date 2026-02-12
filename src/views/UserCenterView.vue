<template>
  <div class="user-center min-h-screen pt-0 md:pt-[60px] bg-[#071025]">
    <div class="flex md:flex-row flex-col">
      <!-- 側邊欄 -->
      <div
        class="w-[280px] min-h-screen bg-[#071025] backdrop-blur-md border-r border-[rgba(255,255,255,0.1)] hidden md:block"
      >
        <!-- 用戶資訊區域 -->
        <div class="p-6 pb-4 border-b border-[rgba(255,255,255,0.1)]">
          <div class="flex items-center gap-4 mb-4">
            <div class="w-[60px] h-[60px] rounded-full overflow-hidden border-3 border-[#BE914C]">
              <img
                :src="userStore.userAvatar"
                :alt="userStore.userName"
                class="w-full h-full object-cover"
                @error="handleAvatarError"
              />
            </div>
            <div>
              <h3 class="text-[#DBB375] text-[18px]">
                {{ userStore.userName || 'Ashdinnhh' }}
              </h3>
            </div>
            <img
              src="@/assets/images/side_logout.png"
              alt=""
              class="w-4 h-4 ml-8"
              @click="router.push('/')"
            />
          </div>
          <div class="text-white text-[14px] font-semibold flex items-center gap-1">
            <img src="@/assets/images/header_coin.png" alt="" class="w-4 h-4" />
            {{ userStore.userBalance }}
          </div>
        </div>
        <div
          class="text-[#ABABAB] text-[12px] text-center h-[32px] flex items-center justify-center last-login-text"
        >
          最後登入 {{ formatLastLogin() }}
        </div>

        <!-- 快捷操作按鈕 -->
        <div class="p-4 pb-0">
          <div class="grid grid-cols-3 gap-3">
            <button
              @click="handleQuickAction('deposit')"
              class="flex flex-col items-center gap-2 p-3 quick-btn"
            >
              <div class="w-8 h-8 rounded-lg flex items-center justify-center">
                <img src="@/assets/images/side_deposit.png" alt="" class="w-full h-full" />
              </div>
              <span class="text-white text-[12px]">充值</span>
            </button>
            <button
              @click="handleQuickAction('transfer')"
              class="flex flex-col items-center gap-2 p-3 quick-btn"
            >
              <div class="w-8 h-8 flex items-center justify-center">
                <img src="@/assets/images/side_transfer.png" alt="" class="w-full h-full" />
              </div>
              <span class="text-white text-[12px]">轉點</span>
            </button>
            <button
              @click="handleQuickAction('withdraw')"
              class="flex flex-col items-center gap-2 p-3 quick-btn"
            >
              <div class="w-8 h-8 rounded-lg flex items-center justify-center">
                <img src="@/assets/images/side_withdraw.png" alt="" class="w-full h-full" />
              </div>
              <span class="text-white text-[12px]">提領</span>
            </button>
          </div>
        </div>

        <!-- 導航選單 -->
        <div class="m-4 py-8 px-1 menu-container">
          <nav class="space-y-2">
            <a
              v-for="item in menuItems"
              :key="item.name"
              @click="navigateTo(item.route)"
              :class="[
                'flex items-center justify-center gap-3 px-4 py-3 cursor-pointer transition-colors duration-200 menu-item',
                currentRoute === item.route ? '!text-[#F9B156]' : '!text-[#FFF]',
                item.name === 'withdraw' && currentRoute === item.route ? 'withdraw-active' : '',
              ]"
            >
              <div class="w-5 h-5">
                <img
                  :src="currentRoute === item.route ? item.activeIcon : item.icon"
                  alt=""
                  class="w-full h-full"
                />
              </div>
              <span class="text-[14px]">{{ item.label }}</span>
            </a>
          </nav>
        </div>

        <!-- 登出按鈕 -->
        <div class="m-4 mt-0 px-1">
          <button
            @click="handleLogout"
            class="w-full flex items-center justify-center gap-3 px-4 py-3 cursor-pointer transition-colors duration-200 logout-btn"
          >
            <div class="w-5 h-5">
              <img src="@/assets/images/side_logout.png" alt="登出" class="w-full h-full" />
            </div>
            <span class="text-[14px] text-[#eee]">登出</span>
          </button>
        </div>
      </div>

      <!-- 主要內容區域 -->
      <div class="m-0 md:m-2 md:flex-1 w-full main-container" style="overflow: visible">
        <div class="content md:p-4 p-0 pb-20 md:pb-0" style="overflow: visible">
          <router-view />
        </div>
        <div class="frame hidden md:block"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { getUserFind, getSystemSetting } from '@/lib/frontend_api'
import entryAccount from '@/assets/images/entry_account.png'
import entryAccountActive from '@/assets/images/entry_account_active.png'
import entryNoti from '@/assets/images/entry_noti.png'
import entryNotiActive from '@/assets/images/entry_noti_active.png'
import entryTrans from '@/assets/images/entry_trans.png'
import entryTransActive from '@/assets/images/entry_trans_active.png'
import entryWallet from '@/assets/images/entry_wallet.png'
import entryWalletActive from '@/assets/images/entry_wallet_active.png'
import entryGame from '@/assets/images/entry_game.png'
import entryGameActive from '@/assets/images/entry_game_active.png'
import entryVip from '@/assets/images/entry_vip.png'
import entryVipActive from '@/assets/images/entry_vip_active.png'
import entryTask from '@/assets/images/entry_task.png'
import entryTaskActive from '@/assets/images/entry_task_active.png'
import entryShop from '@/assets/images/entry_shop.png'
import entryShopActive from '@/assets/images/entry_shop_active.png'
import entryInvite from '@/assets/images/entry_invite.png'
import entryInviteActive from '@/assets/images/entry_invite_active.png'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const currentRoute = ref('')

// 選單項目
const menuItems = [
  {
    name: 'account',
    label: '帳戶管理',
    route: '/user-center/account',
    icon: entryAccount,
    activeIcon: entryAccountActive,
  },
  {
    name: 'notifications',
    label: '消息通知',
    route: '/user-center/notifications',
    icon: entryNoti,
    activeIcon: entryNotiActive,
  },
  {
    name: 'transactions',
    label: '交易紀錄',
    route: '/user-center/transactions',
    icon: entryTrans,
    activeIcon: entryTransActive,
  },
  {
    name: 'wallet',
    label: '錢包中心',
    route: '/user-center/wallet',
    icon: entryWallet,
    activeIcon: entryWalletActive,
  },
  {
    name: 'game-records',
    label: '遊戲紀錄',
    route: '/user-center/game-records',
    icon: entryGame,
    activeIcon: entryGameActive,
  },
  {
    name: 'vip-privileges',
    label: 'VIP特權',
    route: '/user-center/vip-privileges',
    icon: entryVip,
    activeIcon: entryVipActive,
  },
  {
    name: 'tasks',
    label: '任務中心',
    route: '/user-center/tasks',
    icon: entryTask,
    activeIcon: entryTaskActive,
  },
  {
    name: 'mall',
    label: '優惠活動',
    route: '/user-center/coupons',
    icon: entryShop,
    activeIcon: entryShopActive,
  },
  {
    name: 'activity-bonus-records',
    label: '獎金申請紀錄',
    route: '/user-center/activity-bonus-records',
    icon: entryTask,
    activeIcon: entryTaskActive,
  },
  {
    name: 'referral',
    label: '推薦中心',
    route: '/user-center/referral',
    icon: entryInvite,
    activeIcon: entryInviteActive,
  },
]

const updateUserInfo = async () => {
  try {
    // 同時獲取用戶資訊和系統設定
    const [userResponse, systemResponse] = await Promise.all([getUserFind(), getSystemSetting()])

    // 更新用戶資訊
    if (userResponse.status === 0) {
      userStore.updateUserDataFromFind(userResponse.data)
    } else {
      console.error('獲取用戶資訊失敗:', userResponse.desc)
    }

    // 更新系統設定
    if (systemResponse.status === 0) {
      userStore.setSystemSettings(systemResponse.data)
    } else {
      console.error('獲取系統設定失敗:', systemResponse.desc)
    }
  } catch (error) {
    console.error('獲取資料失敗:', error)
  }
}

onMounted(() => {
  currentRoute.value = route.path
  updateUserInfo()
})

// 處理頭像加載錯誤
const handleAvatarError = (event: Event) => {
  const target = event.target as HTMLImageElement
  target.src =
    'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPGRlZnM+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImJnR3JhZGllbnQiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojRDNDREE4O3N0b3Atb3BhY2l0eToxIiAvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNCNzhDNDk7c3RvcC1vcGFjaXR5OjEiIC8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogIDwvZGVmcz4KICA8Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI1MCIgZmlsbD0idXJsKCNiZ0dyYWRpZW50KSIvPgogIDxnIGZpbGw9IiNGRkZGRkYiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDUwLDUwKSI+CiAgICA8Y2lyY2xlIGN4PSIwIiBjeT0iLTEwIiByPSIxMiIvPgogICAgPHBhdGggZD0iTSAtMjAsMjAgUSAtMjAsMTAgLTE1LDUgUSAtMTAsMCAwLDAgUSAxMCwwIDE1LDUgUSAyMCwxMCAyMCwyMCBMIDIwLDI1IEwgLTIwLDI1IFoiLz4KICA8L2c+Cjwvc3ZnPg=='
}

// 格式化最後登入時間
const formatLastLogin = () => {
  if (userStore.userData?.last_login_at) {
    const date = new Date(userStore.userData.last_login_at)
    return date.toLocaleDateString('zh-TW', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  }
  return '2025-05-20 16:39:54'
}

// 導航功能
const navigateTo = (routePath: string) => {
  currentRoute.value = routePath
  router.push(routePath)
}

// 快捷操作
const handleQuickAction = (action: string) => {
  switch (action) {
    case 'deposit':
      // 跳轉到充值頁面
      navigateTo('/user-center/deposit')
      break
    case 'transfer':
      navigateTo('/user-center/wallet')
      break
    case 'withdraw':
      // 跳轉到提領頁面
      navigateTo('/user-center/withdraw')
      break
  }
}

// 登出功能
const handleLogout = () => {
  userStore.logout()
  router.push('/')
}
</script>

<style scoped>
.last-login-text {
  background-image: url('@/assets/images/last_login_bg.png');
  background-size: cover;
}

.quick-btn {
  background: #232c40;
  box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;

  &::after {
    content: '';
    width: calc(100% + 2px);
    height: calc(100% + 2px);
    position: absolute;
    border-radius: 8px;
    background: linear-gradient(0deg, #2f4577, #9e9e9e);
    top: -1px;
    left: -1px;
    z-index: -1;
  }
}

.menu-container {
  background: #232c40;
  box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
  &::after {
    content: '';
    width: calc(100% + 2px);
    height: calc(100% + 2px);
    position: absolute;
    border-radius: 8px;
    background: linear-gradient(0deg, #2f4577, #9e9e9e);
    top: -1px;
    left: -1px;
    z-index: -1;
  }
}

.menu-item {
  background-image: url('@/assets/images/entry_bg.png');
  background-size: 100% 136%;
  height: 40px;
}

.logout-btn {
  background-image: url('@/assets/images/entry_bg.png');
  background-size: 100% 136%;
  height: 40px;
  border: none;
  background-color: transparent;
}

.logout-btn:hover {
  background-color: rgba(255, 107, 107, 0.1);
}

.main-container {
  width: 100%;
  background: #071025;
  box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
  > .frame {
    content: '';
    width: calc(100% + 2px);
    height: calc(100% + 2px);
    position: absolute;
    border-radius: 8px;
    background: linear-gradient(0deg, #2f4577, #9e9e9e);
    top: -1px;
    left: -1px;
    z-index: 0;
  }
  > .content {
    height: 100%;
    background: #071025;
    box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
    border-radius: 8px;
    transition: all 0.3s ease;
    position: relative;
    z-index: 1;
  }
}
</style>
