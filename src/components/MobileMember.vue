<template>
  <div class="mobile-member">
    <!-- 登入前狀態 -->
    <div v-if="!userStore.isLoggedIn" class="login-state px-4 pt-2">
      <div class="login-block">
        <!-- 背景圖 -->
        <img src="@/assets/images/mobile_member_bg.png" alt="背景" class="bg-image" />

        <!-- 登入註冊按鈕 -->
        <div class="login-buttons">
          <button
            @click="openAuthModal('register')"
            class="register-btn flex items-center justify-center"
          >
            <img src="@/assets/images/light_btn_mobile.png" alt="註冊" />
            <span class="text-[#93571F] text-[16px] relative z-10">註冊</span>
          </button>
          <button
            @click="openAuthModal('login')"
            class="login-btn flex items-center justify-center"
          >
            <img src="@/assets/images/gold_btn_mobile.png" alt="登入" />
            <span class="text-black text-[16px] relative z-10">登入</span>
          </button>
        </div>
      </div>
    </div>

    <!-- 登入後狀態 -->
    <div v-else class="member-state">
      <div class="member-block">
        <!-- 背景圖 -->
        <img src="@/assets/images/mobile_member_bg.png" alt="背景" class="bg-image" />

        <!-- 會員資料內容 -->
        <div class="member-content">
          <!-- 左側：會員資訊 -->
          <div class="member-info">
            <!-- 會員名稱 -->
            <div class="member-name">{{ userStore.userName }}</div>

            <!-- 餘額和VIP等級 -->
            <div class="member-details">
              <div class="balance">
                <img src="@/assets/images/member_mobile_coin.png" alt="金幣" class="coin-icon" />
                <span class="balance-text">{{ userStore.userBalance }}</span>
              </div>

              <!-- VIP等級 -->
              <div class="vip-info">
                <img
                  :src="vipBadgeImages[userData.vip_level || 1]"
                  :alt="`VIP ${userData.vip_level || 1}`"
                  class="vip-badge"
                />
                <span class="vip-name">{{ getVipLevelName(userData.vip_level || 1) }}</span>
              </div>
            </div>
          </div>

          <!-- 右側：操作按鈕 -->
          <div class="member-actions">
            <!-- 交易記錄按鈕 -->
            <button @click="goToTransactions" class="action-btn transaction-btn">
              <img
                src="@/assets/images/member_transaction_icon.png"
                alt="交易記錄"
                class="action-icon"
              />
              <span class="action-text">交易記錄</span>
            </button>

            <!-- VIP特權按鈕 -->
            <button @click="goToVipPrivileges" class="action-btn vip-btn">
              <img src="@/assets/images/member_vip_icon.png" alt="VIP特權" class="action-icon" />
              <span class="action-text">VIP特權</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { getUserFind, getVipLevelConfig, type VipLevelConfig } from '@/lib/frontend_api'
import vipLv1Badge from '@/assets/images/vip_lv1_badge.png'
import vipLv2Badge from '@/assets/images/vip_lv2_badge.png'
import vipLv3Badge from '@/assets/images/vip_lv3_badge.png'
import vipLv4Badge from '@/assets/images/vip_lv4_badge.png'
import vipLv5Badge from '@/assets/images/vip_lv5_badge.png'

const router = useRouter()
const userStore = useUserStore()

// VIP等級圖片映射
const vipBadgeImages: Record<number, string> = {
  1: vipLv1Badge,
  2: vipLv2Badge,
  3: vipLv3Badge,
  4: vipLv4Badge,
  5: vipLv5Badge,
}

// 用戶資料 - 從 API 獲取
const userData = ref({
  vip_level: 0,
  vip_level_name: '',
  total_recharge_amount: 0, // 總存款
  total_bet_amount: 0, // 總流水
})

// VIP等級配置列表
const vipConfigs = ref<VipLevelConfig[]>([])

// 當前VIP等級的配置（預留給未來使用）
// const currentVipConfig = computed(() => {
//   return vipConfigs.value.find((config) => config.vip_level == userData.value.vip_level)
// })

// 獲取VIP等級名稱 - 從配置中獲取或使用預設值
const getVipLevelName = (level: number): string => {
  // 首先嘗試從 VIP 配置中獲取名稱
  const config = vipConfigs.value.find((config) => config.vip_level === level)
  if (config && config.title) {
    return config.title
  }

  // 如果配置中沒有，使用預設名稱
  const vipNames: Record<number, string> = {
    1: '普通會員',
    2: '銅牌會員',
    3: '銀牌會員',
    4: '黃金會員',
    5: '鑽石會員',
  }
  return vipNames[level] || '普通會員'
}

// 打開認證模態框
const openAuthModal = (type: 'login' | 'register') => {
  // 觸發父組件的認證模態框事件
  const event = new CustomEvent('open-auth-modal', {
    detail: { type },
  })
  window.dispatchEvent(event)
}

// 跳轉到交易記錄頁面
const goToTransactions = () => {
  router.push('/user-center/transactions')
}

// 跳轉到VIP特權頁面
const goToVipPrivileges = () => {
  router.push('/user-center/vip-privileges')
}

// 載入用戶資料
const loadUserData = async () => {
  try {
    const response = await getUserFind()
    if (response.status === 0 && response.data) {
      // 從API回傳的data中提取需要的欄位
      const data = response.data
      // 使用類型斷言來處理可能不存在的欄位
      const vipLevel = 'vip_level' in data ? String(data.vip_level) : '1'
      const vipLevelName = 'vip_level_name' in data ? String(data.vip_level_name) : ''
      const totalRecharge =
        'total_recharge_amount' in data ? String(data.total_recharge_amount) : '0'
      const totalBet = 'total_bet_amount' in data ? String(data.total_bet_amount) : '0'

      userData.value = {
        vip_level: parseInt(vipLevel) || 1,
        vip_level_name: vipLevelName,
        total_recharge_amount: parseFloat(totalRecharge) || 0,
        total_bet_amount: parseFloat(totalBet) || 0,
      }
    }
  } catch (error) {
    console.error('載入用戶資料失敗:', error)
  }
}

// 載入VIP等級配置
const loadVipConfig = async () => {
  try {
    const response = await getVipLevelConfig()
    if (response.status === 0 && response.data) {
      vipConfigs.value = response.data.sort((a, b) => a.vip_level - b.vip_level)
    }
  } catch (error) {
    console.error('載入VIP等級配置失敗:', error)
  }
}

// 監聽登入狀態變化
watch(
  () => userStore.isLoggedIn,
  async (isLoggedIn) => {
    if (isLoggedIn) {
      // 用戶登入後載入 VIP 相關數據
      await Promise.all([loadUserData(), loadVipConfig()])
    } else {
      // 用戶登出後清空數據
      userData.value = {
        vip_level: 0,
        vip_level_name: '',
        total_recharge_amount: 0,
        total_bet_amount: 0,
      }
      vipConfigs.value = []
    }
  },
  { immediate: true },
)

// 頁面載入時獲取數據
onMounted(async () => {
  // 只有在用戶已登入時才載入 VIP 相關數據
  if (userStore.isLoggedIn) {
    await Promise.all([loadUserData(), loadVipConfig()])
  }
})
</script>

<style scoped>
.mobile-member {
  display: block;
}

/* 桌面版隱藏 */
@media (min-width: 768px) {
  .mobile-member {
    display: none;
  }
}

.login-block {
  position: relative;
  width: 100%;
  height: 100px;
  border-radius: 12px;
  overflow: hidden;
}

.bg-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 1;
}

.login-buttons {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  gap: 0;
  z-index: 2;
}

.register-btn,
.login-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  transition: transform 0.2s ease;
  position: relative;
  width: 120px;
  height: 50px;
}

.register-btn:hover,
.login-btn:hover {
  transform: scale(1.05);
}

.register-btn img,
.login-btn img {
  width: 120px;
  height: 50px;
  object-fit: contain;
  position: absolute;
  top: 0;
  left: 0;
}

/* 登入後狀態 */
.member-state {
  padding: 1rem;
}

.member-block {
  position: relative;
  width: 100%;
  height: 120px;
  border-radius: 12px;
  overflow: hidden;
}

.member-content {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: start;
  justify-content: space-between;
  padding: 1rem;
  z-index: 2;
}

.member-info {
  display: flex;
  gap: 0.5rem;
  width: 52%;
  justify-content: space-between;
}

.member-name {
  color: #93571f;
  font-size: 16px;
  font-weight: 600;
}

.member-details {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.balance {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.coin-icon {
  width: 16px;
  height: 16px;
  object-fit: contain;
}

.balance-text {
  color: #000;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
}

.vip-info {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  margin-left: -2rem;
}

.vip-badge {
  width: 60px;
  object-fit: contain;
  margin-left: -2rem;
  margin-right: 2rem;
}

.vip-name {
  color: #93571f;
  font-size: 18px;
  font-weight: 500;
}

.member-actions {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.action-btn {
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.action-btn:hover {
  background: rgba(219, 178, 117, 0.1);
  transform: translateY(-2px);
}

.action-icon {
  width: 24px;
  height: 24px;
  object-fit: contain;
}

.action-text {
  color: #000;
  font-size: 12px;
  font-weight: 500;
  text-align: center;
}

/* 響應式調整 */
@media (max-width: 375px) {
  .login-buttons {
    gap: 0;
  }

  .register-btn img,
  .login-btn img {
    width: 120px;
    height: 50px;
  }

  .member-content {
    padding: 1rem 0.75rem;
    padding-left: 1.5rem;
  }

  .member-name {
    font-size: 14px;
  }

  .action-icon {
    width: 16px;
    height: 16px;
  }
}

.transaction-btn {
  background-image: linear-gradient(0deg, #ffd893, #fff1d3, #ffd893);
  border-radius: 32px;
}

.vip-btn {
  background: #fff7ea;
  border-radius: 32px;
}
</style>
