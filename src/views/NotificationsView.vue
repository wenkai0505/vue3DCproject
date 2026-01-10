<template>
  <div class="notifications w-full">
    <!-- 手機版 Header -->
    <MobilePageHeader title="消息通知" />
    <img
      src="@/assets/images/page_noti_bg.png"
      alt="notis-bg"
      class="fixed bottom-0 right-0 opacity-10"
    />
    <div class="md:-ml-4 md:w-[calc(100%+2rem)] md:p-0 p-4 relative z-1" style="overflow: visible">
      <!-- 分類 Tab -->
      <!-- 桌面版 Tab -->
      <div class="hidden md:flex mb-6 space-x-0 items-end border-b border-[#394665] px-2">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          :class="[
            'relative px-0 py-3 text-white font-medium text-sm bg-center bg-contain bg-no-repeat',
            activeTab === tab.key ? 'noti-tab-active' : 'noti-tab hover:brightness-110',
          ]"
          @click="switchTab(tab.key)"
        >
          {{ tab.name }}
        </button>
      </div>

      <!-- 手機版 Tab -->
      <div class="md:hidden mb-6">
        <div class="flex gap-2 overflow-x-auto pb-2">
          <button
            v-for="tab in tabs"
            :key="tab.key"
            :class="[
              'relative px-0 py-3 text-white font-medium text-sm bg-center bg-contain bg-no-repeat',
              activeTab === tab.key ? 'noti-tab-active' : 'noti-tab hover:brightness-110',
            ]"
            @click="switchTab(tab.key)"
          >
            {{ tab.name }}
          </button>
        </div>
      </div>

      <!-- Loading 狀態 -->
      <div v-if="loading" class="text-center py-16">
        <div
          class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#FFA200]"
        ></div>
        <p class="text-[#B0B0B0] text-[16px] mt-4">載入中...</p>
      </div>

      <!-- 錯誤狀態 -->
      <div v-else-if="error" class="text-center py-16">
        <div
          class="w-24 h-24 bg-[rgba(255,255,255,0.1)] rounded-full mx-auto mb-4 flex items-center justify-center"
        >
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            class="text-red-500"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
        </div>
        <p class="text-red-500 text-[16px] mb-4">{{ error }}</p>
        <button
          @click="fetchNotifications"
          class="px-4 py-2 bg-[#FFA200] text-white rounded-lg hover:bg-[#e6920a] transition-colors"
        >
          重試
        </button>
      </div>

      <!-- 通知列表 -->
      <div v-else class="space-y-4 md:px-4">
        <div v-for="notification in filteredNotifications" :key="notification.id" class="noti-card">
          <div class="flex items-start gap-4 content p-2 md:p-6 transition-all duration-200">
            <!-- 類型 Icon -->
            <div class="flex-shrink-0">
              <img
                :src="getTypeIcon(notification.category)"
                :alt="`類型 ${notification.category}`"
                class="w-12 h-12 object-contain"
              />
            </div>

            <!-- 通知內容 -->
            <div class="flex-1">
              <!-- 標題和日期 -->
              <div class="flex items-start justify-between mb-2">
                <h3 class="text-[#fff] text-[18px] pr-4">
                  {{ notification.title }}
                </h3>
                <span class="text-[#B0B0B0] text-[12px] whitespace-nowrap md:mt-2">
                  {{ formatDate(notification.created_at) }}
                </span>
              </div>

              <!-- 電腦版內容 -->
              <div class="text-[#B0B0B0] text-[14px] leading-relaxed hidden md:block">
                <p v-if="!notification.expanded" class="line-clamp-2">
                  {{ getPlainText(notification.content) }}
                </p>
                <div v-else>
                  <p class="mb-4">{{ getPlainText(notification.content) }}</p>
                  <div class="bg-[rgba(0,0,0,0.2)] p-2 md:p-4 rounded-lg">
                    <div v-html="notification.content"></div>
                  </div>
                </div>
              </div>

              <!-- 手機版內容 -->
              <div class="text-[#B0B0B0] text-[14px] leading-relaxed block md:hidden">
                <div class="p-0 rounded-lg">
                  <div v-html="notification.content"></div>
                </div>
              </div>

              <!-- 管理員信息 -->
              <!-- <div class="mt-2 text-[#B0B0B0] text-[12px]">
                發布者：{{ notification.admin_name || '系統管理員' }}
              </div> -->

              <!-- 未讀狀態 -->
              <!-- <div v-if="!notification.read" class="mt-2">
              <span class="inline-block w-2 h-2 bg-[#FFA200] rounded-full"></span>
              <span class="ml-2 text-[#FFA200] text-[12px]">未讀</span>
            </div> -->
            </div>

            <!-- 縮放按鈕 -->
            <div class="flex-shrink-0 hidden md:block">
              <button
                @click="toggleExpanded(notification.id)"
                class="w-8 h-8 flex items-center justify-center transition-transform duration-200 hover:scale-110"
                :class="{ 'rotate-180': notification.expanded }"
              >
                <img
                  src="/src/assets/images/noti-toggle-btn.png"
                  alt="展開/收起"
                  class="w-6 h-6 object-contain"
                />
              </button>
            </div>
          </div>
          <div class="frame"></div>
        </div>
      </div>

      <!-- 空狀態 -->
      <div
        v-if="!loading && !error && filteredNotifications.length === 0"
        class="text-center py-16"
      >
        <div
          class="w-24 h-24 bg-[rgba(255,255,255,0.1)] rounded-full mx-auto mb-4 flex items-center justify-center"
        >
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            class="text-[#B0B0B0]"
          >
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
        </div>
        <p class="text-[#B0B0B0] text-[16px]">暫無消息通知</p>
      </div>

      <!-- 分頁 -->
      <div v-if="!loading && !error && totalPages > 1" class="flex justify-center mt-8">
        <div class="flex items-center space-x-2">
          <button
            v-for="page in totalPages"
            :key="page"
            @click="currentPage = page"
            :class="[
              'w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium transition-all duration-200',
              currentPage === page
                ? 'bg-[#FFA200] text-white'
                : 'bg-[rgba(255,255,255,0.1)] text-[#B0B0B0] hover:bg-[rgba(255,255,255,0.2)]',
            ]"
          >
            {{ page }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { getFrontendAnnouncements, type FrontendAnnouncement } from '@/lib/frontend_api'
import MobilePageHeader from '@/components/MobilePageHeader.vue'

interface Notification extends FrontendAnnouncement {
  read: boolean
  expanded: boolean
}

interface Tab {
  key: string
  name: string
  category?: number | string
}

const tabs: Tab[] = [
  { key: 'all', name: '全部公告' },
  { key: 'web', name: '網站公告', category: 1 },
  { key: 'game', name: '遊戲維護', category: 2 },
  { key: 'bank', name: '銀行維護', category: 3 },
]

const activeTab = ref('all')
const currentPage = ref(1)
const pageSize = 5
const loading = ref(false)
const error = ref('')

const notifications = ref<Notification[]>([])

// 獲取公告數據
const fetchNotifications = async () => {
  loading.value = true
  error.value = ''

  try {
    const response = await getFrontendAnnouncements()

    if (response.status === 0) {
      // 轉換數據格式並添加 UI 狀態
      notifications.value = response.data.map((announcement) => ({
        ...announcement,
        read: false,
        expanded: false,
      }))
    } else {
      error.value = response.desc || '獲取公告失敗'
    }
  } catch (err) {
    console.error('獲取公告失敗:', err)
    error.value = '網路錯誤，請檢查網路連接'
  } finally {
    loading.value = false
  }
}

// 切換 Tab
const switchTab = (tabKey: string) => {
  activeTab.value = tabKey
  currentPage.value = 1
}

// 過濾通知
const filteredNotifications = computed(() => {
  let filtered = notifications.value

  // 根據 category 過濾
  if (activeTab.value !== 'all') {
    const currentTab = tabs.find((tab) => tab.key === activeTab.value)
    if (currentTab?.category) {
      filtered = notifications.value.filter((n) => n.category == currentTab.category)
    }
  }

  // 分頁處理
  const start = (currentPage.value - 1) * pageSize
  const end = start + pageSize
  return filtered.slice(start, end)
})

// 計算總頁數
const totalPages = computed(() => {
  let filtered = notifications.value

  if (activeTab.value !== 'all') {
    const currentTab = tabs.find((tab) => tab.key === activeTab.value)
    if (currentTab?.category) {
      filtered = notifications.value.filter((n) => n.category === currentTab.category)
    }
  }

  return Math.ceil(filtered.length / pageSize)
})

// 獲取類型圖標
const getTypeIcon = (category: number) => {
  const iconMap = {
    1: '/src/assets/images/noti-type-web.png', // 網站公告
    2: '/src/assets/images/noti-type-maintain.png', // 遊戲維護
    3: '/src/assets/images/noti-type-bank.png', // 銀行維護
  }
  return iconMap[category as keyof typeof iconMap] || iconMap[1]
}

// 切換展開狀態
const toggleExpanded = (id: number) => {
  const notification = notifications.value.find((n) => n.id === id)
  if (notification) {
    notification.expanded = !notification.expanded
    // 點擊展開時標記為已讀
    if (notification.expanded && !notification.read) {
      notification.read = true
    }
  }
}

// 格式化日期
const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-TW', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

// 提取純文本內容（去除 HTML 標籤）
const getPlainText = (htmlString: string) => {
  const div = document.createElement('div')
  div.innerHTML = htmlString
  return div.textContent || div.innerText || ''
}

// 組件掛載時獲取數據
onMounted(() => {
  fetchNotifications()
})

// 監聽 activeTab 變化，重新獲取數據（如果需要分別請求不同類型的數據）
watch(activeTab, () => {
  currentPage.value = 1
})
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.noti-tab {
  background-image: url('/src/assets/images/noti-tab.png');
  width: 135px;
  height: 50px;
}

.noti-tab-active {
  background-image: url('/src/assets/images/noti-tab-active.png');
  width: 135px;
  height: 58px;
  margin-bottom: -4px;
}

@media (max-width: 768px) {
  .noti-tab-active {
    height: 50px;
  }
}

.noti-card {
  /* background: #071025; */
  /* box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29); */
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
  /* > .frame {
    content: '';
    width: calc(100% + 2px);
    height: calc(100% + 2px);
    position: absolute;
    border-radius: 8px;
    background: linear-gradient(0deg, rgba(47, 69, 119, 0.5), rgba(158, 158, 158, 0.5));
    top: -1px;
    left: -1px;
    z-index: 0;

    &.active {
      background: linear-gradient(0deg, #ab8b5a, #b78c49);
    }
  } */
  > .content {
    width: 100%;
    height: 100%;
    background: rgba(70, 70, 70, 0.2);
    /* box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29); */
    border: 1px solid #232c40;
    border-radius: 8px;
    transition: all 0.3s ease;
    position: relative;
    z-index: 1;
  }
}

/* 手機版卡片樣式調整 */
@media (max-width: 767px) {
  .noti-card > .content {
    background: #232c40;
  }
}
</style>
