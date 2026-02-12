<template>
  <div class="mobile-user-center min-h-screen bg-[#071025] text-white">
    <!-- 用戶資訊區域 -->
    <div class="user-info-section p-6 pb-4">
      <div class="flex items-center gap-4 mb-4">
        <div class="w-[60px] h-[60px] rounded-full overflow-hidden border-2 border-[#BE914C]">
          <img
            :src="userStore.userAvatar"
            :alt="userStore.userName"
            class="w-full h-full object-cover"
            @error="handleAvatarError"
          />
        </div>
        <div class="flex-1">
          <h3 class="text-[#DBB375] text-[18px] font-medium mb-1">
            {{ userStore.userName || 'Ashdinnhh' }}
          </h3>
          <div class="text-white text-[16px] font-semibold flex items-center gap-2">
            <img src="@/assets/images/header_coin.png" alt="" class="w-4 h-4" />
            <span>{{ userStore.userBalance }}</span>
          </div>
        </div>
        <img
          src="@/assets/images/side_logout.png"
          alt=""
          class="w-4 h-4 ml-8"
          @click="router.push('/')"
        />
      </div>

      <!-- 最後登入時間 -->
      <div class="last-login-bg rounded-lg p-3 mb-4">
        <div class="text-[#ABABAB] text-[12px] text-center">最後登入 {{ formatLastLogin() }}</div>
      </div>

      <!-- 快捷操作按鈕 -->
      <div class="grid grid-cols-3 mb-6 bg-[#232c40] rounded-lg border border-[#2f4577]">
        <button
          @click="handleQuickAction('deposit')"
          class="quick-action-btn flex flex-col items-center gap-2 p-4"
        >
          <div class="w-12 h-12">
            <img src="@/assets/images/side_deposit.png" alt="存款" class="w-full h-full" />
          </div>
          <span class="text-white text-[14px]">存款</span>
        </button>
        <button
          @click="handleQuickAction('transfer')"
          class="quick-action-btn flex flex-col items-center gap-2 p-4"
        >
          <div class="w-12 h-12">
            <img src="@/assets/images/side_transfer.png" alt="轉點" class="w-full h-full" />
          </div>
          <span class="text-white text-[14px]">轉點</span>
        </button>
        <button
          @click="handleQuickAction('withdraw')"
          class="quick-action-btn flex flex-col items-center gap-2 p-4"
        >
          <div class="w-12 h-12">
            <img src="@/assets/images/side_withdraw.png" alt="取款" class="w-full h-full" />
          </div>
          <span class="text-white text-[14px]">取款</span>
        </button>
      </div>
    </div>

    <!-- 選單項目 -->
    <div class="menu-section px-6">
      <div class="space-y-2">
        <div
          v-for="item in menuItems"
          :key="item.name"
          @click="navigateTo(item.route)"
          class="menu-item flex items-center justify-between p-4 bg-[#232c40] rounded-lg border border-[#2f4577] cursor-pointer hover:bg-[#2a3548] transition-colors duration-200"
        >
          <div class="flex items-center gap-3">
            <div class="w-4 h-4">
              <img :src="item.icon" :alt="item.label" class="w-full h-full" />
            </div>
            <span class="text-white text-[14px]">{{ item.label }}</span>
          </div>
          <div class="w-5 h-5">
            <svg class="w-full h-full text-[#666]" fill="currentColor" viewBox="0 0 20 20">
              <path
                fill-rule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
        </div>

        <!-- VIP特權 -->
        <!-- <div
          class="menu-item flex items-center justify-between p-4 bg-[#232c40] rounded-lg border border-[#2f4577] cursor-pointer hover:bg-[#2a3548] transition-colors duration-200"
        >
          <div class="flex items-center gap-3">
            <div class="w-6 h-6">
              <svg class="w-full h-full text-[#FFD700]" fill="currentColor" viewBox="0 0 20 20">
                <path
                  d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                />
              </svg>
            </div>
            <span class="text-white text-[16px]">VIP特權</span>
          </div>
          <div class="w-5 h-5">
            <svg class="w-full h-full text-[#666]" fill="currentColor" viewBox="0 0 20 20">
              <path
                fill-rule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
        </div> -->
      </div>
    </div>

    <!-- 登出按鈕 -->
    <div class="px-6 pb-6 mt-12">
      <button
        @click="handleLogout"
        class="w-full flex items-center justify-center gap-3 p-4 bg-[#FF6B6B] rounded-lg border border-[#FF5252] cursor-pointer hover:bg-[#FF5252] transition-colors duration-200 logout-btn"
      >
        <span class="text-white text-[16px] font-medium">登出</span>
      </button>
    </div>

    <!-- 底部間距 -->
    <div class="h-20"></div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { getUserFind, getSystemSetting } from '@/lib/frontend_api'

// 引入圖標
import entryAccount from '@/assets/images/entry_account.png'
import entryNoti from '@/assets/images/entry_noti.png'
import entryTrans from '@/assets/images/entry_trans.png'
import entryWallet from '@/assets/images/entry_wallet.png'
import entryGame from '@/assets/images/entry_game.png'
import entryVip from '@/assets/images/entry_vip.png'
import entryTask from '@/assets/images/entry_task.png'
import entryShop from '@/assets/images/entry_shop.png'
import entryInvite from '@/assets/images/entry_invite.png'

const router = useRouter()
const userStore = useUserStore()

// 選單項目
const menuItems = [
  {
    name: 'account',
    label: '帳戶管理',
    route: '/user-center/account',
    icon: entryAccount,
  },
  {
    name: 'notifications',
    label: '消息通知',
    route: '/user-center/notifications',
    icon: entryNoti,
  },
  {
    name: 'transactions',
    label: '交易紀錄',
    route: '/user-center/transactions',
    icon: entryTrans,
  },
  {
    name: 'wallet',
    label: '錢包中心',
    route: '/user-center/wallet',
    icon: entryWallet,
  },
  {
    name: 'game-records',
    label: '遊戲紀錄',
    route: '/user-center/game-records',
    icon: entryGame,
  },
  {
    name: 'vip-privileges',
    label: 'VIP特權',
    route: '/user-center/vip-privileges',
    icon: entryVip,
  },
  {
    name: 'tasks',
    label: '任務中心',
    route: '/user-center/tasks',
    icon: entryTask,
  },
  {
    name: 'coupons',
    label: '優惠活動',
    route: '/user-center/coupons',
    icon: entryShop,
  },
  {
    name: 'activity-bonus-records',
    label: '獎金申請紀錄',
    route: '/user-center/activity-bonus-records',
    icon: entryTask,
  },
  {
    name: 'referral',
    label: '推薦中心',
    route: '/user-center/referral',
    icon: entryInvite,
  },
]

// 更新用戶資訊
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
  router.push(routePath)
}

// 快捷操作
const handleQuickAction = (action: string) => {
  switch (action) {
    case 'deposit':
      navigateTo('/user-center/deposit')
      break
    case 'transfer':
      navigateTo('/user-center/wallet')
      break
    case 'withdraw':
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
.last-login-bg {
  background-image: url('@/assets/images/last_login_bg.png');
  background-size: cover;
  background-position: center;
}

.menu-item {
  box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
  transition: all 0.3s ease;
}

.menu-item:hover {
  transform: translateY(-1px);
  box-shadow: 0px 8px 16px 0px rgba(4, 0, 0, 0.4);
}

.logout-btn {
  box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
  transition: all 0.3s ease;
}

.logout-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0px 8px 16px 0px rgba(255, 107, 107, 0.3);
}
</style>
