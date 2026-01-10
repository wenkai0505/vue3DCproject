<template>
  <div class="transactions w-full">
    <!-- 手機版 Header -->
    <MobilePageHeader title="遊戲紀錄" />
    <img
      src="@/assets/images/page_gamerecord_bg.png"
      alt="notis-bg"
      class="fixed bottom-0 right-0 opacity-10"
    />
    <div class="p-4 md:p-8 relative z-1">
      <!-- Tab 導航 -->
      <div class="flex mb-6 space-x-0 items-end border-b border-[#394665]">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          :class="[
            'relative px-0 py-3 text-white font-medium text-sm bg-center bg-contain bg-no-repeat',
            activeTab === tab.key ? 'trans-tab-active' : 'trans-tab hover:brightness-110',
          ]"
          @click="activeTab = tab.key"
        >
          {{ tab.name }}
        </button>
      </div>

      <!-- 搜尋條件區域 -->
      <div class="mb-6">
        <!-- 遊戲商選擇 (桌面版和手機版都顯示) -->
        <div class="flex items-center mb-4 space-x-2">
          <label class="text-white text-sm whitespace-nowrap">遊戲商</label>
          <div class="w-32 md:w-40">
            <CustomSelect
              v-model="selectedThirdPlatform"
              :options="platformSelectOptions"
              placeholder="全部"
            />
          </div>
        </div>

        <!-- 水平滾動的搜尋條件區域 -->
        <div class="overflow-x-auto scrollbar-hide">
          <div class="flex items-center space-x-3 md:space-x-4 min-w-max pb-2">
            <!-- 快速日期按鈕 -->
            <div class="flex items-center space-x-2 min-w-max">
              <button
                v-for="quickDate in quickDates"
                :key="quickDate.key"
                :class="[
                  'relative px-3 md:px-4 text-white font-medium text-xs md:text-sm bg-center bg-contain bg-no-repeat transition-all duration-200 whitespace-nowrap',
                  selectedQuickDate === quickDate.key
                    ? 'quick-search-btn-active'
                    : 'quick-search-btn hover:brightness-110',
                ]"
                @click="setQuickDate(quickDate.key)"
              >
                {{ quickDate.name }}
              </button>
            </div>

            <!-- 時間選擇器 -->
            <div class="flex items-center space-x-2 min-w-max">
              <label class="text-white text-xs md:text-sm whitespace-nowrap">起始時間</label>
              <input
                v-model="startDateTime"
                type="datetime-local"
                :max="todayDateTimeStr"
                class="px-2 md:px-3 py-1 md:py-2 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-lg text-white text-xs md:text-sm focus:border-[#FFA200] focus:outline-none date-input-white w-40"
              />
            </div>

            <span class="text-white text-xs md:text-sm">-</span>

            <div class="flex items-center space-x-2 min-w-max">
              <label class="text-white text-xs md:text-sm whitespace-nowrap">結束時間</label>
              <input
                v-model="endDateTime"
                type="datetime-local"
                :max="todayDateTimeStr"
                :min="startDateTime"
                class="px-2 md:px-3 py-1 md:py-2 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-lg text-white text-xs md:text-sm focus:border-[#FFA200] focus:outline-none date-input-white w-40"
              />
            </div>

            <!-- 查詢按鈕 -->
            <button
              @click="searchData"
              class="submit-btn px-4 md:px-6 py-2 text-white font-medium text-xs md:text-sm bg-center bg-contain bg-no-repeat transition-all duration-200 hover:brightness-110 whitespace-nowrap"
            >
              查詢
            </button>
          </div>
        </div>
      </div>

      <!-- 數據區域 -->
      <div class="data-container">
        <!-- 投注紀錄 -->
        <div v-if="activeTab === 'betting_records'">
          <!-- 桌面版表格 -->
          <div class="hidden md:block trans-table-container">
            <div class="trans-table">
              <div class="table-header">
                <div class="table-row">
                  <div class="table-cell">遊戲平台</div>
                  <div class="table-cell">時間</div>
                  <div class="table-cell">遊戲名稱</div>
                  <div class="table-cell">注單號</div>
                  <div class="table-cell">有效投注</div>
                  <div class="table-cell">輸贏</div>
                  <div class="table-cell">狀態</div>
                </div>
              </div>
              <div class="table-body">
                <div v-if="loading" class="text-center py-8">
                  <div class="text-white">載入中...</div>
                </div>
                <div v-else-if="bettingRecordData.length === 0" class="text-center py-8">
                  <div class="text-[#B0B0B0]">暫無數據</div>
                </div>
                <div v-else v-for="item in bettingRecordData" :key="item.id" class="table-row">
                  <div class="table-cell">{{ item.platform_name }}</div>
                  <div class="table-cell">{{ formatDateTime(item.create_date) }}</div>
                  <div class="table-cell">{{ item.game_name }}</div>
                  <div class="table-cell">{{ item.tran_no }}</div>
                  <div class="table-cell">${{ item.oplay_point.toFixed(2) }}</div>
                  <div class="table-cell" :class="getResultColor(item.active_point)">
                    {{ item.active_point >= 0 ? '+' : '' }}${{ item.active_point.toFixed(2) }}
                  </div>
                  <div class="table-cell">{{ item.sa_status }}</div>
                </div>
              </div>
            </div>
          </div>

          <!-- 手機版卡片 -->
          <div class="md:hidden">
            <div v-if="loading" class="text-center py-8">
              <div class="text-white">載入中...</div>
            </div>
            <div v-else-if="bettingRecordData.length === 0" class="text-center py-8">
              <div class="text-[#B0B0B0]">暫無數據</div>
            </div>
            <div v-else class="space-y-4">
              <div v-for="item in bettingRecordData" :key="item.id" class="game-record-card">
                <!-- 卡片頂部：遊戲平台和時間 -->
                <div class="flex justify-between items-start mb-3">
                  <div class="flex items-center space-x-2">
                    <span class="text-white text-sm font-medium">{{ item.platform_name }}</span>
                    <span class="text-[#B0B0B0] text-xs">電子</span>
                  </div>
                  <span class="text-[#B0B0B0] text-xs">{{ formatDateTime(item.create_date) }}</span>
                </div>

                <!-- 卡片主要信息 -->
                <div class="space-y-2">
                  <div class="flex justify-between items-center">
                    <span class="text-[#B0B0B0] text-sm">遊戲名稱</span>
                    <span class="text-white text-sm">{{ item.game_name }}</span>
                  </div>

                  <div class="flex justify-between items-center">
                    <span class="text-[#B0B0B0] text-sm">注單號</span>
                    <span class="text-white text-sm">{{ item.tran_no }}</span>
                  </div>

                  <div class="flex justify-between items-center">
                    <span class="text-[#B0B0B0] text-sm">投注金額</span>
                    <span class="text-white text-sm">${{ item.oplay_point.toFixed(2) }}</span>
                  </div>

                  <div class="flex justify-between items-center">
                    <span class="text-[#B0B0B0] text-sm">輸贏</span>
                    <span class="text-sm font-medium" :class="getResultColor(item.active_point)">
                      {{ item.active_point >= 0 ? '贏' : '輸' }}
                    </span>
                  </div>
                </div>

                <!-- 卡片底部：查看詳情按鈕 (暫時隱藏，因為沒有查看詳情功能) -->
                <!-- <div class="flex justify-end mt-3">
                  <button class="text-[#FFA200] text-sm hover:brightness-110 transition-all duration-200">
                    查看詳情 >
                  </button>
                </div> -->
              </div>
            </div>
          </div>
        </div>

        <!-- 歷史帳務 -->
        <div v-if="activeTab === 'history_records'" class="trans-table">
          <div class="table-header">
            <div class="table-row">
              <div class="table-cell">時間</div>
              <div class="table-cell">遊戲平台</div>
              <div class="table-cell">遊戲名稱</div>
              <div class="table-cell">筆數</div>
              <div class="table-cell">投注金額</div>
              <div class="table-cell">有效投注</div>
              <div class="table-cell">返水</div>
              <div class="table-cell">輸贏</div>
            </div>
          </div>
          <div class="table-body">
            <div v-for="item in historyRecordData" :key="item.id" class="table-row">
              <div class="table-cell">{{ item.betTime }}</div>
              <div class="table-cell">{{ item.platform }}</div>
              <div class="table-cell">{{ item.gameName }}</div>
              <div class="table-cell">{{ item.betCount }}</div>
              <div class="table-cell">{{ item.betAmount }}</div>
              <div class="table-cell">{{ item.validBetAmount }}</div>
              <div class="table-cell">{{ item.rebate }}</div>
              <div class="table-cell">{{ item.winlose }}</div>
            </div>
          </div>
          <!-- 總計行 -->
          <div class="table-summary">
            <div class="table-row">
              <div class="table-cell">總計</div>
              <div class="table-cell">{{ historyRecordSummary.platform }}</div>
              <div class="table-cell">{{ historyRecordSummary.gameName }}</div>
              <div class="table-cell">{{ historyRecordSummary.totalBets }}</div>
              <div class="table-cell">${{ historyRecordSummary.totalBetAmount }}</div>
              <div class="table-cell">${{ historyRecordSummary.totalValidBet }}</div>
              <div class="table-cell">${{ historyRecordSummary.rebate }}</div>
              <div class="table-cell" :class="getResultColor(historyRecordSummary.winlose)">
                {{ historyRecordSummary.winlose >= 0 ? '+' : '' }}{{ historyRecordSummary.winlose }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 分頁資訊 -->
      <div class="text-center mt-4 text-[#B0B0B0] text-sm">
        從{{ (currentPage - 1) * limit + 1 }}到{{
          Math.min(currentPage * limit, totalRecords)
        }}筆，共{{ totalRecords }}筆
      </div>

      <!-- 分頁按鈕 -->
      <div class="flex justify-center mt-4">
        <div class="flex items-center space-x-2">
          <button
            v-for="page in visiblePages"
            :key="page"
            @click="changePage(page)"
            :class="[
              'w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium transition-all duration-200',
              currentPage === page
                ? 'bg-[#FFA200] text-white border border-[#FFA200]'
                : 'bg-transparent text-[#B0B0B0] border border-[#394665] hover:bg-[rgba(255,255,255,0.1)]',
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
import { ref, computed, onMounted } from 'vue'
import MobilePageHeader from '@/components/MobilePageHeader.vue'
import {
  getUserThirdGameLog,
  getThirdPartyGames,
  type GameRecord,
  type GameMenu,
  type GameProvider,
} from '@/lib/frontend_api'
import CustomSelect from '@/components/CustomSelect.vue'

interface HistoryRecordItem {
  id: number
  betTime: string
  platform: string
  gameName: string
  betCount: number
  betAmount: number
  validBetAmount: number
  rebate: number
  winlose: number
}

interface Platform {
  value: string
  label: string
}

const tabs = [
  { key: 'betting_records', name: '投注紀錄' },
  // { key: 'history_records', name: '歷史賬務' },
]

const quickDates = [
  { key: 'today', name: '今日' },
  { key: 'yesterday', name: '昨天' },
  { key: 'week', name: '一週' },
  { key: 'month', name: '本月' },
  { key: 'lastMonth', name: '上月' },
]

const activeTab = ref('betting_records')
const selectedQuickDate = ref('')
const startDateTime = ref('')
const endDateTime = ref('')
const selectedThirdPlatform = ref('')
const currentPage = ref(1)
const totalPages = ref(4)
const totalRecords = ref(0)
const limit = ref(10)
const loading = ref(false)
const gameMenuData = ref<GameMenu | null>(null)

// 真實數據
const bettingRecordData = ref<GameRecord[]>([])
const availablePlatforms = ref<Platform[]>([])

// 平台選擇選項（包含"全部"選項）
const platformSelectOptions = computed(() => {
  const options = [{ value: '', label: '全部' }]
  availablePlatforms.value.forEach((platform) => {
    options.push(platform)
  })
  return options
})

// 今天的日期時間字串
const todayDateTimeStr = computed(() => {
  const now = new Date()
  // 格式: YYYY-MM-DDTHH:MM
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  return `${year}-${month}-${day}T${hours}:${minutes}`
})

// 計算可見頁碼
const visiblePages = computed(() => {
  const pages: number[] = []
  const maxVisible = 5
  const half = Math.floor(maxVisible / 2)

  let start = Math.max(1, currentPage.value - half)
  const end = Math.min(totalPages.value, start + maxVisible - 1)

  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1)
  }

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  return pages
})

const historyRecordData = ref<HistoryRecordItem[]>([
  {
    id: 1,
    betTime: '2025-06-12 10:30:00',
    platform: 'Evolution',
    gameName: '百家樂',
    betCount: 2,
    betAmount: 100.0,
    validBetAmount: 100.0,
    rebate: 100.0,
    winlose: 95.0,
  },
  {
    id: 2,
    betTime: '2025-06-12 09:45:00',
    platform: 'Pragmatic Play',
    gameName: '老虎機 - 甜蜜奇緣',
    betCount: 2,
    betAmount: 50.0,
    validBetAmount: 50.0,
    rebate: 100.0,
    winlose: 95.0,
  },
])

// 獲取平台列表
const fetchPlatforms = async () => {
  try {
    const response = await getThirdPartyGames(0)

    if (response.status === 0 && response.data?.gameMenu) {
      gameMenuData.value = response.data.gameMenu
      const platformList: Platform[] = []

      // 從 API 回應中提取平台資訊
      Object.values(gameMenuData.value).forEach((categoryProviders) => {
        Object.values(categoryProviders).forEach((provider: GameProvider) => {
          platformList.push({
            value: provider.game_code,
            label: provider.name,
          })
        })
      })

      availablePlatforms.value = platformList
    } else {
      console.error('獲取平台列表失敗:', response.desc)
    }
  } catch (error) {
    console.error('獲取平台列表失敗:', error)
  }
}

// 獲取投注記錄
const fetchBettingRecords = async () => {
  try {
    loading.value = true

    const company = selectedThirdPlatform.value || undefined

    // 將 datetime-local 格式轉換為 API 需要的格式 (YYYY-MM-DD HH:MM:SS)
    const startDateTimeFormatted = startDateTime.value
      ? startDateTime.value.replace('T', ' ') + ':00'
      : undefined
    const endDateTimeFormatted = endDateTime.value
      ? endDateTime.value.replace('T', ' ') + ':00'
      : undefined

    const response = await getUserThirdGameLog(
      currentPage.value,
      limit.value,
      startDateTimeFormatted,
      endDateTimeFormatted,
      company,
    )

    if (response.status === 0) {
      bettingRecordData.value = response.data.list
      totalRecords.value = response.data.total
      totalPages.value = Math.ceil(response.data.total / limit.value)
    } else {
      console.error('獲取投注記錄失敗:', response.desc)
      bettingRecordData.value = []
      totalRecords.value = 0
      totalPages.value = 0
    }
  } catch (error) {
    console.error('獲取投注記錄失敗:', error)
    bettingRecordData.value = []
    totalRecords.value = 0
    totalPages.value = 0
  } finally {
    loading.value = false
  }
}

const setQuickDate = (dateKey: string) => {
  selectedQuickDate.value = dateKey
  const today = new Date()

  // 格式化為 datetime-local 格式 (YYYY-MM-DDTHH:MM)
  const formatDateTime = (date: Date, isStart = true) => {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const hours = isStart ? '00' : '23'
    const minutes = isStart ? '00' : '59'
    return `${year}-${month}-${day}T${hours}:${minutes}`
  }

  switch (dateKey) {
    case 'today':
      startDateTime.value = formatDateTime(today, true)
      endDateTime.value = formatDateTime(today, false)
      break
    case 'yesterday':
      const yesterday = new Date(today)
      yesterday.setDate(today.getDate() - 1)
      startDateTime.value = formatDateTime(yesterday, true)
      endDateTime.value = formatDateTime(yesterday, false)
      break
    case 'week':
      const weekAgo = new Date(today)
      weekAgo.setDate(today.getDate() - 7)
      startDateTime.value = formatDateTime(weekAgo, true)
      endDateTime.value = formatDateTime(today, false)
      break
    case 'month':
      const monthStart = new Date(today.getFullYear(), today.getMonth(), 1)
      startDateTime.value = formatDateTime(monthStart, true)
      endDateTime.value = formatDateTime(today, false)
      break
    case 'lastMonth':
      const lastMonthStart = new Date(today.getFullYear(), today.getMonth() - 1, 1)
      const lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0)
      startDateTime.value = formatDateTime(lastMonthStart, true)
      endDateTime.value = formatDateTime(lastMonthEnd, false)
      break
  }
}

const searchData = () => {
  // 重置到第一頁
  currentPage.value = 1
  // 執行搜尋
  fetchBettingRecords()
}

const changePage = (page: number) => {
  currentPage.value = page
  fetchBettingRecords()
}

const getResultColor = (result: number) => {
  return result >= 0 ? 'text-[#00ff88]' : 'text-[#ff4757]'
}

const historyRecordSummary = computed(() => {
  const data = historyRecordData.value
  return {
    platform: '-',
    gameName: '-',
    totalBets: data.reduce((sum, item) => sum + item.betCount, 0),
    totalBetAmount: data.reduce((sum, item) => sum + item.betAmount, 0),
    totalValidBet: data.reduce((sum, item) => sum + item.validBetAmount, 0),
    rebate: data.reduce((sum, item) => sum + item.rebate, 0),
    winlose: data.reduce((sum, item) => sum + item.winlose, 0),
  }
})

const formatDateTime = (dateStr: string) => {
  const date = new Date(dateStr)
  return date.toLocaleString('zh-TW', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

// 組件掛載時初始化
onMounted(async () => {
  await fetchPlatforms()
  await fetchBettingRecords()
})
</script>

<style scoped>
.trans-tab {
  background-image: url('/src/assets/images/noti-tab.png');
  width: 135px;
  height: 50px;
}

.trans-tab-active {
  background-image: url('/src/assets/images/noti-tab-active.png');
  width: 135px;
  height: 58px;
  margin-bottom: -4px;
}

.quick-search-btn {
  background-image: url('/src/assets/images/quick-search-btn.png');
  width: 80px;
  height: 32px;
  background-size: contain;
}

.quick-search-btn-active {
  background-image: url('/src/assets/images/quick-search-btn-active.png');
  width: 80px;
  height: 36px;
  background-size: contain;
}

.submit-btn {
  background-image: url('/src/assets/images/submit-btn.png');
  width: 120px;
  height: 48px;
  background-size: contain;
}

.trans-table-container {
  overflow: hidden;
}

.trans-table {
  width: 100%;
}

.table-header {
  background: #222d3f;
  border: 1px solid;
  border-image: linear-gradient(0deg, #2f4577, #9e9e9e) 1 1;
}

.table-header .table-row {
  display: flex;
  align-items: center;
  padding: 10px 0;
  font-weight: 400;
  color: #fff;
}

.table-body .table-row {
  display: flex;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid #4c4c4c;
  color: #b0b0b0;
  transition: background-color 0.2s;
}

.table-body .table-row:hover {
  background-color: rgba(255, 255, 255, 0.05);
}

.table-body .table-row:last-child {
  border-bottom: none;
}

.table-summary {
  background: #222d3f;
  border: 1px solid;
  border-image: linear-gradient(0deg, #2f4577, #9e9e9e) 1 1;
}

.table-summary .table-row {
  display: flex;
  align-items: center;
  padding: 10px 0;
  font-weight: 600;
  color: #fff;
}

.table-cell {
  flex: 1;
  padding: 0 16px;
  text-align: center;
}

.table-cell:first-child {
  padding-left: 24px;
}

.table-cell:last-child {
  padding-right: 24px;
}

/* 白色日曆圖標樣式 - 使用自定義SVG */
input[type='datetime-local'].date-input-white {
  color-scheme: dark !important;
  position: relative !important;
}

/* 使用自定義白色日曆SVG圖標 */
input[type='datetime-local'].date-input-white::-webkit-calendar-picker-indicator {
  background: none !important;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%23ffffff' viewBox='0 0 16 16'%3e%3cpath d='M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z'/%3e%3c/svg%3e") !important;
  width: 16px !important;
  height: 16px !important;
  cursor: pointer !important;
  opacity: 1 !important;
  border: none !important;
  outline: none !important;
  background-size: 16px 16px !important;
  background-repeat: no-repeat !important;
  background-position: center !important;
  filter: none !important;
  margin-left: 4px !important;
}

input[type='datetime-local'].date-input-white::-webkit-inner-spin-button {
  display: none !important;
}

input[type='datetime-local'].date-input-white::-webkit-clear-button {
  display: none !important;
}

/* Firefox 支援 */
input[type='datetime-local'].date-input-white::-moz-calendar-picker-indicator {
  background: none !important;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%23ffffff' viewBox='0 0 16 16'%3e%3cpath d='M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z'/%3e%3c/svg%3e") !important;
  width: 16px !important;
  height: 16px !important;
  cursor: pointer !important;
  opacity: 1 !important;
  border: none !important;
  background-size: 16px 16px !important;
  background-repeat: no-repeat !important;
  background-position: center !important;
}

/* 隱藏滾動條樣式 */
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}

/* 手機版卡片樣式 */
.game-record-card {
  background: rgba(34, 45, 63, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 16px;
  backdrop-filter: blur(10px);
  transition: all 0.2s ease;
}

.game-record-card:hover {
  background: rgba(34, 45, 63, 0.9);
  border-color: rgba(255, 162, 0, 0.3);
  transform: translateY(-2px);
}
</style>
