<template>
  <div class="mall p-8">
    <!-- 頁面標題 -->
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-[#D3CDA8] text-[28px] font-bold">超級商城</h1>
      <div class="flex items-center gap-4">
        <div class="text-[#B0B0B0] text-[14px]">我的積分：</div>
        <div class="text-[#FFA200] text-[20px] font-bold">12,580 點</div>
      </div>
    </div>

    <!-- 分類選單 -->
    <div class="flex gap-4 mb-8">
      <button
        v-for="category in categories"
        :key="category.id"
        @click="selectedCategory = category.id"
        :class="[
          'px-6 py-3 rounded-lg text-[14px] font-semibold transition-colors',
          selectedCategory === category.id
            ? 'bg-[#D3CDA8] text-black'
            : 'bg-[rgba(255,255,255,0.1)] text-[#B0B0B0] hover:bg-[rgba(255,255,255,0.2)] hover:text-[#D3CDA8]',
        ]"
      >
        {{ category.name }}
      </button>
    </div>

    <!-- 商品列表 -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="item in filteredItems"
        :key="item.id"
        class="bg-[rgba(255,255,255,0.1)] backdrop-blur-md rounded-lg overflow-hidden hover:bg-[rgba(255,255,255,0.15)] transition-colors"
      >
        <!-- 商品圖片 -->
        <div
          class="relative h-48 bg-gradient-to-br from-[#D3CDA8] to-[#FFA200] flex items-center justify-center"
        >
          <div v-html="getItemIcon(item.type)" class="w-16 h-16 text-black"></div>
          <div
            v-if="item.discount"
            class="absolute top-3 right-3 bg-[#ff4757] text-white px-2 py-1 rounded-full text-[12px] font-semibold"
          >
            {{ item.discount }}% OFF
          </div>
          <div
            v-if="item.isHot"
            class="absolute top-3 left-3 bg-[#FFA200] text-black px-2 py-1 rounded-full text-[12px] font-semibold"
          >
            熱門
          </div>
        </div>

        <!-- 商品資訊 -->
        <div class="p-6">
          <h3 class="text-[#D3CDA8] text-[18px] font-semibold mb-2">{{ item.name }}</h3>
          <p class="text-[#B0B0B0] text-[14px] mb-4 line-clamp-2">{{ item.description }}</p>

          <!-- 價格和庫存 -->
          <div class="flex items-center justify-between mb-4">
            <div class="flex items-center gap-2">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                class="text-[#FFA200]"
              >
                <path
                  d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                />
              </svg>
              <span class="text-[#FFA200] text-[20px] font-bold">{{
                item.price.toLocaleString()
              }}</span>
              <span class="text-[#B0B0B0] text-[14px]">積分</span>
            </div>
            <div class="text-[#B0B0B0] text-[12px]">庫存：{{ item.stock }}</div>
          </div>

          <!-- 限購說明 -->
          <div v-if="item.limit" class="text-[#FFA200] text-[12px] mb-4">
            限購：{{ item.limit }}
          </div>

          <!-- 購買按鈕 -->
          <button
            @click="purchaseItem(item)"
            :disabled="item.stock === 0 || item.price > userPoints"
            :class="[
              'w-full px-4 py-3 rounded-lg text-[14px] font-semibold transition-colors',
              item.stock === 0
                ? 'bg-[rgba(255,255,255,0.1)] text-[#666] cursor-not-allowed'
                : item.price > userPoints
                  ? 'bg-[rgba(255,255,255,0.1)] text-[#666] cursor-not-allowed'
                  : 'bg-[#D3CDA8] text-black hover:bg-[#FFA200]',
            ]"
          >
            {{ getPurchaseButtonText(item) }}
          </button>
        </div>
      </div>
    </div>

    <!-- 空狀態 -->
    <div v-if="filteredItems.length === 0" class="text-center py-16">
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
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
          <path d="M3 6h18" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      </div>
      <p class="text-[#B0B0B0] text-[16px]">該分類暫無商品</p>
    </div>

    <!-- 購買成功彈窗 -->
    <div
      v-if="showPurchaseModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click="showPurchaseModal = false"
    >
      <div
        class="bg-[rgba(255,255,255,0.1)] backdrop-blur-md rounded-lg p-8 max-w-md w-full mx-4"
        @click.stop
      >
        <div class="text-center">
          <div
            class="w-16 h-16 bg-[#00ff88] rounded-full mx-auto mb-4 flex items-center justify-center"
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              class="text-black"
            >
              <path d="M9 11l3 3L22 4" />
            </svg>
          </div>
          <h3 class="text-[#D3CDA8] text-[20px] font-bold mb-2">購買成功！</h3>
          <p class="text-[#B0B0B0] text-[14px] mb-6">商品已發送到您的背包</p>
          <button
            @click="showPurchaseModal = false"
            class="px-6 py-3 bg-[#D3CDA8] text-black rounded-lg hover:bg-[#FFA200] transition-colors font-semibold"
          >
            確定
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface MallItem {
  id: number
  name: string
  description: string
  type: 'bonus' | 'vip' | 'game' | 'special'
  category: 'bonus' | 'vip' | 'game' | 'special'
  price: number
  stock: number
  limit?: string
  discount?: number
  isHot?: boolean
}

const selectedCategory = ref('bonus')
const userPoints = ref(12580)
const showPurchaseModal = ref(false)

const categories = [
  { id: 'bonus', name: '獎金優惠' },
  { id: 'vip', name: 'VIP特權' },
  { id: 'game', name: '遊戲道具' },
  { id: 'special', name: '限時特惠' },
]

const mallItems = ref<MallItem[]>([
  {
    id: 1,
    name: '充值獎金券',
    description: '使用後下次充值可獲得 20% 額外獎金，最高獎金 $1000',
    type: 'bonus',
    category: 'bonus',
    price: 2000,
    stock: 50,
    limit: '每月限購 3 張',
    isHot: true,
  },
  {
    id: 2,
    name: '免費遊戲券',
    description: '獲得 50 次免費老虎機遊戲機會，每次價值 $10',
    type: 'bonus',
    category: 'bonus',
    price: 3500,
    stock: 30,
    limit: '每週限購 1 張',
  },
  {
    id: 3,
    name: 'VIP 體驗卡',
    description: '獲得 7 天 VIP 特權體驗，享受專屬優惠和服務',
    type: 'vip',
    category: 'vip',
    price: 5000,
    stock: 20,
    limit: '限購 1 次',
  },
  {
    id: 4,
    name: '幸運加成卡',
    description: '使用後 24 小時內遊戲獲利提升 15%',
    type: 'game',
    category: 'game',
    price: 1500,
    stock: 100,
    limit: '每日限購 2 張',
  },
  {
    id: 5,
    name: '新年限定禮包',
    description: '包含多種珍稀道具和獎金券，價值超過 10000 積分',
    type: 'special',
    category: 'special',
    price: 8000,
    stock: 10,
    discount: 20,
    isHot: true,
    limit: '限時限量',
  },
  {
    id: 6,
    name: '返水提升券',
    description: '使用後一週內返水比例提升至 2%',
    type: 'vip',
    category: 'vip',
    price: 4000,
    stock: 25,
    limit: '每月限購 1 張',
  },
])

const filteredItems = computed(() => {
  return mallItems.value.filter((item) => item.category === selectedCategory.value)
})

const getItemIcon = (type: string) => {
  const icons = {
    bonus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>`,
    vip: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M12 2l2.09 6.26L20 9.27l-5 4.87 1.18 6.88L12 17.77l-4.18 3.25L9 14.14 4 9.27l5.91-1.01L12 2z"/>
    </svg>`,
    game: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="12" cy="12" r="10"/>
      <polygon points="10,8 16,12 10,16 10,8"/>
    </svg>`,
    special: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
      <path d="M3 6h18"/>
      <path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>`,
  }
  return icons[type as keyof typeof icons] || ''
}

const getPurchaseButtonText = (item: MallItem) => {
  if (item.stock === 0) {
    return '已售完'
  }
  if (item.price > userPoints.value) {
    return '積分不足'
  }
  return '立即兌換'
}

const purchaseItem = (item: MallItem) => {
  if (item.stock === 0 || item.price > userPoints.value) {
    return
  }

  console.log('購買商品:', item.name)
  userPoints.value -= item.price
  item.stock -= 1
  showPurchaseModal.value = true

  // TODO: 實現實際購買邏輯
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
