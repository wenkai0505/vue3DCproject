<template>
  <div class="home">
    <BannerCarousel />
    <AnnouncementBanner @open-announcement="openAnnouncementModal" />
    <MobileMember />
    <HomeGames />
    <Footer />
    <div v-if="showAnnouncementModal" class="announcement-modal-overlay">
      <div class="announcement-modal">
        <div class="modal-header">
          <h3>{{ selectedAnnouncement ? '公告詳情' : '最新公告' }}</h3>
          <button class="close-btn" @click="handleCloseAnnouncementModal">×</button>
        </div>

        <div class="modal-tabs" v-if="!selectedAnnouncement">
          <div class="tab-item" v-for="tab in announcementTabs" :about="tab.key"
            :class="activeAnnouncementTab === tab.key ? 'active' : ''" @click="setAnnouncementTab(tab.key)">
            <div class="icon">
              <img :src="tab.icon" alt="">
            </div>
            <div class="name">{{ tab.label }}</div>
          </div>

        </div>

        <div class="modal-body">
          <div v-if="selectedAnnouncement">

            <!-- 公告詳情 -->
            <div class="announcement-card announcement-card--detail">
              <div class="item-icon">
                <img src="@/assets/images/item-icon.png" alt="">
              </div>
              <div class="info">
                <div class="card-title">{{ selectedAnnouncement.title }}</div>
                <div class="card-meta"> {{ formatDate(selectedAnnouncement.created_at) }}</div>
              </div>
            </div>
            <div class="detail-main">
              <p class="category-label">{{ getAnnouncementCategoryLabel(selectedAnnouncement.category) }}</p>
              <p class="card-content" v-html="selectedAnnouncement.content"></p>
            </div>
            <div class="closeButton" @click="selectedAnnouncement = null">
              <span>返回</span>
            </div>
          </div>
          <div v-else>
            <div v-if="loadingAnnouncements" class="modal-loading">載入中...</div>
            <div v-else-if="announcementError" class="modal-error">{{ announcementError }}</div>
            <div v-else-if="filteredAnnouncements.length === 0" class="modal-empty">暫無公告</div>
            <div v-else class="announcement-list">

              <!-- 公告列表 -->
              <div class="announcement-card" v-for="announcement in filteredAnnouncements" :key="announcement.id"
                @click="openAnnouncementModal(announcement)" style="cursor: pointer;">
                <div class="item-icon">
                  <img src="@/assets/images/item-icon.png" alt="">
                </div>
                <div class="info">
                  <div class="card-title">{{ announcement.title }}</div>
                  <div class="card-meta">{{ formatDate(announcement.created_at) }}</div>
                </div>
              </div>

            </div>
          </div>
        </div>
        <div class="modal-footer" v-if="!selectedAnnouncement">
          <label class="dont-show">
            <input type="checkbox" v-model="dontShowToday" />
            今日不再顯示
          </label>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import AnnouncementBanner from '@/components/AnnouncementBanner.vue'
import HomeGames from '@/components/HomeGames.vue'
import MobileMember from '@/components/MobileMember.vue'
import Footer from '@/components/Footer.vue'
import BannerCarousel from '@/components/BannerCarousel.vue'
import { getFrontendAnnouncements, type FrontendAnnouncement } from '@/lib/frontend_api'
import { useUserStore } from '@/stores/user'
import noticeTab1 from '@/assets/images/notice_tab1.png'
import noticeTab2 from '@/assets/images/notice_tab2.png'
import noticeTab3 from '@/assets/images/notice_tab3.png'
import noticeTab4 from '@/assets/images/notice_tab4.png'

const userStore = useUserStore()

const announcementTabs = [
  { key: 'all', label: '全部公告', icon: noticeTab1 },
  { key: 'web', label: '網站公告', category: 1, icon: noticeTab2 },
  { key: 'game', label: '遊戲維護', category: 2, icon: noticeTab3 },
  { key: 'bank', label: '銀行維護', category: 3, icon: noticeTab4 },
]

const activeAnnouncementTab = ref('all')
const announcements = ref<FrontendAnnouncement[]>([])
const loadingAnnouncements = ref(false)
const announcementError = ref('')
const showAnnouncementModal = ref(false)
const dontShowToday = ref(false)
const announcementModalKey = 'homeAnnouncementModalClosedDate'
const selectedAnnouncement = ref<FrontendAnnouncement | null>(null)

const categoryLabels: Record<number, string> = {
  1: '網站公告',
  2: '遊戲維護',
  3: '銀行維護',
}

const filteredAnnouncements = computed(() => {
  if (activeAnnouncementTab.value === 'all') {
    return announcements.value
  }
  const tab = announcementTabs.find((item) => item.key === activeAnnouncementTab.value)
  if (tab?.category) {
    return announcements.value.filter((announcement) => Number(announcement.category) === Number(tab.category))
  }
  return announcements.value
})

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-TW', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

const getAnnouncementCategoryLabel = (category: number) => categoryLabels[category] || '其他公告'

const fetchAnnouncements = async () => {
  loadingAnnouncements.value = true
  announcementError.value = ''
  try {
    const response = await getFrontendAnnouncements()
    if (response.status === 0 && response.data) {
      announcements.value = response.data.map((announcement) => ({
        ...announcement,
        category: typeof announcement.category === 'string' ? Number(announcement.category) : announcement.category,
      }))
    } else {
      announcementError.value = response.desc || '獲取公告失敗'
    }
  } catch (error) {
    console.error('公告載入失敗：', error)
    announcementError.value = '網路錯誤，請稍後再試'
  } finally {
    loadingAnnouncements.value = false
  }
}

const setAnnouncementTab = (key: string) => {
  activeAnnouncementTab.value = key
}

const todayString = () => new Date().toISOString().split('T')[0]

const handleCloseAnnouncementModal = () => {
  if (dontShowToday.value) {
    localStorage.setItem(announcementModalKey, todayString())
  }
  showAnnouncementModal.value = false
  selectedAnnouncement.value = null
}

// 監聽 token 過期時需要關閉公告彈窗
watch(
  () => userStore.shouldCloseAnnouncementModal,
  (shouldClose) => {
    if (shouldClose) {
      // 關閉公告彈窗
      showAnnouncementModal.value = false
      selectedAnnouncement.value = null
      // 重置觸發狀態
      userStore.resetAnnouncementModalTrigger()
    }
  },
)

onMounted(() => {
  const dismissedDate = localStorage.getItem(announcementModalKey)
  if (dismissedDate !== todayString()) {
    selectedAnnouncement.value = null
    showAnnouncementModal.value = true
    fetchAnnouncements()
  }
})

const openAnnouncementModal = (announcement: FrontendAnnouncement | null) => {
  selectedAnnouncement.value = announcement
  showAnnouncementModal.value = true
  if (announcements.value.length === 0 && !loadingAnnouncements.value) {
    fetchAnnouncements()
  }
}
</script>

<style scoped lang="scss">
.home {
  min-height: 100vh;
  background-color: rgba(252, 247, 225, 1);
  // background-image: url('@/assets/images/home_bg.png');
  background-repeat: repeat;
}

@media (max-width: 768px) {
  .home {
    padding: 0;
    margin: 0;
    background-image: url('@/assets/images/home_bg_mobile.png');
    background-size: contain;
  }
}

.announcement-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
  padding: 1.5rem;
}

.announcement-modal {
  width: min(600px, 100%);
  // background: #2D3957;
  background: #394665;
  border-radius: 12px;
  border: 1px solid #7689B7;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.modal-header {
  padding: 0 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(211, 205, 168, 0.3);
  background: #2D3957;
}

.modal-header h3 {
  margin: 0;
  color: #fff;
  font-size: 1.1rem;
}

.close-btn {
  background: transparent;
  border: none;
  color: #fff;
  font-size: 1.5rem;
  cursor: pointer;
}

.modal-tabs {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 0 1.5rem;
  overflow-x: auto;
  border-bottom: 1px solid #50618A;


  .tab-item {
    width: 120px;
    height: 100px;
    padding: 1rem;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    position: relative;

    .icon {
      width: 50px;
      height: 50px;
      margin-bottom: .5rem;

      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
    }

    .name {
      font-size: 0.6rem;
      color: #ccc;
      transition: all .3s ease;
    }
  }

  .tab-item::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 2px;
    background: #fff;
    transition: width .3s ease;

  }

  .active {
    position: relative;

    .name {
      color: #fff;
      font-weight: 500;
    }
  }

  .active::after {
    width: 60%;

  }
}

.tab-btn {
  padding: 0.4rem 0.9rem;
  border-radius: 999px;
  border: 1px solid transparent;
  color: #fff;
  background: rgba(255, 255, 255, 0.08);
  cursor: pointer;
  transition: border 0.2s, background 0.2s;
}

.tab-btn.active {
  border-color: #d3cda8;
  background: #d3cda8;
  color: #000;
}

.modal-body {
  padding: 1rem 1.5rem;
  min-height: 200px;

}

.modal-loading,
.modal-error,
.modal-empty {
  color: #d3cda8;
  text-align: center;
}

.announcement-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-height: 300px;
  overflow-y: auto;
}

.announcement-list::-webkit-scrollbar {
  width: 6px;
}

.announcement-list::-webkit-scrollbar-thumb {
  background: rgba(211, 205, 168, 0.4);
  border-radius: 999px;
}

.announcement-list::-webkit-scrollbar-track {
  background: transparent;
}


.announcement-card {
  border: 1px solid rgba(211, 205, 168, 0.3);
  border-radius: 10px;
  padding: .5rem;
  background: rgba(255, 255, 255, 0.02);
  display: flex;
  align-items: center;
  transition: all .3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.1);

    .card-meta {
      color: #9ca3af;
    }
  }

  .item-icon {
    width: 50px;
    height: 50px;

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }
}



.info {
  display: flex;
  margin-left: .5rem;
  align-items: center;
  justify-content: space-between;
  flex: 1;
}

.card-title {
  color: #fff;
  font-weight: 300;
  margin-bottom: 0.25rem;
  font-size: 1rem;
}

.card-meta {
  font-size: 0.85rem;
  color: #999999;
}

.card-content {
  color: #d3cda8;
  font-size: 0.9rem;
}

.detail-main {
  min-height: 200px;
  overflow-y: auto;
  max-height: 280px;
  padding: 1rem;
  color: #CCCCCC;

  .category-label {
    font-weight: 600;
    margin-bottom: .5rem;
  }

  .card-content {
    color: #CCCCCC;
  }
}

.detail-main::-webkit-scrollbar {
  width: 6px;
}

.detail-main::-webkit-scrollbar-thumb {
  background: rgba(211, 205, 168, 0.4);
  border-radius: 999px;
}

.detail-main::-webkit-scrollbar-track {
  background: transparent;
}


.closeButton {
  background: #394665;
  background: #2D3957;
  border-radius: 25px;
  width: 60%;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 1rem auto;

  span {
    color: #5E9BFF;
  }
}

.modal-footer {
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  border-top: 1px solid rgba(211, 205, 168, 0.3);
  background: #2D3957;
}



.dont-show {
  color: #999999;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
}

.confirm-btn {
  background: #d3cda8;
  color: #000;
  padding: 0.4rem 1.2rem;
  border: none;
  border-radius: 999px;
  font-weight: 600;
  cursor: pointer;
}

.confirm-btn:hover {
  background: #ffa200;
}
</style>
