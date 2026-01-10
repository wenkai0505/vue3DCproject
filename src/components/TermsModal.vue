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
        <h2 class="text-white text-center text-2xl font-bold mb-6">服務條款</h2>

        <!-- 內容區域 -->
        <div class="text-white overflow-y-auto flex-1">
          <div class="space-y-4">
            <p class="text-sm leading-relaxed">
              歡迎您加入【PP娛樂】會員並使用【PP娛樂】所提供之各項會員服務。為保障您的權益，請詳細閱讀本服務條款所有內容，尤其當您在勾選「同意會員條款」，並註冊完成或開始使用本服務時，即視為您已經詳細閱讀、了解本服務條款，並同意遵守以下服務條款之約定。
            </p>

            <h3 class="text-xl font-semibold">一、遵守會員規範及法律規定：</h3>
            <p class="text-sm leading-relaxed">
              您了解您註冊成為會員後，即可使用PP娛樂所提供之各項服務(以下稱本服務)。當會員使用本服務時，即表示除了同意遵守本服務條款外，還同意接受PP娛樂對PP娛樂會員規範(包括各項遊戲規則、球賽投注規則、公告及注意事項等)及相關法令規定之拘束，本公司所有產品與客戶服務、軟件系統、網絡架構等相關業務事宜，皆由菲律賓政府所授權和監管之合法線上娛樂公司，使用本服務之會員請遵守使用者當地法令之許可，如有違反之情事恕非本服務之負責範圍。
            </p>

            <h3 class="text-xl font-semibold">二、服務簡介：</h3>
            <p class="text-sm leading-relaxed">
              (一)本公司旨在創造一個『安全可靠』、『即時便利』、『公平公正』、『專業營運』的優質娛樂服務平台，強調的是讓會員不受時空的限制，24小時隨時上線就可以參與一個公平公正的遊戲，亦可以享受到與世界各地玩家切磋的樂趣，我們秉持以客為尊的態度，不斷開發創新及了解客戶需求是本公司引以為傲的經營理念，冀望能創造出嶄新的娛樂價值以及達到多方普及的目的，成為具有領導指標性的娛樂網站。<br /><br />

              (二)虛擬貨幣銀行服務：本公司提供網路金流付費平台，你所購買的點數將可享受符合本公司平台的服務。若您使用虛偽不正之方式進行「儲值」，本公司也將保留隨時終止您會員資格及使用各項服務之權利。
            </p>

            <h3 class="text-xl font-semibold">三、真實登錄義務：</h3>
            <p class="text-sm leading-relaxed">
              基於本公司所提供之各項服務，您同意於註冊時依註冊申請程序所提示之項目，登錄您本人正確、真實及完整之個人資料並且於託售前任何時間與平台方認證資料使否為真實本人使用；當您的個人資料有異動時，請立即更新，以維持您個人資料之正確、真實及完整。如因您登錄不實資料或冒用他人名義以致於侵害他人之權利或違法時，應自負法律責任；並同意您所提供之個人資料不實或個人資料有異動但沒有更新以致於與原登錄之資料不符時，本公司有權隨時終止您的會員資格及使用各項會員服務之權利。
            </p>

            <h3 class="text-xl font-semibold">四、服務之停止與更改：</h3>
            <p class="text-sm leading-relaxed">
              1.會員登錄之資料不實。<br /><br />

              2.未滿18歲者<br /><br />

              3.使用他人的名義申請本服務。<br /><br />

              4.違反遊戲公平原則。<br /><br />

              5.參與遊戲或比賽時，故意鑽研系統漏洞或利用遊戲弱點以影響結果。<br /><br />

              6.本公司不允許不公平的下注方式、雙邊下注、無風險下注及任何無風險解凍之下注方式，如有發現上述問題之玩家，本公司有終止玩家帳號使用之權力。如有任何爭議問題，本公司有最終決定權。無論任何情形，就停止或更改服務或終止會員帳戶服務所可能產生之困擾、不便或損害，本服務對任何會員或第三人均不負任何責任。<br /><br />

              7.本公司對於任何個人或團體及外掛軟件程式同時在同一項目投注相同內容的注單，外掛程式對任何遊戲項目進行，體育走地單、攻擊單、出貨單、打洞單、真人遊戲算牌套利。以上違規將會無限期扣押/除點數，「絕對執行、僥倖者請三思」，本公司有最終決定權不得異議！<br /><br />

              8.PP娛樂的所有優惠特為玩家而設，如發現任何團體或個人，以不誠實方式套取紅利或任何威脅、濫用公司優惠等行為，公司保留凍結、取消該團體或個人帳戶及帳戶結餘的權利。<br /><br />

              9.PP娛樂不允許會員有多個帳號或同IP使用不同帳號等情況，PP娛樂有權將會員帳號凍結及盈利收回，恕不退回本金，會員帳號將永久凍結。PP娛樂有最終解釋權。無論任何情形，就停止或更改服務或終止會員帳戶服務所可能產生之困擾、不便或損害，本服務對任何會員或第三人均不負任何責任。<br /><br />
              10.PP娛樂的所有優惠特為玩家而設，為避免對文字理解差異，活動如有任何異動，本公司有權在任何時間，修改暫停或取消優惠活動。<br /><br />

              11.違反本服務條款時。<br /><br />

              如有發現上述問題之玩家，PP娛樂有終止玩家帳號使用之權力；如有獲獎資格經核對證件發生上述問題，則取消獲獎資格。如有任何爭議問題，PP娛樂有最終決定權。無論任何情形，停止、更改服務或終止會員帳戶服務所可能產生之困擾、不便或損害，本服務對任何會員或第三人均不負任何責任。
            </p>

            <h3 class="text-xl font-semibold">五、服務暫停或中斷：</h3>
            <p class="text-sm leading-relaxed">
              (一)本公司於下列情形之一時，得暫停或中斷本服務之全部或一部，對於使用者不負擔任何賠償責任：<br /><br />

              1.對於本服務相關系統設備進行遷移、更換或維護時。<br /><br />

              2.因不可歸責於本公司所造成服務停止或中斷。<br /><br />

              3.因不可抗力所造成服務停止或中斷<br /><br />

              (二)如因本公司對於本網站相關系統設備進行遷移、更換或維護而必須暫停或中斷全部或一部之服務時，本公司於暫停或中斷前將以電子郵件通知或於本網站上公告。<br /><br />

              (三)對於本服務之暫停或中斷，可能造成您使用上的不便、資料遺失或其他經濟及時間上之損失，您平時應採取適當的防護措施，以保障您的權益。
            </p>

            <h3 class="text-xl font-semibold">六、保管義務：</h3>
            <p class="text-sm leading-relaxed">
              會員有義務妥善保管在本網站之帳號與密碼，並為此組帳號與密碼登入系統後所進行之一切活動負責。為維護會員自身權益，請勿將帳號與密碼洩露或提供予第三人知悉，或出借或轉讓他人使用。
            </p>

            <h3 class="text-xl font-semibold">七、同意各項球賽及遊戲規則：</h3>

            <p class="text-sm leading-relaxed">
              會員有義務妥善保管在本網站之帳號與密碼，並為此組帳號與密碼登入系統後所進行之一切活動負責。為維護會員自身權益，請勿將帳號與密碼洩露或提供予第三人知悉，或出借或轉讓他人使用。
            </p>

            <h3 class="text-xl font-semibold">七、同意各項球賽及遊戲規則：</h3>

            <p class="text-sm leading-relaxed">
              為避免使用者於本平台投注球賽或遊戲時產生爭議，各項規則於遊戲中心和球賽中心均有詳細說明，請務必詳細閱讀本服務所定之各項規則，會員一經開始使用本服務，即被視為已接受所有之規定。
            </p>

            <h3 class="text-xl font-semibold">八、會員規範之增訂及修改：</h3>

            <p class="text-sm leading-relaxed">
              本服務條款如有增訂或修改，您同意自該修訂條款於本網站公告之時起受其拘束，本網站將不對會員個別通知。如您於公告後繼續使用本服務，則視為您已經同意該修訂條款。
            </p>

            <h3 class="text-xl font-semibold">九、隱私權聲明：</h3>

            <p class="text-sm leading-relaxed">
              我們致力為客戶保護隱私並提供一個最安全的遊戲平臺，我們在此網站搜集的資料將會為您提供最卓越的服務，我們不會出賣或租賃您的個人資料給第三方，客戶所提供的個人資料均經過SSL128加密技術處理，並儲存在安全的、非公開的作業系統，對於有機會接觸客戶的個人資料的協助夥伴也必需遵守我們訂立的隱私保密規則。
            </p>

            <h3 class="text-xl font-semibold">十、免責聲明：</h3>

            <p class="text-sm leading-relaxed">
              部份地區或國家法律尚未明定線上博彩的合法性問題，甚至某些地區或國家已明確規範線上博彩為非法行為。我們無意邀請任何人在這些地區或國家非法使用本服務平台。使用者必需確定在您所居住的地區或國家使用線上博彩是否合法，並負完全的責任，使用本服務之會員請遵守使用者當地法令之許可，如有違反之情事恕非本公司之負責範圍。
            </p>

            <h3 class="text-xl font-semibold">十一、不肖註冊會員停止服務：</h3>

            <p class="text-sm leading-relaxed">
              1.為防止有心人士利用本娛樂城作為詐騙工具，如利用本娛樂城進行任何洗錢詐騙行為,本娛樂城有權利永久終止會員服務,不另行通知。
            </p>

            <p class="text-sm leading-relaxed">
              2.近來有不肖註冊會員冒用本公司名稱、平台儲值系統進行詐騙犯罪！嚴重影響本公司聲譽。本公司在此鄭重聲明，對於類似不法行為，本公司會全力配合並提供執法單位：嫌疑人詳細資訊及IP位址，請宵小自重，勿以身試法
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
