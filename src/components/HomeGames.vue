<template>
  <div class="p-3 md:p-5 px-4 relative">
    <div
      class="md:w-[1280px] w-full md:h-[70px] h-auto rounded-[88px] md:rounded-[88px] mx-auto category-container relative">
      <div ref="categoryScrollContainer"
        class="w-full rounded-[88px] md:rounded-[88px] flex items-center justify-around md:justify-around justify-start px-0 pr-8 md:px-10 px-2 py-0 flex-wrap md:flex-wrap h-full md:h-full overflow-x-auto md:overflow-x-visible gap-1 md:gap-0 scroll-smooth scrollbar-hide pt-1 md:pt-0">
        <div v-for="category in displayCategories" :key="category.id" :class="[
          'category-item flex items-center justify-center cursor-pointer transition-all duration-300 rounded-[36px] md:rounded-[36px] min-w-[40px] md:min-w-[40px] md:gap-2 gap-1 md:w-[150px] w-[90px] md:h-[63px] h-[36px] relative flex-shrink-0 mt-0 md:mt-1',
          {
            active: activeCategory === category.id,
            '': activeCategory !== category.id,
          },
        ]" @click="setActiveCategory(category.id)">
          <div v-if="activeCategory === category.id" class="w-full h-full flex items-center justify-center gap-2">
            <img :src="category.activeIcon" :alt="category.name" class="w-5 h-5 md:w-5 md:h-5 object-contain" />
            <span
              class="text-md md:text-md text-sm font-semibold bg-gradient-to-b from-[#F9B055] to-[#FCE6B8] bg-clip-text text-transparent whitespace-nowrap">{{
                category.name }}</span>
          </div>
          <div v-else class="w-full h-full flex items-center justify-center gap-2">
            <img :src="category.icon" :alt="category.name" class="w-5 h-5 md:w-5 md:h-5 object-contain" />
            <span class="text-md md:text-md text-sm text-[#93571F] font-normal whitespace-nowrap mt-1 md:mt-0">{{
              category.name }}</span>
          </div>
        </div>
      </div>
      <!-- 手機版滾動箭頭 - Category -->
      <button v-if="showCategoryScrollArrow"
        class="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-transparent hover:bg-gray-100/20 flex items-center justify-center transition-all duration-300 md:hidden z-10"
        @click="scrollCategory">
        <svg class="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M6.41 7.41L7.83 6l6 6-6 6-1.42-1.41L11.17 12z" />
          <path d="M11.41 7.41L12.83 6l6 6-6 6-1.42-1.41L16.17 12z" />
        </svg>
      </button>
    </div>

    <!-- Game Filter Section - 只在非真人和體育時顯示 -->
    <div v-if="activeCategory !== 'live' && activeCategory !== 'sports'"
      class="w-full md:h-[64px] h-[40px] md:mt-5 mt-3 relative game-filter-container max-w-[1280px] mx-auto">
      <div ref="filterScrollContainer"
        class="w-full h-full flex items-center justify-start md:justify-center md:gap-4 gap-2 md:px-4 px-2 overflow-x-auto scroll-smooth">
        <div v-for="filter in gameFilters" :key="filter.id" :class="[
          'flex-shrink-0 cursor-pointer transition-all duration-300 flex items-center justify-center md:w-[80px] min-w-[60px] px-1 md:h-[40px] h-[32px] rounded-[28px] md:rounded-[28px] filter-btn',
          {
            'filter-btn-active': activeGameFilter === filter.id,
            '': activeGameFilter !== filter.id,
          },
        ]" @click="setActiveGameFilter(filter.id)">
          <div v-if="activeGameFilter === filter.id" class="w-full h-full flex items-center justify-center">
            <span class="text-black font-semibold text-md md:text-md text-xs whitespace-nowrap">{{
              filter.name
            }}</span>
          </div>
          <span v-else class="text-[#8D6423] font-semibold text-md md:text-md text-xs whitespace-nowrap">{{ filter.name
          }}</span>
        </div>
      </div>
      <!-- 手機版滾動箭頭 - Game Filter -->
      <button v-if="showFilterScrollArrow"
        class="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-transparent hover:bg-gray-100/20 flex items-center justify-center transition-all duration-300 md:hidden z-10"
        @click="scrollFilter">
        <svg class="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M6.41 7.41L7.83 6l6 6-6 6-1.42-1.41L11.17 12z" />
          <path d="M11.41 7.41L12.83 6l6 6-6 6-1.42-1.41L16.17 12z" />
        </svg>
      </button>
    </div>

    <!-- Game Cards Section -->
    <div v-if="activeCategory !== 'live' && activeCategory !== 'sports'"
      class="mt-8 md:mt-8 max-w-[1280px] mx-auto px-0 md:px-0">
      <div class="grid grid-cols-2 gap-2 md:gap-8 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        <div v-for="game in filteredGames" :key="game.id"
          class="relative w-full md:w-[200px] h-[44.5vw] md:h-[250px] p-[6px] md:p-[10px] cursor-pointer transition-all duration-300 game-card rounded-[30px]"
          :class="{ 'pointer-events-none opacity-70': gameLoading === game.id }" @click="enterGame(game)">
          <!-- <div class="game-card-type">
            <div class="button">進入遊戲</div>
          </div> -->
          <!-- Inner container with white background -->
          <div
            class="w-full h-[44.5vw] md:h-[200px] bg-white rounded-[15px] md:rounded-[15px] rounded-[8px] relative"
          >
            <!-- Game image -->
            <img :src="game.game_code === 'kpoker'
              ? '/images/games/lobby/kpoker.jpeg'
              : game.id === 'entrance'
                ? `/images/fav_imgs/${activeGameFilter}.png`
                : `/images/games/${game.game_code}/cn/${game.id}.png`
              " :alt="game.name"
              class="game-card-image w-full h-full object-cover rounded-[10px] md:rounded-[10px] scale-[1.01]" />
            <!-- <div>{{ game.name }}</div> -->

            <!-- Loading overlay -->
            <div v-if="gameLoading === game.id"
              class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-[10px] md:rounded-[10px] z-20">
              <div class="flex flex-col items-center space-y-2">
                <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-[#F9B055]"></div>
                <span class="text-white text-xs font-medium">載入中...</span>
              </div>
            </div>

            <!-- Hot/New icon overlay -->
            <div class="absolute -top-2 md:-top-3 -left-1 md:-left-2 z-10">
              <!-- <img v-if="game.isHot" :src="hotIcon" alt="Hot" class="w-6 h-5 md:w-9 md:h-8" /> -->
              <img v-if="game.isNew" :src="newIcon" alt="New" class="w-6 h-5 md:w-9 md:h-8" />
              <img v-else-if="game.isSuggest" :src="suggestIcon" alt="Suggest" class="w-6 h-5 md:w-9 md:h-8" />
            </div>

            <!-- 最愛按鈕 -->
            <div class="absolute -top-2 md:-top-3 -right-1 md:-right-2 z-10">
              <button :class="[
                'w-6 h-6 md:w-8 md:h-8 flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110',
                favoriteLoading === `${game.game_code}_${game.GameID || 'lobby'}`
                  ? 'opacity-50 cursor-not-allowed'
                  : 'cursor-pointer',
              ]" :disabled="favoriteLoading === `${game.game_code}_${game.GameID || 'lobby'}`"
                @click="toggleFavorite(game, $event)">
                <img :src="(game.is_favorite !== undefined ? game.is_favorite : game.isFavorite)
                  ? likedBtn
                  : likeBtn
                  " :alt="(game.is_favorite !== undefined ? game.is_favorite : game.isFavorite)
                    ? '已加入最愛'
                    : '加入最愛'
                    " class="w-full h-full object-contain" />
              </button>
            </div>
          </div>
          <p class="text-center text-[20px] md:text-md font-semibold text-[#f9b055] truncate">
            {{ game.name }}
          </p>
        </div>
      </div>
    </div>

    <!-- 真人遊戲區塊 - 顯示在原本 filteredGames 的位置 -->
    <div v-if="activeCategory === 'live'" class="mt-8 md:mt-8 max-w-[1280px] mx-auto md:px-0">
      <div
        class="relative overflow-hidden game-cards-container rounded-[28px] ml-[-16px] w-[calc(100%+32px)] md:ml-auto md:w-full">
        <!-- 頂部裝飾線 -->
        <div class="w-full h-1 bg-[#F9B055] mt-1"></div>

        <div class="py-8 md:py-8 py-4 px-6 md:px-6 px-3">
          <h2 class="md:text-2xl text-xl font-bold text-gray-800 mb-6 md:mb-6 text-center">
            真人遊戲
          </h2>
          <div class="  grid grid-cols-3 gap-2 md:gap-8 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">

            <div v-for="(game, index) in liveGames" :key="index"
              class=" relative w-full md:w-[200px] h-[28.5vw] md:h-[200px] cursor-pointer transition-all duration-300"
              :class="{ 'pointer-events-none opacity-70': gameLoading === game.id }" @click="enterDropdownGame(game)">

              <!-- Inner container with white background -->
              <div
                class="live-game-card w-full h-full bg-white rounded-[15px] md:rounded-[15px] rounded-[8px] relative">
                <!-- <div class="game-card-type">
                  <div class="button">進入遊戲</div>
                </div> -->
                <!-- Game image -->
                <img :src="game.backgroundImage" :alt="game.name"
                  class="w-full h-full object-cover rounded-[10px] md:rounded-[10px] rounded-[6px]" />

                <!-- Loading overlay -->
                <div v-if="gameLoading === game.id"
                  class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-[10px] md:rounded-[10px] rounded-[6px] z-20">
                  <div class="flex flex-col items-center space-y-2">
                    <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-[#F9B055]"></div>
                    <span class="text-white text-xs font-medium">載入中...</span>
                  </div>
                </div>

                <!-- 最愛按鈕 -->
                <div class="absolute -top-2 md:-top-3 -right-1 md:-right-2 z-10">
                  <button :class="[
                    'w-6 h-6 md:w-8 md:h-8 flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110',
                    favoriteLoading === `${game.gameCode}_lobby`
                      ? 'opacity-50 cursor-not-allowed'
                      : 'cursor-pointer',
                  ]" :disabled="favoriteLoading === `${game.gameCode}_lobby`"
                    @click="toggleFavoriteDropdown(game, $event)">
                    <img :src="(game.is_favorite !== undefined ? game.is_favorite : game.isFavorite)
                      ? likedBtn
                      : likeBtn
                      " :alt="(game.is_favorite !== undefined ? game.is_favorite : game.isFavorite)
                        ? '已加入最愛'
                        : '加入最愛'
                        " class="w-full h-full object-contain" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 體育遊戲區塊 - 顯示在原本 filteredGames 的位置 -->
    <div v-if="activeCategory === 'sports'" class="mt-8 md:mt-8 max-w-[1280px] mx-auto md:px-0">
      <div
        class="relative overflow-hidden game-cards-container rounded-[28px] ml-[-16px] w-[calc(100%+32px)] md:ml-auto md:w-full">
        <!-- 頂部裝飾線 -->
        <div class="w-full h-1 bg-[#F9B055] mt-1"></div>

        <div class="py-8 md:py-8 py-4 px-6 md:px-6 px-3">
          <h2 class="text-2xl md:text-2xl text-xl font-bold text-gray-800 mb-6 md:mb-6 mb-4 text-center">
            體育遊戲
          </h2>
          <div class="grid grid-cols-3 gap-2 md:gap-8 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            <div v-for="(game, index) in sportsGames" :key="index"
              class="relative w-full md:w-[200px] h-[28.5vw] md:h-[200px] bg-white cursor-pointer transition-all duration-300"
              :class="{ 'pointer-events-none opacity-70': gameLoading === game.id }" @click="enterDropdownGame(game)">
              <!-- Inner container with white background -->
              <div
                class="sports-game-card w-full h-full bg-white rounded-[15px] md:rounded-[15px] rounded-[8px] relative">
                <!-- <div class="game-card-type">
                  <div class="button">進入遊戲</div>
                </div> -->
                <!-- Game image -->
                <img :src="game.backgroundImage" :alt="game.name"
                  class="w-full h-full object-cover rounded-[10px] md:rounded-[10px] rounded-[6px]" />

                <!-- Loading overlay -->
                <div v-if="gameLoading === game.id"
                  class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-[10px] md:rounded-[10px] rounded-[6px] z-20">
                  <div class="flex flex-col items-center space-y-2">
                    <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-[#F9B055]"></div>
                    <span class="text-white text-xs font-medium">載入中...</span>
                  </div>
                </div>

                <!-- 最愛按鈕 -->
                <div class="absolute -top-2 md:-top-3 -right-1 md:-right-2 z-10">
                  <button :class="[
                    'w-6 h-6 md:w-8 md:h-8 flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110',
                    favoriteLoading === `${game.gameCode}_lobby`
                      ? 'opacity-50 cursor-not-allowed'
                      : 'cursor-pointer',
                  ]" :disabled="favoriteLoading === `${game.gameCode}_lobby`"
                    @click="toggleFavoriteDropdown(game, $event)">
                    <img :src="(game.is_favorite !== undefined ? game.is_favorite : game.isFavorite)
                      ? likedBtn
                      : likeBtn
                      " :alt="(game.is_favorite !== undefined ? game.is_favorite : game.isFavorite)
                        ? '已加入最愛'
                        : '加入最愛'
                        " class="w-full h-full object-contain" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 進入遊戲前轉帳彈窗（參考錢包中心） -->
    <div v-if="showGameEntryModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[1100]"
      @click.self="closeGameEntryModal">
      <div class="bg-[rgba(22,33,62,.95)] rounded-lg p-6 max-w-md w-full mx-4 border border-[#374151]" @click.stop>
        <h3 class="text-[#F9B055] text-lg font-bold mb-4 text-center">進入遊戲</h3>
        <p class="text-[#b2b7c9] text-sm mb-4 text-center">
          {{ gameEntryPlatformName }} · 請確認餘額或轉點後進入
        </p>

        <!-- 中心錢包餘額 -->
        <div class="flex justify-between items-center py-2 border-b border-[#374151]">
          <span class="text-[#999] text-sm">中心錢包餘額</span>
          <span class="text-white font-medium">TWD {{ formatMoney(centerWalletBalanceForEntry) }}</span>
        </div>

        <!-- 該三方遊戲餘額 -->
        <div class="flex justify-between items-center py-2 border-b border-[#374151]">
          <span class="text-[#999] text-sm">{{ gameEntryPlatformName }} 餘額</span>
          <span v-if="gameEntryBalanceLoading" class="text-[#999] text-sm">讀取中...</span>
          <span v-else class="text-white font-medium">TWD {{ (gameEntryThirdBalance / 10).toFixed(2) }}</span>
        </div>

        <!-- 轉出來源選單 -->
        <div class="py-3">
          <label class="block text-[#999] text-sm mb-2">轉出來源</label>
          <CustomSelect
            v-model="gameEntryTransferSource"
            :options="gameEntryTransferSourceOptions"
            placeholder="選擇轉出來源"
          />
        </div>

        <!-- 轉點金額 -->
        <div class="py-3">
          <div class="flex items-center justify-between mb-2">
            <label class="text-[#999] text-sm">轉點金額</label>
            <span class="text-[#777] text-xs">可用：TWD {{ maxTransferableLabel }}</span>
          </div>
          <div class="flex flex-wrap gap-2 mb-3">
            <button
              v-for="value in quickTransferAmounts"
              :key="value"
              type="button"
              class="px-3 py-2 bg-[#374151] text-white text-xs rounded-lg font-medium hover:bg-[#4b5563] transition-colors"
              @click="handleQuickAmount(value)"
            >
              +{{ value }}
            </button>
            <button
              type="button"
              class="px-3 py-2 bg-[#d4af37] text-black text-xs rounded-lg font-medium hover:bg-[#f0c040] transition-colors"
              @click="handleQuickAmount('max')"
            >
              全部
            </button>
          </div>
          <input
            v-model.number="gameEntryTransferAmount"
            type="number"
            step="0.01"
            min="0"
            placeholder="請輸入轉點金額"
            class="w-full px-4 py-3 bg-[#1a1a2e] border border-[#374151] rounded-lg text-white text-sm placeholder-[#666] focus:border-[#F9B055] focus:outline-none"
          />
        </div>

        <div class="flex gap-3 mt-4 flex-wrap">
          <button
            type="button"
            :disabled="maxTransferable === 0"
            @click="handleOneClickRetrieve"
            class="flex-1 px-4 py-2.5 bg-[#374151] text-white rounded-lg hover:bg-[#4b5563] transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            一鍵取回
          </button>
          <button
            type="button"
            @click="closeGameEntryModal"
            class="flex-1 px-4 py-2.5 bg-[#374151] text-white rounded-lg hover:bg-[#4b5563] transition-colors text-sm font-medium"
          >
            取消
          </button>
          <button
            type="button"
            :disabled="gameEntrySubmitting"
            @click="confirmGameEntry"
            class="flex-1 px-4 py-2.5 bg-[#d4af37] text-black rounded-lg hover:bg-[#f0c040] transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ gameEntrySubmitting ? '處理中...' : '進入遊戲' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue'
import {
  getThirdPartyGames,
  userLoginThirdGame,
  userFavoriteThirdGameManage,
  getUserPlayerThirdGame,
  userIncBalanceThirdGame,
  userDecBalanceThirdGame,
  getUserFind,
  type GameMenu,
  type GameProvider,
  type GameItem,
} from '@/lib/frontend_api'
import { useUserStore } from '@/stores/user'
import { useThirdPartyWalletStore } from '@/stores/thirdPartyWallet'
import CustomSelect from '@/components/CustomSelect.vue'
import { formatMoney } from '@/lib/utils'
import categoryHot from '@/assets/images/category_hot.png'
import category7 from '@/assets/images/category_7.png'
import categorySport from '@/assets/images/category_sport.png'
import categoryReal from '@/assets/images/category_real.png'
import categoryTicket from '@/assets/images/category_ticket.png'
import categoryPoke from '@/assets/images/category_poke.png'
import categoryFish from '@/assets/images/category_fish.png'
import categoryHotActive from '@/assets/images/category_hot_active.png'
import category7Active from '@/assets/images/category_7_active.png'
import categorySportActive from '@/assets/images/category_sport_active.png'
import categoryRealActive from '@/assets/images/category_real_active.png'
import categoryTicketActive from '@/assets/images/category_ticket_active.png'
import categoryPokeActive from '@/assets/images/category_poke_active.png'
import categoryFishActive from '@/assets/images/category_fish_active.png'
import categoryFav from '@/assets/images/category_fav.png'
import categoryFavActive from '@/assets/images/category_fav_active.png'
// import game1 from '@/assets/images/game-1.png'
// import game2 from '@/assets/images/game-2.png'
// import game3 from '@/assets/images/game-3.png'
// import game4 from '@/assets/images/game-4.png'
// import game5 from '@/assets/images/game-5.png'
// import game6 from '@/assets/images/game-6.png'
// import game7 from '@/assets/images/game-7.png'
// import game8 from '@/assets/images/game-8.png'
// import game9 from '@/assets/images/game-9.png'
// import game10 from '@/assets/images/game-10.png'
// import game11 from '@/assets/images/game-11.png'
// import game12 from '@/assets/images/game-12.png'

// import hotIcon from '@/assets/images/hot_icon.png'
import newIcon from '@/assets/images/new_icon.png'
import suggestIcon from '@/assets/images/suggest_icon.png'
import likeBtn from '@/assets/images/like-btn.png'
import likedBtn from '@/assets/images/liked-btn.png'

import { push } from 'notivue'

interface Category {
  id: string
  name: string
  icon: string
  activeIcon: string
  apiKey?: 'S' | 'C' | 'B' | 'L' | 'P' | 'F' | 'FAV' | 'H' // 對應到新的資料結構
}

interface GameFilter {
  id: string
  name: string
}

interface Game {
  id: string
  name: string
  image: string
  isHot?: boolean
  isNew?: boolean
  isSuggest?: boolean
  is_favorite?: boolean // 新增：從 API 來的 is_favorite 欄位
  game_code?: string
  GameID?: string
  Company?: string
  isLobby?: boolean // 標記是否為遊戲大廳
  isFavorite?: boolean // 標記是否為最愛遊戲（用於本地狀態管理）
}

interface DropdownGame {
  id: string
  name: string
  backgroundImage: string
  logo: string
  gameCode?: string
  url?: string
  is_favorite?: boolean // 新增：從 API 來的 is_favorite 欄位
  isFavorite?: boolean // 標記是否為最愛遊戲（用於本地狀態管理）
}

const userStore = useUserStore()
const thirdPartyWalletStore = useThirdPartyWalletStore()

const activeCategory = ref('fav')
const activeGameFilter = ref('')
const gameMenuData = ref<GameMenu | null>(null)
const loading = ref(false)

// 進入遊戲前轉帳彈窗（參考錢包中心）
const showGameEntryModal = ref(false)
const pendingGameEntry = ref<{
  gameCode: string
  gameId?: string
  isLobby: boolean
  platformName: string
} | null>(null)
const gameEntryThirdBalance = ref(0)
const gameEntryBalanceLoading = ref(false)
const gameEntryTransferAmount = ref<number | string>('')
const gameEntryTransferSource = ref('center')
const entrySourceBalances = ref<Record<string, number>>({})
const entrySourceBalanceLoading = ref<Record<string, boolean>>({})
let entryBalancePrefetchController = { cancelled: false }

const cancelEntryBalancePrefetch = () => {
  entryBalancePrefetchController.cancelled = true
}

const createEntryBalancePrefetchController = () => {
  entryBalancePrefetchController = { cancelled: false }
  return entryBalancePrefetchController
}
const quickTransferAmounts = [500, 1000, 5000, 10000]
const gameEntrySubmitting = ref(false)

const centerWalletNumericBalance = computed(() => Number(userStore.userData?.gold ?? 0) / 1000)

const setEntrySourceBalance = (company: string, balance: number) => {
  entrySourceBalances.value = {
    ...entrySourceBalances.value,
    [company]: balance,
  }
}

const setEntrySourceLoading = (company: string, loading: boolean) => {
  entrySourceBalanceLoading.value = {
    ...entrySourceBalanceLoading.value,
    [company]: loading,
  }
}

const formatEntrySourceLabel = (value: string, baseLabel: string) => {
  if (value === 'center') {
    return baseLabel
  }

  const isLoading = entrySourceBalanceLoading.value[value]
  const balance = entrySourceBalances.value[value]
  const balanceLabel = isLoading
    ? '加載中'
    : balance !== undefined
    ? balance.toFixed(2)
    : '未加載'

  return `${baseLabel}（餘額: ${balanceLabel}）`
}

const gameEntryTransferSourceOptions = computed(() => {
  const options = [{ value: 'center', label: formatEntrySourceLabel('center', '中心錢包') }]
  if (!gameMenuData.value) return options

  const targetGameCode = pendingGameEntry.value?.gameCode
  const seen = new Set<string>()

  Object.values(gameMenuData.value).forEach((categoryProviders) => {
    Object.values(categoryProviders as Record<string, GameProvider>).forEach((provider) => {
      if (!provider.game_code) return
      if (provider.game_code === targetGameCode) return
      if (seen.has(provider.game_code)) return
      seen.add(provider.game_code)
      options.push({
        value: provider.game_code,
        label: formatEntrySourceLabel(provider.game_code, provider.name),
      })
    })
  })

  return options
})

const maxTransferable = computed(() => {
  if (gameEntryTransferSource.value === 'center') {
    return Math.max(centerWalletNumericBalance.value, 0)
  }
  return Math.max(entrySourceBalances.value[gameEntryTransferSource.value] ?? 0, 0)
})

const maxTransferableLabel = computed(() => maxTransferable.value.toFixed(2))

const centerWalletBalanceForEntry = computed(() => {
  return String(userStore.userData?.gold ?? 0)
})

const gameEntryPlatformName = computed(() => {
  return pendingGameEntry.value?.platformName ?? '該平台'
})

// 滾動相關
const categoryScrollContainer = ref<HTMLElement | null>(null)
const filterScrollContainer = ref<HTMLElement | null>(null)
const showCategoryScrollArrow = ref(false)
const showFilterScrollArrow = ref(false)

// 遊戲圖片映射
// const gameImageMap: Record<string, string> = {
//   'game-1': game1,
//   'game-2': game2,
//   'game-3': game3,
//   'game-4': game4,
//   'game-5': game5,
//   'game-6': game6,
//   'game-7': game7,
//   'game-8': game8,
//   'game-9': game9,
//   'game-10': game10,
//   'game-11': game11,
//   'game-12': game12,
// }

// const gameImages = Object.values(gameImageMap)

const categories: Category[] = [
  { id: 'fav', name: '最愛', icon: categoryFav, activeIcon: categoryFavActive, apiKey: 'FAV' },
  { id: 'hot', name: '熱門', icon: categoryHot, activeIcon: categoryHotActive, apiKey: 'H' },
  { id: 'electronic', name: '電子', icon: category7, activeIcon: category7Active, apiKey: 'S' },
  { id: 'live', name: '真人', icon: categoryReal, activeIcon: categoryRealActive, apiKey: 'C' },
  { id: 'sports', name: '體育', icon: categorySport, activeIcon: categorySportActive, apiKey: 'B' },
  {
    id: 'lottery',
    name: '彩票',
    icon: categoryTicket,
    activeIcon: categoryTicketActive,
    apiKey: 'L',
  },
  // { id: 'poker', name: '棋牌', icon: categoryPoke, activeIcon: categoryPokeActive, apiKey: 'P' },
  { id: 'fishing', name: '捕魚', icon: categoryFish, activeIcon: categoryFishActive, apiKey: 'F' },
]

// 檢查 third_game_get 的 FAV 是否有任何最愛遊戲（有 is_favorite 的遊戲）
const hasFavoriteGames = computed(() => {
  const fav = gameMenuData.value?.FAV
  if (!fav) return false
  const totalGames = Object.values(fav).reduce((sum, p) => sum + (p.games?.length ?? 0), 0)
  return totalGames > 0
})

// 首頁分類：若沒有任何最愛遊戲則不顯示「最愛」，改顯示「熱門」
const displayCategories = computed(() => {
  if (hasFavoriteGames.value) return categories
  return categories.filter((cat) => cat.id !== 'fav')
})

// 計算動態遊戲篩選器
const gameFilters = computed(() => {
  const filters: GameFilter[] = []

  if (!gameMenuData.value) return filters

  const providers = new Set<string>()

  if (activeCategory.value === 'all') {
    // 如果是全部分類，顯示所有遊戲提供商
    Object.values(gameMenuData.value).forEach((categoryProviders) => {
      Object.values(categoryProviders).forEach((provider: GameProvider) => {
        providers.add(provider.game_code)
      })
    })
  } else {
    // 根據特定分類顯示對應的遊戲提供商
    const selectedCategory = categories.find((cat) => cat.id === activeCategory.value)
    if (selectedCategory?.apiKey && gameMenuData.value[selectedCategory.apiKey]) {
      const categoryData = gameMenuData.value[selectedCategory.apiKey]
      if (categoryData) {
        Object.values(categoryData).forEach((provider) => {
          providers.add(provider.game_code)
        })
      }
    }
  }

  // 將提供商轉換為篩選器
  providers.forEach((providerCode) => {
    const provider = Object.values(gameMenuData.value!)
      .flatMap((categoryProviders) => Object.values(categoryProviders))
      .find((p: GameProvider) => p.game_code === providerCode)

    if (provider) {
      filters.push({
        id: provider.game_code,
        name: provider.name,
      })
    }
  })

  return filters
})

// const getGameImage = (gameId: string): string => {
//   // 如果 gameImageMap 中有對應圖片，使用它；否則隨機選擇一張
//   return gameImageMap[gameId] || gameImages[Math.floor(Math.random() * gameImages.length)]
// }

// 遊戲狀態緩存，確保重新獲取數據後狀態保持一致
const gameStatusCache = ref<Map<string, { isHot?: boolean; isNew?: boolean; isSuggest?: boolean }>>(
  new Map(),
)

// 依 game_code 取得平台顯示名稱
const getPlatformNameByGameCode = (gameCode: string): string => {
  const menu = gameMenuData.value
  if (!menu) return gameCode
  for (const categoryProviders of Object.values(menu)) {
    for (const provider of Object.values(categoryProviders as Record<string, GameProvider>)) {
      if (provider.game_code === gameCode) return provider.name
    }
  }
  return gameCode
}

// 進入遊戲前彈窗：開啟並取得該三方餘額
const openGameEntryModal = async (gameCode: string, gameId?: string, isLobby?: boolean) => {
  const platformName = getPlatformNameByGameCode(gameCode)
  pendingGameEntry.value = { gameCode, gameId, isLobby: !!isLobby, platformName }
  showGameEntryModal.value = true
  gameEntryTransferAmount.value = ''
  gameEntryTransferSource.value = 'center'
  gameEntryThirdBalance.value = 0
  gameEntryBalanceLoading.value = true
  try {
    const response = await getUserPlayerThirdGame(gameCode)
  if (response.status === 0 && response.data?.player_info) {
    gameEntryThirdBalance.value = response.data.player_info.balance ?? 0
    setEntrySourceBalance(gameCode, (response.data.player_info.balance ?? 0) / 10)
  }
  } catch (e) {
    console.error('取得三方餘額失敗', e)
  } finally {
    gameEntryBalanceLoading.value = false
  }
}

const closeGameEntryModal = () => {
  showGameEntryModal.value = false
  pendingGameEntry.value = null
  gameEntryTransferAmount.value = ''
  gameEntryTransferSource.value = 'center'
  cancelEntryBalancePrefetch()
}

const loadEntrySourceBalance = async (
  company: string,
  controller?: { cancelled: boolean },
) => {
  const token = controller ?? { cancelled: false }
  if (!company || company === 'center' || token.cancelled) return
  if (entrySourceBalanceLoading.value[company]) return

  setEntrySourceLoading(company, true)

  try {
    const response = await getUserPlayerThirdGame(company)
    if (token.cancelled) return
    if (response.status === 0 && response.data?.player_info) {
      setEntrySourceBalance(company, (response.data.player_info.balance ?? 0) / 10)
    } else {
      setEntrySourceBalance(company, 0)
    }
  } catch (error) {
    console.error('取得平台餘額失敗:', error)
    if (!token.cancelled) {
      setEntrySourceBalance(company, 0)
    }
  } finally {
    setEntrySourceLoading(company, false)
  }
}

const prefetchEntrySourceBalances = async () => {
  const controller = createEntryBalancePrefetchController()
  for (const option of gameEntryTransferSourceOptions.value) {
    if (controller.cancelled) break
    if (!option.value || option.value === 'center') continue
    await loadEntrySourceBalance(option.value, controller)
  }
}

watch(
  () => gameEntryTransferSource.value,
  (source) => {
    if (source && source !== 'center') {
      loadEntrySourceBalance(source)
    }
  },
)

watch(
  showGameEntryModal,
  (visible) => {
    if (visible) {
      void prefetchEntrySourceBalances()
    }
    if (!visible) {
      cancelEntryBalancePrefetch()
    }
  },
)

const handleQuickAmount = (value: number | 'max') => {
  const maxAmount = maxTransferable.value
  if (value === 'max') {
    if (maxAmount <= 0) return
    gameEntryTransferAmount.value = Number(maxAmount.toFixed(2))
    return
  }

  const current = Number(gameEntryTransferAmount.value) || 0
  const nextAmount = Math.min(current + value, maxAmount)
  gameEntryTransferAmount.value = Number(nextAmount.toFixed(2))
}

const handleOneClickRetrieve = async () => {
  if (gameEntrySubmitting.value) return
  const companiesWithBalance = Object.entries(entrySourceBalances.value)
    .filter(([company, balance]) => company !== 'center' && balance > 0)
    .map(([company]) => company)

  if (!companiesWithBalance.length) {
    push.warning('沒有可取回的餘額')
    return
  }

  gameEntrySubmitting.value = true
  const errors: string[] = []
  let totalRetrieved = 0

  try {
    for (const company of companiesWithBalance) {
      const balance = entrySourceBalances.value[company] ?? 0
      if (balance <= 0) continue

      const response = await userDecBalanceThirdGame(company, balance * 1000)
      if (response.status !== 0) {
        errors.push(`${company}: ${response.desc}`)
        continue
      }

      thirdPartyWalletStore.handleTransferFromThirdParty(company, balance)
      entrySourceBalances.value[company] = 0
      totalRetrieved += balance
    }

    if (totalRetrieved > 0) {
      push.success(`已將 ${totalRetrieved.toFixed(2)} 轉回中心錢包`)
    }

    if (errors.length) {
      push.error(`以下平台取回失敗：${errors.join('; ')}`)
    }

    await updateUserInfo()
  } catch (error) {
    console.error('一鍵取回失敗:', error)
    push.error('一鍵取回失敗，請稍後再試')
  } finally {
    gameEntrySubmitting.value = false
  }
}

const updateUserInfo = async () => {
  try {
    const response = await getUserFind()
    if (response.status === 0 && response.data) {
      userStore.updateUserDataFromFind(response.data)
    } else {
      console.error('獲取用戶資訊失敗:', response.desc)
    }
  } catch (error) {
    console.error('獲取用戶資訊失敗:', error)
  }
}

// 確認轉帳並進入遊戲（先轉帳再呼叫 user_login_third_game）
const confirmGameEntry = async () => {
  const entry = pendingGameEntry.value
  if (!entry) return

  const amount = Number(gameEntryTransferAmount.value) || 0
  if (amount > 0 && amount > maxTransferable.value) {
    push.error('轉點金額超過可用餘額')
    return
  }

  gameEntrySubmitting.value = true
  let newWindow: Window | null = null
  if (isMobile()) {
    newWindow = window.open('about:blank', '_blank')
    if (!newWindow) console.warn('彈出視窗被阻擋，將在當前視窗開啟遊戲')
  }

  try {
    if (amount > 0) {
      const scaledAmount = amount * 1000
      if (gameEntryTransferSource.value === 'center') {
        const response = await userIncBalanceThirdGame(entry.gameCode, scaledAmount)
        if (response.status !== 0) {
          push.error(response.desc || '轉點失敗')
          return
        }
        push.success('轉點成功')
        thirdPartyWalletStore.handleTransferToThirdParty(entry.gameCode, amount)
        entrySourceBalances.value[entry.gameCode] =
          (entrySourceBalances.value[entry.gameCode] ?? 0) + amount
      } else {
        const sourceCompany = gameEntryTransferSource.value
        const withdrawResponse = await userDecBalanceThirdGame(sourceCompany, scaledAmount)
        if (withdrawResponse.status !== 0) {
          push.error(withdrawResponse.desc || '轉點失敗')
          return
        }
        thirdPartyWalletStore.handleTransferFromThirdParty(sourceCompany, amount)
        entrySourceBalances.value[sourceCompany] = Math.max(
          (entrySourceBalances.value[sourceCompany] ?? 0) - amount,
          0,
        )

        const depositResponse = await userIncBalanceThirdGame(entry.gameCode, scaledAmount)
        if (depositResponse.status !== 0) {
          push.error(depositResponse.desc || '轉點失敗')
          thirdPartyWalletStore.handleTransferToThirdParty(sourceCompany, amount)
          entrySourceBalances.value[sourceCompany] =
            (entrySourceBalances.value[sourceCompany] ?? 0) + amount
          await updateUserInfo()
          return
        }
        push.success('轉點成功')
        thirdPartyWalletStore.handleTransferToThirdParty(entry.gameCode, amount)
        entrySourceBalances.value[entry.gameCode] =
          (entrySourceBalances.value[entry.gameCode] ?? 0) + amount
      }

      await updateUserInfo()
      await loadEntrySourceBalance(entry.gameCode)
    }

    const deviceType = isMobile() ? 'mobile' : 'pc'
    const response =
      entry.isLobby || !entry.gameId
        ? await userLoginThirdGame(entry.gameCode, undefined, deviceType)
        : await userLoginThirdGame(entry.gameCode, entry.gameId, deviceType)

    if (response.status === 0 && response.data?.game_url) {
      closeGameEntryModal()
      if (isMobile()) {
        if (newWindow && !newWindow.closed) {
          newWindow.location.href = response.data.game_url
        } else {
          window.location.href = response.data.game_url
        }
      } else {
        window.open(response.data.game_url, '_blank')
      }
    } else {
      push.error(response.desc || '進入遊戲失敗')
    }
  } catch (error) {
    console.error('進入遊戲API錯誤:', error)
    push.error('遊戲載入失敗，請檢查網路連線')
    if (newWindow && !newWindow.closed) newWindow.close()
  } finally {
    gameEntrySubmitting.value = false
    gameEntryTransferAmount.value = ''
  }
}

// 獲取或生成遊戲狀態標籤
const getGameStatus = (gameKey: string) => {
  if (!gameStatusCache.value.has(gameKey)) {
    const statuses = [
      { isHot: true },
      { isNew: true },
      { isSuggest: true },
      {}, // 沒有特殊狀態
    ]
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)]
    gameStatusCache.value.set(gameKey, randomStatus)
  }
  return gameStatusCache.value.get(gameKey) || {}
}

// 將 API 遊戲資料轉換為顯示格式
const convertApiGameToDisplayGame = (apiGame: GameItem, gameCode: string): Game => {
  const gameKey = `${gameCode}_${apiGame.GameID}`
  return {
    id: apiGame.GameID,
    name: apiGame.CName,
    image: '',
    game_code: gameCode,
    GameID: apiGame.GameID,
    Company: apiGame.Company,
    isLobby: false,
    is_favorite: apiGame.is_favorite, // 使用 API 提供的 is_favorite 欄位
    isFavorite: apiGame.is_favorite || favoriteGames.value.has(gameKey), // 優先使用 API 資料，備用本地狀態
    ...getGameStatus(gameKey),
  }
}

// 計算過濾後的遊戲列表
const filteredGames = computed(() => {
  if (!gameMenuData.value) return []

  let games: Game[] = []

  if (activeCategory.value === 'all') {
    // 顯示所有遊戲
    Object.values(gameMenuData.value).forEach((categoryProviders) => {
      Object.values(categoryProviders).forEach((provider: GameProvider) => {
        // 現在所有分類都顯示 games，不再檢查 games.length
        games.push(
          ...provider.games.map((game) => convertApiGameToDisplayGame(game, provider.game_code)),
        )
      })
    })
  } else {
    // 根據分類顯示遊戲
    const selectedCategory = categories.find((cat) => cat.id === activeCategory.value)
    if (selectedCategory?.apiKey && gameMenuData.value[selectedCategory.apiKey]) {
      const categoryData = gameMenuData.value[selectedCategory.apiKey]
      if (categoryData) {
        Object.values(categoryData).forEach((provider) => {
          // 現在所有分類都顯示 games，不再檢查 games.length
          games.push(
            ...provider.games.map((game) => convertApiGameToDisplayGame(game, provider.game_code)),
          )
        })
      }
    }
  }

  // 根據遊戲篩選器過濾 - 移除對 "all" 的特殊處理
  if (activeGameFilter.value) {
    games = games.filter(
      (game) => game.game_code?.toLowerCase() === activeGameFilter.value.toLowerCase(),
    )
  }

  return games
})

console.log(filteredGames.value, 'filteredGames')

// 獲取第三方遊戲資料
const fetchThirdPartyGames = async () => {
  try {
    loading.value = true
    const response = await getThirdPartyGames()

    if (response.status === 0 && response.data?.gameMenu) {
      gameMenuData.value = response.data.gameMenu
    }
  } catch (error) {
    console.error('獲取第三方遊戲失敗:', error)
  } finally {
    loading.value = false
  }
}

// 當 third_game_get 沒有任何最愛遊戲時，預設顯示熱門
watch(
  hasFavoriteGames,
  (hasFav) => {
    if (!hasFav && activeCategory.value === 'fav') {
      activeCategory.value = 'hot'
    }
  },
  { immediate: true },
)

// 檢測是否為移動設備
const isMobile = () => {
  return (
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
    window.innerWidth <= 768
  )
}

// 顯示載入狀態
const gameLoading = ref<string | null>(null)

// 最愛遊戲狀態管理
const favoriteGames = ref<Set<string>>(new Set())
const favoriteLoading = ref<string | null>(null)

// 切換最愛狀態
const toggleFavorite = async (game: Game, event: Event) => {
  event.stopPropagation() // 阻止事件冒泡，避免觸發遊戲進入

  if (!game.game_code) {
    console.error('遊戲代碼不存在')
    return
  }

  const gameKey = `${game.game_code}_${game.GameID || 'lobby'}`
  // 優先使用 API 提供的 is_favorite 狀態，備用本地狀態
  const isCurrentlyFavorite =
    game.is_favorite !== undefined ? game.is_favorite : favoriteGames.value.has(gameKey)
  const action = isCurrentlyFavorite ? 'remove' : 'add'

  // 設置載入狀態
  favoriteLoading.value = gameKey

  try {
    const response = await userFavoriteThirdGameManage(action, game.game_code, game.GameID)

    if (response.status === 0) {
      if (action === 'add') {
        favoriteGames.value.add(gameKey)
      } else {
        favoriteGames.value.delete(gameKey)
      }
      // 觸發響應式更新
      game.isFavorite = action === 'add'
      game.is_favorite = action === 'add'

      // 重新獲取遊戲列表以更新最愛狀態
      await fetchThirdPartyGames()
    } else {
      console.error('最愛操作失敗:', response.desc)
      alert(`最愛操作失敗：${response.desc}`)
    }
  } catch (error) {
    console.error('最愛操作API錯誤:', error)
    alert('最愛操作失敗，請檢查網路連線')
  } finally {
    // 清除載入狀態
    favoriteLoading.value = null
  }
}

// 切換下拉菜單遊戲最愛狀態（真人遊戲和體育遊戲）
const toggleFavoriteDropdown = async (game: DropdownGame, event: Event) => {
  event.stopPropagation() // 阻止事件冒泡，避免觸發遊戲進入

  if (!game.gameCode) {
    console.error('遊戲代碼不存在')
    return
  }

  const gameKey = `${game.gameCode}_lobby`
  // 優先使用 API 提供的 is_favorite 狀態，備用本地狀態
  const isCurrentlyFavorite =
    game.is_favorite !== undefined ? game.is_favorite : favoriteGames.value.has(gameKey)
  const action = isCurrentlyFavorite ? 'remove' : 'add'

  // 設置載入狀態
  favoriteLoading.value = gameKey

  try {
    const response = await userFavoriteThirdGameManage(action, game.gameCode)

    if (response.status === 0) {
      if (action === 'add') {
        favoriteGames.value.add(gameKey)
      } else {
        favoriteGames.value.delete(gameKey)
      }
      // 觸發響應式更新
      game.isFavorite = action === 'add'
      game.is_favorite = action === 'add'

      // 重新獲取遊戲列表以更新最愛狀態
      await fetchThirdPartyGames()
    } else {
      console.error('最愛操作失敗:', response.desc)
      alert(`最愛操作失敗：${response.desc}`)
    }
  } catch (error) {
    console.error('最愛操作API錯誤:', error)
    alert('最愛操作失敗，請檢查網路連線')
  } finally {
    // 清除載入狀態
    favoriteLoading.value = null
  }
}

// 進入遊戲：先顯示轉帳彈窗，確認後再呼叫 user_login_third_game
const enterGame = async (game: Game) => {
  if (!game.game_code) {
    console.error('遊戲代碼不存在')
    return
  }
  await openGameEntryModal(game.game_code, game.GameID, game.isLobby)
}

// 真人遊戲數據
const liveGames = computed((): DropdownGame[] => {
  if (!gameMenuData.value?.C) return []

  const liveProviders = Object.values(gameMenuData.value.C)
  const games: DropdownGame[] = []

  liveProviders.forEach((provider: GameProvider) => {
    const gameKey = `${provider.game_code}_lobby`
    games.push({
      id: provider.game_code,
      name: provider.name,
      backgroundImage: '/images/game_imgs/C/bg/' + provider.game_code + '.png',
      logo: '/images/game_imgs/C/logo/' + provider.game_code + '.png',
      gameCode: provider.game_code,
      is_favorite: provider.is_favorite, // 使用 API 提供的 is_favorite 欄位
      isFavorite: provider.is_favorite || favoriteGames.value.has(gameKey), // 優先使用 API 資料，備用本地狀態
    })
  })

  return games
})

// 體育遊戲數據
const sportsGames = computed((): DropdownGame[] => {
  if (!gameMenuData.value?.B) return []

  const sportsProviders = Object.values(gameMenuData.value.B)
  const games: DropdownGame[] = []

  sportsProviders.forEach((provider: GameProvider) => {
    const gameKey = `${provider.game_code}_lobby`
    games.push({
      id: provider.game_code,
      name: provider.name,
      backgroundImage: '/images/game_imgs/B/bg/' + provider.game_code + '.png',
      logo: '/images/game_imgs/B/logo/' + provider.game_code + '.png',
      gameCode: provider.game_code,
      is_favorite: provider.is_favorite, // 使用 API 提供的 is_favorite 欄位
      isFavorite: provider.is_favorite || favoriteGames.value.has(gameKey), // 優先使用 API 資料，備用本地狀態
    })
  })

  return games
})

// 進入下拉菜單遊戲（真人/體育）：先顯示轉帳彈窗，確認後再呼叫 user_login_third_game
const enterDropdownGame = async (game: DropdownGame) => {
  if (!game.gameCode) {
    console.error('遊戲代碼不存在')
    return
  }
  await openGameEntryModal(game.gameCode, undefined, true)
}

const setActiveCategory = (categoryId: string) => {
  activeCategory.value = categoryId
  // 當分類改變時，設置為第一個可用的遊戲篩選器
  // 這會由 watcher 自動處理
}

const setActiveGameFilter = (filterId: string) => {
  activeGameFilter.value = filterId
}

// 滾動功能
const scrollCategory = () => {
  if (categoryScrollContainer.value) {
    const container = categoryScrollContainer.value
    const scrollAmount = 200 // 每次滾動的距離
    container.scrollBy({
      left: scrollAmount,
      behavior: 'smooth',
    })
    // 如果滾動到最右邊，重新開始
    setTimeout(() => {
      if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 10) {
        container.scrollTo({ left: 0, behavior: 'smooth' })
      }
    }, 300)
  }
}

const scrollFilter = () => {
  if (filterScrollContainer.value) {
    const container = filterScrollContainer.value
    const scrollAmount = 200 // 每次滾動的距離
    container.scrollBy({
      left: scrollAmount,
      behavior: 'smooth',
    })
    // 如果滾動到最右邊，重新開始
    setTimeout(() => {
      if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 10) {
        container.scrollTo({ left: 0, behavior: 'smooth' })
      }
    }, 300)
  }
}

// 檢查是否需要顯示滾動箭頭
const checkScrollArrows = () => {
  // 只在手機版檢查
  if (window.innerWidth <= 768) {
    // 檢查 category 滾動箭頭
    if (categoryScrollContainer.value) {
      const container = categoryScrollContainer.value
      showCategoryScrollArrow.value = container.scrollWidth > container.clientWidth
    }

    // 檢查 filter 滾動箭頭
    if (filterScrollContainer.value) {
      const container = filterScrollContainer.value
      showFilterScrollArrow.value = container.scrollWidth > container.clientWidth
    }
  } else {
    showCategoryScrollArrow.value = false
    showFilterScrollArrow.value = false
  }
}

// 監聽 gameFilters 變化，自動設置第一個 filter
watch(
  gameFilters,
  (newFilters) => {
    if (newFilters.length > 0 && !activeGameFilter.value) {
      activeGameFilter.value = newFilters[0].id
    }
    // 如果當前選中的 filter 不在新的 filters 列表中，設置為第一個
    if (newFilters.length > 0 && !newFilters.find((f) => f.id === activeGameFilter.value)) {
      activeGameFilter.value = newFilters[0].id
    }
  },
  { immediate: true },
)

// 組件掛載時獲取遊戲資料
onMounted(() => {
  fetchThirdPartyGames()

  // 檢查滾動箭頭
  nextTick(() => {
    checkScrollArrows()
  })

  // 監聽視窗大小變化
  window.addEventListener('resize', checkScrollArrows)
})

// 組件卸載時清除監聽器
onUnmounted(() => {
  window.removeEventListener('resize', checkScrollArrows)
})

// 監聽遊戲數據變化，重新檢查滾動箭頭
watch(gameMenuData, () => {
  nextTick(() => {
    checkScrollArrows()
  })
})

// 監聽遊戲篩選器變化，重新檢查滾動箭頭
watch(gameFilters, () => {
  nextTick(() => {
    checkScrollArrows()
  })
})
</script>

<style scoped lang="scss">
/* 移除所有自定義CSS，完全使用Tailwind */

/* 隱藏滾動條 */
.scrollbar-hide {
  -ms-overflow-style: none;
  /* Internet Explorer 10+ */
  scrollbar-width: none;
  /* Firefox */
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
  /* Safari and Chrome */
}

.category-item.active {
  background-image: url('@/assets/images/category_active_btn_bg.png');
  background-size: cover;
}

.category-container {
  background-image: url('@/assets/images/category_container_bg.png');
  background-size: cover;
}

.game-filter-container {
  background-image: url('@/assets/images/game_filter_container_bg.png');
  background-size: 100% 100%;
}

.filter-btn.filter-btn-active {
  background: #8c5c2e;
  border-radius: 30px;
  border: none;
  box-shadow: 0 2px 3px 0 #d6a960;

  /* border-image: linear-gradient(0deg, #f9b055, #fce6b8) 2 2; */
}

.filter-btn.filter-btn-active span {
  color: white;
}

.filter-btn {
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid #8c5c2e;
}

.game-card {
  background: url('@/assets/images/game_card_bg.png');
  background-size: cover;
  overflow: hidden;
  transition: all 0.3s ease;


  &:hover {
    transform: scale(1.1);

    .game-card-type {
      opacity: 1;

      .button {
        opacity: 1;
        top: 50%;
      }
    }

  }
}




.live-game-card,
.sports-game-card {
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.1);

    .game-card-type {
      opacity: 1;
      border-radius: 15px;

      .button {
        opacity: 1;
        top: 50%;
      }
    }

  }
}

.game-card-type {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 3;
  background: rgba(9, 22, 41, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  transition: all 0.3s ease;
  opacity: 0;

  .button {
    padding: .5rem;
    background: #d4af37;
    color: black;
    position: absolute;
    top: 70%;
    transform: translateY(-50%);
    border-radius: 10px;
    transition: all 0.3s ease;
    opacity: 0;

  }

}



.game-cards-container {
  background-image: url('@/assets/images/game_card_container_bg.png');
  background-size: cover;
}

/* 下拉菜單樣式 */
.dropdown-menu {
  animation: slideDown 0.3s ease-out;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.game-entry {
  position: relative;
  overflow: hidden;
}

.game-entry::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, transparent, rgba(249, 176, 85, 0.1), transparent);
  transform: translateX(-100%);
  transition: transform 0.6s;
  z-index: 1;
}

.game-entry:hover::before {
  transform: translateX(100%);
}

.game-entry::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border: 2px solid transparent;
  border-radius: 8px;
  background: linear-gradient(45deg, #f9b055, #fce6b8) border-box;
  mask:
    linear-gradient(#fff 0 0) padding-box,
    linear-gradient(#fff 0 0);
  mask-composite: subtract;
  -webkit-mask:
    linear-gradient(#fff 0 0) padding-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: subtract;
  opacity: 0;
  transition: opacity 0.3s;
  z-index: -1;
}

.game-entry:hover::after {
  opacity: 1;
}

/* 分類按鈕 hover 效果 */
.category-item:hover {
  transform: translateY(-2px);
  transition: transform 0.2s ease;
}

/* 下拉菜單遊戲卡片邊框發光效果 */
.game-entry:hover {
  box-shadow:
    0 0 2px rgba(249, 176, 85, 0.3),
    0 0 4px rgba(249, 176, 85, 0.2),
    0 0 8px rgba(249, 176, 85, 0.1);
}

/* 響應式設計 */
@media (max-width: 1024px) {
  .dropdown-menu .grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
}

@media (max-width: 768px) {
  .dropdown-menu .grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .game-entry {
    height: 160px;
  }

  /* 手機版分類容器樣式調整 */
  .category-container {
    background-size: 100% 100%;
    min-height: 45px;
  }

  /* 手機版遊戲篩選器樣式調整 */
  .game-filter-container {
    background-size: 100% 100%;
  }

  /* 手機版遊戲卡片間距調整 */
  .game-card {
    margin-bottom: 0;
  }

  /* 手機版真人和體育遊戲卡片調整 */
  .live-game-entry,
  .sports-game-entry {
    flex: 0 0 auto;
  }

  /* 強制手機版分類項目在同一行 */
  .category-container>div {
    flex-wrap: nowrap !important;
    overflow-x: auto;
  }

  .category-item {
    flex-shrink: 0 !important;
    white-space: nowrap;
  }

  /* 手機版遊戲篩選器同一行顯示 */
  .game-filter-container>div {
    flex-wrap: nowrap !important;
    overflow-x: auto;
  }

  .category-item {
    width: 80px;
  }

  .category-item.active {
    width: 80px;
    background-image: url('@/assets/images/category_active_btn_bg_mobile.png');
  }
}
</style>
