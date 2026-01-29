<template>
  <div class="coupons-view">
    <MobilePageHeader title="優惠活動" />
    <div class="coupons-content">
      <div v-if="loading" class="state-placeholder">
        <n-spin size="large" />
        <p class="state-text">載入中...</p>
      </div>
      <div v-else-if="errorMessage" class="state-placeholder">
        <p class="state-text">{{ errorMessage }}</p>
      </div>
      <div v-else-if="campaigns.length === 0" class="state-placeholder">
        <p class="state-text">目前尚無活動內容，敬請期待。</p>
      </div>
      <div v-else class="campaign-grid">
        <button
          v-for="campaign in campaigns"
          :key="campaign.id"
          class="campaign-card"
          type="button"
          @click="viewDetail(campaign.id)"
        >
          <span class="view-mask">查看詳情</span>
          <img
            v-if="getCampaignImage(campaign)"
            :src="getCampaignImage(campaign)"
            :alt="campaign.title"
            loading="lazy"
            draggable="false"
          />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import MobilePageHeader from '@/components/MobilePageHeader.vue'
import { type ActivityCampaign, getActivityCampaignList } from '@/lib/frontend_api'
import { NSpin } from 'naive-ui'

const router = useRouter()
const campaigns = ref<ActivityCampaign[]>([])
const loading = ref(true)
const errorMessage = ref('')
const isMobile = ref(window.innerWidth <= 768)

const updateViewport = () => {
  isMobile.value = window.innerWidth <= 768
}

const fetchCampaigns = async () => {
  loading.value = true
  errorMessage.value = ''

  try {
    const response = await getActivityCampaignList()
    if (response.status === 0) {
      campaigns.value = response.data || []
    } else {
      errorMessage.value = response.desc || '取得活動列表失敗'
    }
  } catch (error) {
    console.error('fetch campaigns', error)
    errorMessage.value = '網路異常，請稍後再試'
  } finally {
    loading.value = false
  }
}

const getCampaignImage = (campaign: ActivityCampaign) => {
  const fallback = campaign.picture_pc || campaign.picture_mobile || ''
  if (!fallback) {
    return ''
  }

  if (isMobile.value) {
    return campaign.picture_mobile || fallback
  }
  return campaign.picture_pc || fallback
}

const viewDetail = (id: number) => {
  router.push(`/user-center/activity/${id}`)
}

onMounted(() => {
  fetchCampaigns()
  window.addEventListener('resize', updateViewport)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateViewport)
})
</script>

<style scoped>
.coupons-view {
  min-height: 100vh;
  background: #071025;
}

.coupons-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 16px;
}

.state-placeholder {
  height: calc(100vh - 120px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #b2b7c9;
  gap: 12px;
}

.state-text {
  font-size: 16px;
}

.campaign-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
  margin-bottom: 36px;
}

.campaign-card {
  border: none;
  border-radius: 16px;
  overflow: hidden;
  padding: 0;
  position: relative;
  cursor: pointer;
  background: transparent;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.campaign-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.55);
}

.campaign-card img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  display: block;
  border-radius: 16px;
}

.view-mask {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 18px;
  font-weight: 500;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0) 40%, rgba(0, 0, 0, 0.7) 100%);
  opacity: 0;
  transition: opacity 0.25s ease;
}

.campaign-card:hover .view-mask {
  opacity: 1;
}

@media (max-width: 768px) {
  .coupons-content {
    padding: 0 12px 24px;
  }

  .campaign-card img {
    height: 180px;
  }
}
</style>
