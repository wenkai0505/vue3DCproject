<template>
  <div
    class="quick-entry"
    ref="quickEntryRef"
    :class="{ dragging: isDragging, collapsed: isCollapsed }"
    :style="{
      right: position.right,
      top: position.top,
      left: position.left,
      bottom: position.bottom,
      transform: position.transform,
    }"
    @mousedown="startDrag"
    @touchstart="startDrag"
  >
    <div class="quick-entry-inner">
      <div
        class="quick-entry-items"
        :class="{ collapsed: isCollapsed }"
      >
        <div
          class="quick-item"
          v-for="item in quickActions"
          v-show="!item.need_login || (item.need_login && userStore.isLoggedIn)"
          :key="item.type"
          @click="handleQuickAction(item.type)"
        >
          <img :src="item.img" :alt="item.title" />
        </div>
      </div>
      <div
        class="quick-entry-toggle"
        :class="{ collapsed: isCollapsed }"
        @mousedown.stop
        @touchstart.stop
        @click.stop="toggleCollapse"
        :title="isCollapsed ? '展開' : '收合'"
      >
        <span class="toggle-arrow">{{ isCollapsed ? '‹' : '›' }}</span>
      </div>
    </div>
    <!-- <div class="quick-item" @click="handleQuickAction('customer')">
      <img src="@/assets/images/quick_customer.png" alt="客服" />
    </div>
    <div class="quick-item" @click="handleQuickAction('shop')">
      <img src="@/assets/images/quick_barcode.png" alt="商城" />
    </div>
    <div class="quick-item" @click="handleQuickAction('gift')">
      <img src="@/assets/images/quick_gift.png" alt="禮品" />
    </div>
    <div class="quick-item" @click="handleQuickAction('shop')">
      <img src="@/assets/images/quick_shop.png" alt="商城" />
    </div>
    <div class="quick-item" @click="handleQuickAction('shop')">
      <img src="@/assets/images/quick_hand.png" alt="商城" />
    </div> -->
  </div>

  <!-- 客服選擇彈窗 -->
  <div v-if="showCustomerModal" class="customer-modal-overlay" @click="closeCustomerModal">
    <div class="customer-modal" @click.stop>
      <h3>選擇客服方式</h3>
      <div class="customer-options">
        <div class="customer-option" @click="openLineCustomer" v-if="userStore.lineCustomerService">
          <span>LINE 客服</span>
        </div>
        <div
          class="customer-option"
          @click="openTelegramCustomer"
          v-if="userStore.telegramCustomerService"
        >
          <span>Telegram 客服</span>
        </div>
      </div>
      <button class="close-btn" @click="closeCustomerModal">關閉</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import { useUserStore } from '@/stores/user'
import { getSystemSetting } from '@/lib/frontend_api'
import customer from '@/assets/images/quick_customer.png'
import task from '@/assets/images/quick_task.png'
import coupon from '@/assets/images/quick_discount.png'
import { useRouter } from 'vue-router'

const router = useRouter()

const userStore = useUserStore()
const showCustomerModal = ref(false)
const quickEntryRef = ref<HTMLElement | null>(null)

// 拖拽相關狀態
const isDragging = ref(false)
const isMouseDown = ref(false)
const dragStartPos = reactive({ x: 0, y: 0 })
const elementStartPos = reactive({ x: 0, y: 0 })
const dragThreshold = 5 // 移動超過 5px 才視為拖拽

// 收合狀態
const isCollapsed = ref(false)
const toggleCollapse = () => {
  isCollapsed.value = !isCollapsed.value
}

// 位置狀態
const position = reactive({
  right: '0',
  top: '50%',
  left: 'auto',
  bottom: 'auto',
  transform: 'translateY(-50%)',
})

const quickActions = [
  {
    type: 'customer',
    icon: 'customer',
    title: '客服',
    img: customer,
    need_login: false,
  },
  {
    type: 'task',
    icon: 'task',
    title: '任務',
    img: task,
    need_login: true,
  },
  {
    type: 'coupon',
    icon: 'coupon',
    title: '優惠',
    img: coupon,
    need_login: true,
  },
]

const systemSettingsLoading = ref(false)

const ensureSystemSettingsLoaded = async () => {
  if (systemSettingsLoading.value) return
  if (userStore.systemSettings.length > 0) return

  systemSettingsLoading.value = true
  try {
    const response = await getSystemSetting()
    if (response.status === 0) {
      userStore.setSystemSettings(response.data)
    } else {
      console.error('獲取系統設定失敗:', response.desc)
    }
  } catch (error) {
    console.error('獲取系統設定失敗:', error)
  } finally {
    systemSettingsLoading.value = false
  }
}

const handleQuickAction = async (type: string) => {
  // 如果正在拖拽，不觸發點擊事件
  if (isDragging.value) {
    return
  }

  console.log(`快捷操作: ${type}`)
  // 這裡可以根據不同的 type 執行不同的操作
  switch (type) {
    case 'customer':
      // 進入客服之前先確保有載入系統設定
      await ensureSystemSettingsLoaded()
      showCustomerModal.value = true
      break
    case 'task':
      // 任務相關操作
      router.push('/user-center/tasks')
      break
    case 'coupon':
      // 優惠相關操作
      router.push('/user-center/coupons')
      break
    default:
      break
  }
}

const closeCustomerModal = () => {
  showCustomerModal.value = false
}

const openLineCustomer = () => {
  const lineAccount = userStore.lineCustomerService
  if (lineAccount) {
    // 開啟 LINE 客服連結
    window.open(`https://line.me/ti/p/${lineAccount}`, '_blank')
  }
  closeCustomerModal()
}

const openTelegramCustomer = () => {
  const telegramAccount = userStore.telegramCustomerService
  if (telegramAccount) {
    // 開啟 Telegram 客服連結
    window.open(`https://t.me/${telegramAccount}`, '_blank')
  }
  closeCustomerModal()
}

// 拖拽功能
const startDrag = (e: MouseEvent | TouchEvent) => {
  isMouseDown.value = true

  const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
  const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY

  dragStartPos.x = clientX
  dragStartPos.y = clientY

  if (quickEntryRef.value) {
    const rect = quickEntryRef.value.getBoundingClientRect()
    elementStartPos.x = rect.left
    elementStartPos.y = rect.top
  }
}

const onDrag = (e: MouseEvent | TouchEvent) => {
  if (!isMouseDown.value) return

  const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
  const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY

  const deltaX = clientX - dragStartPos.x
  const deltaY = clientY - dragStartPos.y

  // 檢查是否超過拖拽閾值
  const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)

  if (distance > dragThreshold) {
    isDragging.value = true

    const newLeft = elementStartPos.x + deltaX
    const newTop = elementStartPos.y + deltaY

    // 更新位置
    position.left = `${newLeft}px`
    position.top = `${newTop}px`
    position.right = 'auto'
    position.bottom = 'auto'
    position.transform = 'none'

    e.preventDefault()
  }
}

const stopDrag = (e: MouseEvent | TouchEvent) => {
  // 如果是真正的拖拽，阻止點擊事件
  if (isDragging.value) {
    e.preventDefault()
    e.stopPropagation()
  }

  isMouseDown.value = false
  isDragging.value = false
}

onMounted(() => {
  document.addEventListener('mousemove', onDrag)
  document.addEventListener('mouseup', stopDrag)
  document.addEventListener('touchmove', onDrag)
  document.addEventListener('touchend', stopDrag)
})

onUnmounted(() => {
  document.removeEventListener('mousemove', onDrag)
  document.removeEventListener('mouseup', stopDrag)
  document.removeEventListener('touchmove', onDrag)
  document.removeEventListener('touchend', stopDrag)
})
</script>

<style scoped>
.quick-entry {
  position: fixed;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  z-index: 1000;
  cursor: move;
  user-select: none;
  transition: box-shadow 0.3s ease;
}

.quick-entry-inner {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  border-radius: 24px 0 0 24px;
  overflow: hidden;
  box-shadow: 0 0 0 1px rgba(219, 178, 117, 0.2);
}

.quick-entry:hover .quick-entry-inner {
  box-shadow: 0 0 10px rgba(219, 178, 117, 0.3);
}

.quick-entry.dragging .quick-entry-inner {
  box-shadow: 0 0 20px rgba(219, 178, 117, 0.5);
}

.quick-entry-items {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 4px 0 4px 4px;
  max-width: 400px;
  transition: max-width 0.3s ease, opacity 0.25s ease, padding 0.3s ease;
}

.quick-entry-items.collapsed {
  max-width: 0;
  padding-left: 0;
  padding-right: 0;
  opacity: 0;
  overflow: hidden;
  pointer-events: none;
}

.quick-entry-toggle {
  width: 24px;
  min-width: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(219, 178, 117, 0.15);
  cursor: pointer;
  transition: background 0.2s ease;
  border-left: 1px solid rgba(219, 178, 117, 0.25);
}

.quick-entry-toggle:hover {
  background: rgba(219, 178, 117, 0.3);
}

.toggle-arrow {
  font-size: 18px;
  font-weight: bold;
  color: #dbb275;
  line-height: 1;
  user-select: none;
}

.quick-entry-toggle.collapsed .toggle-arrow {
  transform: rotate(0deg);
}

.quick-entry:hover {
  box-shadow: 0 0 10px rgba(219, 178, 117, 0.3);
}

.quick-entry.dragging {
  cursor: grabbing !important;
  box-shadow: 0 0 20px rgba(219, 178, 117, 0.5);
  opacity: 0.9;
}

.quick-entry.dragging .quick-item {
  pointer-events: none;
}

.quick-item {
  width: 80px;
  height: 80px;
  border-radius: 20px 0 0 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  overflow: hidden;
  pointer-events: auto;
}

.quick-item img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.quick-item {
  /* background-image: url('@/assets/images/quick_bg.png'); */
  background-size: cover;
}

/* 客服彈窗樣式 */
.customer-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.customer-modal {
  background: linear-gradient(180deg, #263042 0%, #1a2332 100%);
  border-radius: 16px;
  padding: 32px;
  min-width: 320px;
  max-width: 90%;
  box-shadow: 0px 10px 30px rgba(0, 0, 0, 0.5);
  border: 1px solid #2f4577;
}

.customer-modal h3 {
  color: #dbb275;
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 24px;
  text-align: center;
}

.customer-options {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 24px;
}

.customer-option {
  background: rgba(219, 178, 117, 0.1);
  border: 1px solid #dbb275;
  border-radius: 8px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
}

.customer-option:hover {
  background: rgba(219, 178, 117, 0.2);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(219, 178, 117, 0.3);
}

.customer-option span {
  color: #dbb275;
  font-size: 18px;
  font-weight: 500;
}

.close-btn {
  width: 100%;
  background: transparent;
  border: 1px solid #dbb275;
  color: #dbb275;
  padding: 12px;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.close-btn:hover {
  background: rgba(219, 178, 117, 0.1);
}

@media (max-width: 768px) {
  .quick-item {
    width: 60px;
    height: 60px;
    border-radius: 16px 0px 0px 16px;
  }
}
</style>
