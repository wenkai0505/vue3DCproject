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
        <div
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
        </div>

        <!-- 標題 -->
        <h2 class="text-white text-center text-2xl font-bold mb-6">責任博彩</h2>

        <!-- 內容區域 -->
        <div class="text-white overflow-y-auto flex-1">
          <div class="space-y-4">
            <p class="text-sm leading-relaxed">
              對於大多數人來說，賭博是一個娛樂休閒和具娛樂性的活動，然而，對於另一些人來說，博弈有負面影響。我們對「小賭怡情、適可而止」的宗旨非常重視。我們希望我們的顧客在投注時得到娛樂，但也希望賭博不會影響到他們的財政狀況和生活。<br /><br />

              博彩調查問卷：<br /><br />

              本公司一直積極努力為玩家提供一個優質的娛樂平臺。這些問題設置的目的在於，我們已經設置升級了多項安全設施來確保我們遊戲的公平公正。我們鼓勵客戶通過回答我們的問卷來瞭解客戶對博彩的危害問題的狀況:<br /><br />

              如果閣下想瞭解自己是否已成為問題者，可回答以下問題以尋找答案：<br />
              1.會因為躲避工作和學習來進行賭博嗎？<br />
              2.您參與博彩是否為了逃避沉悶或不快的生活？<br />
              3.您在注金投注完時，是否感覺錢已經丟掉或者說要儘快的再次下注？<br />
              4.您會一直賭博直到您的錢都輸完才方肯罷休嗎？<br />
              5.您是否刻意隱瞞過您在博彩中花費的時間和資金呢？<br />
              6.您是否有人批評過您的賭博行為？<br />
              7.您是否對自己的家人，朋友或愛好失去興趣？<br />
              8.您輸了後，會否馬上想把輸的錢贏回來？<br />
              9.您是否不願意花費您的賭金在其他方面呢？<br />
              10.假如您的注金全部投注完，您是否會感到儘快贏回您輸掉的資金？<br /><br />
              以上問題中所回答的「是」愈多(有沒有一個標準？例如5題或以上表示你可能是病態賭徒")，則代表愈有機會遇上賭博問題，甚至成為問題賭博者，我們建議您:<br />
              1.把博彩當做一種娛樂休閒項目<br />
              2.避免連續的損失<br />
              3.對博彩有自己的認識<br />
              4.合理安排自己在博彩中的時間和精力<br /><br />

              年齡限制：<br /><br />
              我們的遊戲規則不允許任何未滿18歲的人士向我們投注或領獎。如果您未滿18歲，請馬上退出網站。<br /><br />
              家長控制：<br /><br />
              對於家裡有未成年人士的客戶，我們鼓勵他們安裝保護兒童軟體，來限制未成年家庭成員接觸成人或賭博網站。此外，我們也確保我們的廣告和促銷宣傳活動並非以未成年人士為物件。<br /><br />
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
