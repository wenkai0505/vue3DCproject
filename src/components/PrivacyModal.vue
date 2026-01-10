<template>
  <Teleport to="body">
    <div
      v-if="isVisible"
      class="modal-overlay fixed inset-0 z-50 flex items-center justify-center"
      @click="handleBackdropClick"
    >
      <div
        class="modal-content bg-[#394665] rounded-2xl px-6 py-8 max-w-2xl w-full mx-4 max-h-[80vh] overflow-hidden flex flex-col relative"
        @click.stop
      >
        <!-- 關閉按鈕 -->
        <button
          @click="closeModal"
          class="absolute top-4 right-4 text-white hover:text-gray-200 transition-colors z-10"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <!-- 標題 -->
        <h2 class="text-white text-center text-2xl font-bold mb-6">免責聲明</h2>

        <!-- 內容區域 -->
        <div class="text-white overflow-y-auto flex-1">
          <div class="space-y-4">
            <p class="text-sm leading-relaxed">
              享用本公司提供的服務是會員本人的意願，其風險應由會員本人承擔。參與本公司服務的同時就說明會員認同本公司所提供的服務是正常、合理、公正、公平的。<br /><br />

              如果按照會員當地法律博彩屬不合法行為，本公司不提倡您參與我們的服務。在博彩被視為不合法行為的任何國家本公司不提倡其國民加入。如果會員因為參與本公司的服務而觸犯當地之法律，本公司不負任何責任。<br /><br />

              雖然我們盡力確保網站提供24小時服務，但如果出於不可抗拒的因素使您無法訪問網站（例如，服務器遭受攻擊，海底光纜遭到破壞等），本公司概不負責。或是由於第三方對公司網站和信息提供的服務（比如無線通訊的提供者等）而導致的拖延、違約、或不提供服務的情況，本公司不提供擔保也不承擔責任。<br /><br />
            </p>

            <h2 class="text-white text-center text-2xl font-bold mb-6">
              本公司不對以下情況承擔責任（無論直接或間接產生）：
            </h2>

            <p class="text-sm leading-relaxed">
              1. 利潤的損失<br /><br />

              2. 生意的損失<br /><br />

              3. 收入的損失<br /><br />

              4. 機會的損失<br /><br />

              5. 數據的損失<br /><br />

              6. 商譽或名譽的損失<br /><br />

              7. 任何特殊的、間接的或後續的損失<br /><br />

              本公司對目前所提供的服務不提供任何明示或暗示的擔保，也不對其服務質量，適用性，完整性或精確性提供任何擔保和解釋。<br /><br />

              本公司絕對有權臨時或永久性地立即暫停，終止，修改，刪除或添加服務內容，而無需通知會員，對因其而產生的任何損失本公司概不負責。<br /><br />

              網站內的部分資訊與其發佈的日期和時間是相關的。所以，在特定日期時間之後，相關資訊可能已不再準確真實，本公司亦不承諾會更新該項目，因為其時效性而造成的損失，本公司亦不負任何責任。
            </p>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

interface Props {
  modelValue: boolean
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const isVisible = ref(props.modelValue)

watch(
  () => props.modelValue,
  (newValue) => {
    isVisible.value = newValue
  },
)

const closeModal = () => {
  isVisible.value = false
  emit('update:modelValue', false)
}

const handleBackdropClick = () => {
  closeModal()
}
</script>

<style scoped>
.modal-overlay {
  background-color: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(2px);
}

/* 自定義滾動條樣式 */
.modal-content div::-webkit-scrollbar {
  width: 6px;
}

.modal-content div::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
}

.modal-content div::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 3px;
}

.modal-content div::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}
</style>
