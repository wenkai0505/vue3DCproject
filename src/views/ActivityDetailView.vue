<template>
  <div class="activity-detail-view">
    <MobilePageHeader title="活動詳情" customBackRoute="/user-center/coupons" />
    <div class="detail-container">
      <div v-if="loading" class="state-placeholder">
        <n-spin size="large" />
        <p>載入中...</p>
      </div>
      <div v-else-if="errorMessage" class="state-placeholder">
        <p class="state-text">{{ errorMessage }}</p>
      </div>
      <div v-else-if="!campaign" class="state-placeholder">
        <p class="state-text">找不到該活動，請稍後再試。</p>
      </div>
      <div v-else class="detail-card">
        <div class="detail-header">
          <span class="detail-title">{{ campaign.title }}</span>
          <n-button size="small" secondary @click="goBack">返回</n-button>
        </div>
        <div class="detail-body" v-html="campaign.content || '<p>內容尚在建置中。</p>'"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import MobilePageHeader from '@/components/MobilePageHeader.vue'
import { type ActivityCampaign, getActivityCampaignDetail } from '@/lib/frontend_api'
import { NButton, NSpin } from 'naive-ui'

const route = useRoute()
const router = useRouter()
const campaign = ref<ActivityCampaign | null>(null)
const loading = ref(true)
const errorMessage = ref('')

const fetchDetail = async () => {
  const id = Number(route.params.id)
  if (!id) {
    errorMessage.value = '活動識別碼錯誤'
    loading.value = false
    return
  }

  loading.value = true
  errorMessage.value = ''

  try {
    const response = await getActivityCampaignDetail(id)
    if (response.status === 0) {
      campaign.value = response.data
    } else {
      errorMessage.value = response.desc || '無法取得活動詳情'
    }
  } catch (error) {
    console.error('activity detail', error)
    errorMessage.value = '網路異常，請稍後再試'
  } finally {
    loading.value = false
  }
}

const goBack = () => {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/user-center/coupons')
  }
}

onMounted(() => {
  fetchDetail()
})
</script>

<style scoped>
.activity-detail-view {
  min-height: 100vh;
  background: #071025;
}

.detail-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 16px;
  color: #fff;
}

.state-placeholder {
  min-height: calc(100vh - 120px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: #94a3b8;
}

.state-text {
  font-size: 16px;
}

.detail-card {
  background: rgba(24, 30, 46, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 18px;
  padding: 24px;
  box-shadow: 0 18px 30px rgba(0, 0, 0, 0.55);
}

.detail-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  gap: 12px;
  flex-wrap: wrap;
}

.detail-title {
  font-size: 24px;
  font-weight: 600;
}

.detail-body {
  line-height: 1.8;
  color: #f3f4f7;
}

.detail-body p {
  margin: 0 0 16px;
}

@media (max-width: 768px) {
  .detail-card {
    padding: 16px;
  }

  .detail-title {
    font-size: 20px;
  }
}
</style>
