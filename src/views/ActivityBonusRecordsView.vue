<template>
    <div class="bonus-records-view">
      <MobilePageHeader title="獎金申請紀錄" />
      <div class="bonus-content relative z-1">
        <!-- 頂部操作列：申請按鈕 + 狀態篩選 -->
        <div class="top-bar">
          <button class="apply-btn" @click="openApplyModal">
            申請活動獎金
          </button>
          <div class="filter-group">
            <button
              v-for="f in filters"
              :key="f.value"
              :class="['filter-btn', currentFilter === f.value ? 'filter-btn-active' : '']"
              @click="changeFilter(f.value)"
            >
              {{ f.label }}
            </button>
          </div>
        </div>
  
        <!-- 電腦版表格 -->
        <div class="records-table-container hidden md:block">
          <div class="records-table">
            <div class="table-header">
              <div class="table-row">
                <div class="table-cell">活動名稱</div>
                <div class="table-cell">申請說明</div>
                <div class="table-cell">申請時間</div>
                <div class="table-cell">審核時間</div>
                <div class="table-cell">狀態</div>
              </div>
            </div>
            <div class="table-body">
              <div v-if="loading" class="table-row">
                <div class="table-cell" style="flex:5;text-align:center;">
                  <div class="flex items-center justify-center py-4">
                    <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-[#FFA200] mr-2"></div>
                    <span class="text-white">載入中...</span>
                  </div>
                </div>
              </div>
              <div v-else-if="records.length === 0" class="table-row">
                <div class="table-cell" style="flex:5;text-align:center;">
                  <div class="text-center py-4 text-gray-400">暫無申請紀錄</div>
                </div>
              </div>
              <template v-else>
                <div v-for="record in records" :key="record.id" class="table-row">
                  <div class="table-cell">{{ record.activity_title }}</div>
                  <div class="table-cell text-[#B0B0B0]">{{ record.user_remark || '-' }}</div>
                  <div class="table-cell">{{ formatDateTime(record.requested_at || record.created_at) }}</div>
                  <div class="table-cell">{{ record.verified_at ? formatDateTime(record.verified_at) : '-' }}</div>
                  <div class="table-cell">
                    <span :class="getStatusColor(record.status)">{{ record.status_text }}</span>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </div>
  
        <!-- 手機版卡片 -->
        <div class="md:hidden space-y-3">
          <div v-if="loading" class="mb-2 rounded-lg p-4 border border-[#394665] text-center">
            <div class="flex items-center justify-center">
              <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-[#FFA200] mr-2"></div>
              <span class="text-white">載入中...</span>
            </div>
          </div>
          <div v-else-if="records.length === 0" class="mb-2 rounded-lg p-4 border border-[#394665] text-center">
            <div class="text-gray-400">暫無申請紀錄</div>
          </div>
          <template v-else>
            <div
              v-for="record in records"
              :key="record.id"
              class="mb-2 rounded-lg p-4 border border-[#394665]"
            >
              <div class="space-y-3">
                <div class="flex justify-between items-start">
                  <div class="flex-1 min-w-0 mr-3">
                    <div class="text-white text-sm font-medium truncate">{{ record.activity_title }}</div>
                    <div class="text-[#B0B0B0] text-xs mt-1">
                      {{ formatDateTime(record.requested_at || record.created_at) }}
                    </div>
                  </div>
                  <span :class="['status-badge', getStatusBadgeClass(record.status)]">
                    {{ record.status_text }}
                  </span>
                </div>
                <div v-if="record.user_remark" class="flex justify-between text-sm">
                  <div class="text-[#B0B0B0]">申請說明</div>
                  <div class="text-white max-w-[60%] text-right">{{ record.user_remark }}</div>
                </div>
                <div v-if="record.verified_at" class="flex justify-between text-sm">
                  <div class="text-[#B0B0B0]">審核時間</div>
                  <div class="text-white">{{ formatDateTime(record.verified_at) }}</div>
                </div>
              </div>
            </div>
          </template>
        </div>
  
        <!-- 分頁資訊 -->
        <div v-if="total > 0" class="text-center mt-4 text-[#B0B0B0] text-sm">
          從{{ (currentPage - 1) * pageSize + 1 }}到{{ Math.min(currentPage * pageSize, total) }}筆，共{{ total }}筆
        </div>
  
        <!-- 分頁按鈕 -->
        <div v-if="totalPages > 1" class="flex justify-center mt-4">
          <div class="flex items-center space-x-2">
            <button
              v-for="page in Math.min(totalPages, 10)"
              :key="page"
              @click="goToPage(page)"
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
  
      <!-- 申請彈窗 -->
      <div
        v-if="showApplyModal"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        @click="closeApplyModal"
      >
        <div
          class="bg-[#16213e] rounded-lg p-6 max-w-md w-full mx-4 border border-[#374151]"
          @click.stop
        >
          <h3 class="text-white text-lg font-bold mb-4">申請活動獎金</h3>
  
          <!-- 選擇活動 -->
          <div class="mb-4">
            <label class="text-[#B0B0B0] text-sm mb-2 block">選擇活動</label>
            <div v-if="campaignsLoading" class="text-[#B0B0B0] text-sm py-2">載入活動列表中...</div>
            <select
              v-else
              v-model="applyForm.activity_id"
              class="w-full px-3 py-3 bg-[rgba(255,255,255,0.08)] border border-[#394665] rounded-lg text-white text-sm focus:border-[#FFA200] focus:outline-none appearance-none cursor-pointer"
            >
              <option value="" disabled class="bg-[#16213e] text-[#B0B0B0]">請選擇活動</option>
              <option
                v-for="c in campaignList"
                :key="c.id"
                :value="c.id"
                class="bg-[#16213e] text-white"
              >
                {{ c.title }}
              </option>
            </select>
          </div>
  
          <!-- 留言 -->
          <div class="mb-4">
            <label class="text-[#B0B0B0] text-sm mb-2 block">申請說明（選填）</label>
            <textarea
              v-model="applyForm.user_remark"
              placeholder="請輸入申請說明或備註..."
              maxlength="200"
              rows="3"
              class="w-full px-3 py-3 bg-[rgba(255,255,255,0.08)] border border-[#394665] rounded-lg text-white text-sm focus:border-[#FFA200] focus:outline-none resize-none placeholder-[#555]"
            ></textarea>
            <div class="text-right text-[#555] text-xs mt-1">{{ applyForm.user_remark.length }}/200</div>
          </div>

          <!-- 圖片上傳 -->
          <div class="mb-6">
            <label class="text-[#B0B0B0] text-sm mb-2 block">上傳憑證圖片（選填，最多5張）</label>
            <!-- 預覽區域 -->
            <div v-if="uploadedImages.length > 0" class="flex flex-wrap gap-2 mb-3">
              <div
                v-for="(img, idx) in uploadedImages"
                :key="idx"
                class="relative group w-20 h-20 rounded-lg overflow-hidden border border-[#394665]"
              >
                <img :src="img" class="w-full h-full object-cover" />
                <button
                  type="button"
                  @click="removeImage(idx)"
                  class="absolute top-0 right-0 w-5 h-5 bg-red-600 text-white text-xs flex items-center justify-center rounded-bl-lg opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  X
                </button>
              </div>
            </div>
            <!-- 上傳按鈕 -->
            <div v-if="uploadedImages.length < 5" class="relative">
              <input
                ref="imageInputRef"
                type="file"
                accept="image/*"
                multiple
                class="hidden"
                @change="handleImageUpload"
              />
              <button
                type="button"
                @click="triggerImageInput"
                :disabled="imageUploading"
                class="w-full px-3 py-3 bg-[rgba(255,255,255,0.05)] border border-dashed border-[#394665] rounded-lg text-[#B0B0B0] text-sm hover:border-[#FFA200] hover:text-white transition-colors disabled:opacity-40"
              >
                {{ imageUploading ? '上傳中...' : '+ 點擊選擇圖片' }}
              </button>
            </div>
            <div class="text-[#555] text-xs mt-1">已上傳 {{ uploadedImages.length }}/5 張</div>
          </div>
  
          <!-- 按鈕 -->
          <div class="flex gap-3">
            <button
              @click="closeApplyModal"
              class="flex-1 px-4 py-2 bg-[#374151] text-white rounded-lg hover:bg-[#4b5563] transition-colors text-sm"
            >
              取消
            </button>
            <button
              @click="submitApply"
              :disabled="!applyForm.activity_id || submitting"
              class="flex-1 px-4 py-2 bg-gradient-to-r from-[#FFA200] to-[#FF8C00] text-white rounded-lg hover:brightness-110 transition-all text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {{ submitting ? '提交中...' : '提交申請' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { onMounted, ref } from 'vue'
  import MobilePageHeader from '@/components/MobilePageHeader.vue'
  import {
    type ActivityBonusListItem,
    type ActivityCampaign,
    getActivityBonusList,
    getActivityCampaignList,
    submitActivityBonusRequest,
    uploadImage,
  } from '@/lib/frontend_api'
  import { push } from 'notivue'
  
  const filters = [
    { label: '全部', value: 0 },
    { label: '申請中', value: 2 },
    { label: '已通過', value: 3 },
    { label: '已拒絕', value: 4 },
  ]
  
  // 紀錄列表
  const records = ref<ActivityBonusListItem[]>([])
  const loading = ref(true)
  const currentFilter = ref(0)
  const currentPage = ref(1)
  const total = ref(0)
  const pageSize = 10
  const totalPages = ref(0)
  
  // 申請彈窗
  const showApplyModal = ref(false)
  const submitting = ref(false)
  const campaignList = ref<ActivityCampaign[]>([])
  const campaignsLoading = ref(false)
  const applyForm = ref({
    activity_id: '' as number | '',
    user_remark: '',
  })

  // 圖片上傳
  const uploadedImages = ref<string[]>([])
  const imageUploading = ref(false)
  const imageInputRef = ref<HTMLInputElement | null>(null)

  const triggerImageInput = () => {
    imageInputRef.value?.click()
  }

  const handleImageUpload = async (event: Event) => {
    const target = event.target as HTMLInputElement
    const files = target.files
    if (!files || files.length === 0) return

    const remaining = 5 - uploadedImages.value.length
    const filesToUpload = Array.from(files).slice(0, remaining)

    imageUploading.value = true
    try {
      for (const file of filesToUpload) {
        if (uploadedImages.value.length >= 5) break
        try {
          const res = await uploadImage(file)
          const response = res.data
          if (response.status === 0 && response.url) {
            uploadedImages.value.push(response.url)
          } else {
            push.error(response.desc || '圖片上傳失敗')
          }
        } catch {
          push.error('圖片上傳失敗，請稍後再試')
        }
      }
    } finally {
      imageUploading.value = false
      // 清空 input 值，允許重新選擇同一個文件
      target.value = ''
    }
  }

  const removeImage = (idx: number) => {
    uploadedImages.value.splice(idx, 1)
  }
  
  const getStatusColor = (status: number) => {
    switch (status) {
      case 2: return 'text-[#FFA200]'
      case 3: return 'text-[#00ff88]'
      case 4: return 'text-[#ff4757]'
      default: return 'text-[#B0B0B0]'
    }
  }
  
  const getStatusBadgeClass = (status: number) => {
    switch (status) {
      case 2: return 'badge-pending'
      case 3: return 'badge-success'
      case 4: return 'badge-reject'
      default: return ''
    }
  }
  
  const formatDateTime = (datetime: string) => {
    if (!datetime) return '-'
    const date = new Date(datetime)
    return date.toLocaleString('zh-TW', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  }
  
  const fetchRecords = async () => {
    loading.value = true
    try {
      const statusParam = currentFilter.value > 0 ? currentFilter.value : undefined
      const response = await getActivityBonusList(currentPage.value, pageSize, statusParam)
      if (response.status === 0) {
        records.value = response.data.list || []
        total.value = response.data.total || 0
        totalPages.value = Math.ceil(total.value / pageSize)
      }
    } catch (error) {
      console.error('fetch bonus records', error)
    } finally {
      loading.value = false
    }
  }
  
  const changeFilter = (value: number) => {
    currentFilter.value = value
    currentPage.value = 1
    fetchRecords()
  }
  
  const goToPage = (page: number) => {
    currentPage.value = page
    fetchRecords()
  }
  
  const openApplyModal = async () => {
    showApplyModal.value = true
    applyForm.value = { activity_id: '', user_remark: '' }
    uploadedImages.value = []
  
    if (campaignList.value.length === 0) {
      campaignsLoading.value = true
      try {
        const response = await getActivityCampaignList()
        if (response.status === 0) {
          campaignList.value = response.data || []
        }
      } catch (error) {
        console.error('fetch campaigns', error)
      } finally {
        campaignsLoading.value = false
      }
    }
  }
  
  const closeApplyModal = () => {
    showApplyModal.value = false
  }
  
  const submitApply = async () => {
    if (!applyForm.value.activity_id) return
    if (imageUploading.value) {
      push.warning('圖片正在上傳中，請稍候')
      return
    }
  
    submitting.value = true
    try {
      const response = await submitActivityBonusRequest({
        activity_id: Number(applyForm.value.activity_id),
        user_remark: applyForm.value.user_remark,
        image_urls: uploadedImages.value.join(','),
      })
      if (response.status === 0) {
        push.success('申請已提交，請耐心等候審核')
        closeApplyModal()
        currentPage.value = 1
        currentFilter.value = 0
        fetchRecords()
      } else {
        push.error(response.desc || '申請失敗，請稍後再試')
      }
    } catch (error) {
      push.error('網路異常，請稍後再試')
    } finally {
      submitting.value = false
    }
  }
  
  onMounted(() => {
    fetchRecords()
  })
  </script>
  
  <style scoped>
  .bonus-records-view {
    min-height: 100vh;
    background: #071025;
  }
  
  .bonus-content {
    max-width: 1000px;
    margin: 0 auto;
    padding: 16px;
    color: #fff;
  }
  
  /* ---- Top bar ---- */
  .top-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
    gap: 12px;
    flex-wrap: wrap;
  }
  
  .apply-btn {
    width: 150px;
    height: 48px;
    min-width: 140px;
    background-image: url('/src/assets/images/transfer-submit-btn.png');
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
    border: none;
    color: #fff;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.5px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: transform 0.2s ease, filter 0.2s ease;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
  }
  
  .apply-btn:hover {
    transform: translateY(-1px);
    filter: brightness(1.05);
  }
  
  .filter-group {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
  }
  
  .filter-btn {
    padding: 6px 16px;
    background: transparent;
    color: #B0B0B0;
    font-size: 13px;
    border: 1px solid #394665;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.2s ease;
    white-space: nowrap;
  }
  
  .filter-btn:hover {
    background: rgba(255, 255, 255, 0.05);
    color: #fff;
  }
  
  .filter-btn-active {
    background: rgba(255, 162, 0, 0.15);
    color: #FFA200;
    border-color: #FFA200;
  }
  
  /* ---- Desktop table ---- */
  .records-table-container {
    overflow: hidden;
  }
  
  .records-table {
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
    padding: 14px 0;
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
  
  .table-cell {
    flex: 1;
    padding: 0 16px;
    text-align: center;
    font-size: 13px;
  }
  
  .table-cell:first-child {
    padding-left: 24px;
    text-align: left;
  }
  
  /* ---- Mobile badges ---- */
  .status-badge {
    flex-shrink: 0;
    padding: 3px 10px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 500;
  }
  
  .badge-pending {
    background: rgba(255, 162, 0, 0.15);
    color: #FFA200;
  }
  
  .badge-success {
    background: rgba(0, 255, 136, 0.12);
    color: #00ff88;
  }
  
  .badge-reject {
    background: rgba(255, 71, 87, 0.12);
    color: #ff4757;
  }
  
  /* ---- RWD ---- */
  @media (max-width: 768px) {
    .bonus-content {
      padding: 12px;
    }
  
    .top-bar {
      flex-direction: column;
      align-items: stretch;
    }
  
    .apply-btn {
      justify-content: center;
    }
  
    .filter-group {
      justify-content: center;
    }
  }
  </style>
  