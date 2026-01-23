<template>
  <div class="referral-center min-h-screen p-4 md:p-8 space-y-6">
    <div class="share-card bg-[#0F1A36] border border-[#2F4577] rounded-2xl p-6 flex flex-col gap-4">
      <div class="flex flex-col gap-2">
        <div class="text-[#F9B156] text-[16px] font-semibold">推薦中心</div>
        <div class="text-white text-[12px]">分享自己的邀請碼，讓親友直接註冊</div>
      </div>
      <div class="flex flex-col gap-3">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p class="text-[#ABABAB] text-xs">邀請碼</p>
            <p class="text-white text-[20px] font-bold tracking-widest">{{ shareCode }}</p>
          </div>
        </div>
        <div class="link-section">
          <div class="text-[#ABABAB] text-xs">分享連結</div>
          <div class="flex items-center gap-2 flex-wrap">
            <div class="link-box flex-1 text-[12px] md:text-sm bg-[#0B1222] border border-[#2F4577] rounded-lg px-3 py-2 break-all text-white">
              {{ shareLink || '請先登入以取得邀請碼' }}
            </div>
            <button
              class="copy-btn px-4 py-2 rounded-lg bg-gradient-to-r from-[#F9B156] to-[#ECA53B] text-[12px] font-semibold text-black"
              :disabled="!shareLink"
              @click="copyShareLink"
            >
              複製連結
            </button>
          </div>
        </div>
        <div class="qr-section flex flex-col md:flex-row items-center gap-4">
          <div>
            <p class="text-[#ABABAB] text-xs">掃碼即開啟註冊頁</p>
            <div class="qr-wrapper border border-dashed border-[#2F4577] rounded-[22px]">
              <template v-if="qrCodeUrl">
                <img
                  :src="qrCodeUrl"
                  alt="QR Code"
                  class="w-[150px] h-[150px] rounded-[18px] bg-white p-2"
                />
              </template>
              <div
                v-else
                class="w-[150px] h-[150px] bg-[#071025] rounded-[18px] flex items-center justify-center text-[#555]"
              >
                生成中...
              </div>
            </div>
          </div>
          <div class="text-white text-xs md:text-sm leading-relaxed">
            將 QR Code 分享給好友，對方在註冊時系統會自動綁定你的推薦人。推薦成功即可在列表中看到該用戶及其下線的今天統計。
          </div>
        </div>
      </div>
    </div>

      <div class="referral-list-card bg-[#0F1A36] border border-[#2F4577] rounded-2xl p-6 space-y-4">
        <div class="flex items-center justify-between text-white text-sm font-semibold">
          <span>推薦用戶明細</span>
          <span class="text-[#ABABAB]">{{ totalLabel }}</span>
        </div>

        <div class="grid grid-cols-6 text-[#ABABAB] text-[12px] md:text-xs gap-2 border-b border-[#2F4577] pb-3">
          <span>層級</span>
          <span>帳號</span>
          <span>直系推薦人</span>
          <span class="col-span-2 text-center">今日投注</span>
          <span class="text-right">今日入金</span>
        </div>

        <div v-if="loading" class="text-white text-center py-6">資料載入中...</div>
        <div v-else-if="!groupedReferrals.length" class="text-[#777] text-center py-6">尚未推薦任何用戶</div>
        <div v-else class="space-y-3">
          <template v-for="group in groupedReferrals" :key="`group-${group.parent.uid}`">
            <div
              class="grid grid-cols-6 gap-2 items-center text-white text-[13px] md:text-sm bg-[#071025] border border-[#1B2650] rounded-xl px-3 py-3"
            >
              <div class="flex flex-col gap-1">
                <span class="text-[#F9B156]">{{ group.parent.hierarchy_label }}</span>
                <span class="text-[#ABABAB] text-[11px]">{{ levelLabel(group.parent.level) }}</span>
              </div>
              <div>{{ group.parent.account_name }}</div>
              <div class="text-[#ABABAB] text-[11px]">{{ group.parent.parent_account_name || '-' }}</div>
              <div class="col-span-2 text-center">
                <div class="text-[#F9B156] text-[14px]">{{ formatAmount(group.parent.bet_amount) }}</div>
                <div class="text-[#ABABAB] text-[11px]">投注量</div>
              </div>
              <div class="text-right">
                <div class="text-[#8BF5FF] text-[14px]">{{ formatAmount(group.parent.deposit_amount) }}</div>
                <div class="text-[#ABABAB] text-[11px]">入金</div>
              </div>
            </div>
            <div
              v-for="child in group.children"
              :key="`child-${child.uid}`"
              class="child-row grid grid-cols-6 gap-2 items-center text-white text-[13px] md:text-sm bg-[#0B142B] border border-[#1B2650] rounded-xl px-3 py-3"
            >
              <div class="flex flex-col gap-1">
                <span class="text-[#F9B156]">{{ child.hierarchy_label }}</span>
                <span class="text-[#ABABAB] text-[11px]">{{ levelLabel(child.level) }}</span>
              </div>
              <div class="flex items-center gap-2 pl-4">
                <span class="text-[#8BF5FF]">|–</span>
                <span>{{ child.account_name }}</span>
              </div>
              <div class="text-[#ABABAB] text-[11px]">{{ group.parent.account_name }}</div>
              <div class="col-span-2 text-center">
                <div class="text-[#F9B156] text-[14px]">{{ formatAmount(child.bet_amount) }}</div>
                <div class="text-[#ABABAB] text-[11px]">投注量</div>
              </div>
              <div class="text-right">
                <div class="text-[#8BF5FF] text-[14px]">{{ formatAmount(child.deposit_amount) }}</div>
                <div class="text-[#ABABAB] text-[11px]">入金</div>
              </div>
            </div>
          </template>
        </div>

        <div class="pagination flex items-center justify-between text-white text-[12px]">
          <button
            class="px-3 py-2 border border-[#2F4577] rounded-lg"
            :disabled="page === 1"
            @click="changePage(page - 1)"
          >
            上一頁
          </button>
          <span>第 {{ page }} / {{ pages }} 頁</span>
          <button
            class="px-3 py-2 border border-[#2F4577] rounded-lg"
            :disabled="page === pages"
            @click="changePage(page + 1)"
          >
            下一頁
          </button>
        </div>
      </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useUserStore } from '@/stores/user'
import { formatMoney } from '@/lib/utils'
import { getUserReferredList, type ReferralListItem } from '@/lib/frontend_api'

const userStore = useUserStore()
const referrals = ref<ReferralListItem[]>([])
const loading = ref(false)
const page = ref(1)
const limit = ref(12)
const total = ref(0)

const shareCode = computed(() => {
  if (userStore.userData?.share_code) {
    return userStore.userData.share_code
  }
  if (typeof window === 'undefined') {
    return ''
  }
  return localStorage.getItem('share_code') || ''
})

const shareLink = computed(() => {
  if (!shareCode.value || typeof window === 'undefined') return ''
  const origin = window.location.origin
  return `${origin}?share_code=${encodeURIComponent(shareCode.value)}`
})

const qrCodeUrl = computed(() => {
  if (!shareLink.value) return ''
  const encoded = encodeURIComponent(shareLink.value)
  return `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encoded}`
})

const pages = computed(() => {
  return total.value > 0 ? Math.max(1, Math.ceil(total.value / limit.value)) : 1
})

const totalLabel = computed(() => {
  return `共 ${total.value} 筆推薦`
})

const loadReferrals = async () => {
  loading.value = true
  try {
    const response = await getUserReferredList(page.value, limit.value)
    referrals.value = response.data.list
    total.value = response.data.total
  } catch (error) {
    console.error('讀取推薦資料失敗', error)
  } finally {
    loading.value = false
  }
}

const changePage = (next: number) => {
  if (next < 1 || next > pages.value) return
  page.value = next
  loadReferrals()
}

const copyShareLink = async () => {
  if (!shareLink.value || typeof navigator === 'undefined' || !navigator.clipboard) return
  try {
    await navigator.clipboard.writeText(shareLink.value)
    // eslint-disable-next-line no-alert
    alert('連結已複製')
  } catch (error) {
    console.error('複製失敗', error)
  }
}

const formatAmount = (value: number) => {
  const amount = formatMoney(value)
  return amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

const levelLabel = (level: number) => {
  return level === 1 ? '直屬用戶' : '次層用戶'
}

const groupedReferrals = computed(() => {
  const groups: { parent: ReferralListItem; children: ReferralListItem[] }[] = []
  const parentMap = new Map<number, { parent: ReferralListItem; children: ReferralListItem[] }>()

  referrals.value.forEach((item) => {
    if (item.level === 1) {
      const group = { parent: item, children: [] as ReferralListItem[] }
      groups.push(group)
      parentMap.set(item.uid, group)
    } else if (item.level === 2) {
      const parentGroup = parentMap.get(item.parent_uid)
      if (parentGroup) {
        parentGroup.children.push(item)
      }
    }
  })

  return groups
})

onMounted(() => {
  loadReferrals()
})
</script>

<style scoped>
.share-card,
.referral-list-card {
  box-shadow: 0px 6px 24px rgba(4, 11, 26, 0.5);
}

.link-section .link-box {
  max-width: 100%;
}

.copy-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.child-row {
  padding-left: 1.5rem;
}
</style>
