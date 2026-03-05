<template>
  <div class="deposit w-full bg-[#071025] min-h-screen">
    <!-- 手機版 Header -->
    <MobilePageHeader title="充值" />
    <img
      src="@/assets/images/page_deposit_withdraw_bg.png"
      alt="notis-bg"
      class="fixed bottom-0 right-0 opacity-10"
    />
    <div class="md:p-8 p-4 relative z-1">
      <!-- 上方六張卡片 -->
      <!-- 電腦版 -->
      <div class="hidden md:grid grid-cols-6 gap-4 mb-6">
        <!-- ATM-V卡片 -->
        <!-- <div class="payment-card" @click="selectPaymentType('atm-v')">
        <div class="payment-card-content">
          <div
            :class="[
              'content px-4 py-6 flex flex-col items-center justify-center',
              selectedPaymentType === 'atm-v' ? 'active' : '',
            ]"
          >
            <div class="mb-2">
              <img src="/src/assets/images/usdt-icon.png" alt="ATM-V" class="w-12 h-12" />
            </div>
            <div class="text-white text-sm font-medium">ATM - V</div>
          </div>
          <div :class="['frame', selectedPaymentType === 'atm-v' ? 'active' : '']"></div>
        </div>
      </div> -->

        <!-- ATM-P卡片 -->
        <!-- <div class="payment-card" @click="selectPaymentType('atm-p')">
        <div class="payment-card-content">
          <div
            :class="[
              'content px-4 py-6 flex flex-col items-center justify-center',
              selectedPaymentType === 'atm-p' ? 'active' : '',
            ]"
          >
            <div class="mb-2">
              <img src="/src/assets/images/usdt-icon.png" alt="ATM-P" class="w-12 h-12" />
            </div>
            <div class="text-white text-sm font-medium">ATM - P</div>
          </div>
          <div :class="['frame', selectedPaymentType === 'atm-p' ? 'active' : '']"></div>
        </div>
      </div> -->

        <!-- ATM-R卡片 -->
        <!-- <div class="payment-card" @click="selectPaymentType('atm-r')">
        <div class="payment-card-content">
          <div
            :class="[
              'content px-4 py-6 flex flex-col items-center justify-center',
              selectedPaymentType === 'atm-r' ? 'active' : '',
            ]"
          >
            <div class="mb-2">
              <img src="/src/assets/images/usdt-icon.png" alt="ATM-R" class="w-12 h-12" />
            </div>
            <div class="text-white text-sm font-medium">ATM - R</div>
          </div>
          <div :class="['frame', selectedPaymentType === 'atm-r' ? 'active' : '']"></div>
        </div>
      </div> -->

        <!-- 信用卡-W卡片 -->
        <!-- <div class="payment-card" @click="selectPaymentType('credit-w')">
        <div class="payment-card-content">
          <div
            :class="[
              'content px-4 py-6 flex flex-col items-center justify-center',
              selectedPaymentType === 'credit-w' ? 'active' : '',
            ]"
          >
            <div class="mb-2">
              <img src="/src/assets/images/usdt-icon.png" alt="信用卡-W" class="w-12 h-12" />
            </div>
            <div class="text-white text-sm font-medium">信用卡 - W</div>
          </div>
          <div :class="['frame', selectedPaymentType === 'credit-w' ? 'active' : '']"></div>
        </div>
      </div> -->

        <!-- 超商儲值卡片 -->
        <!-- <div class="payment-card" @click="selectPaymentType('convenience-store')">
        <div class="payment-card-content">
          <div
            :class="[
              'content px-4 py-6 flex flex-col items-center justify-center',
              selectedPaymentType === 'convenience-store' ? 'active' : '',
            ]"
          >
            <div class="mb-2">
              <img src="/src/assets/images/usdt-icon.png" alt="超商儲值" class="w-12 h-12" />
            </div>
            <div class="text-white text-sm font-medium">超商儲值</div>
          </div>
          <div
            :class="['frame', selectedPaymentType === 'convenience-store' ? 'active' : '']"
          ></div>
        </div>
      </div> -->

        <!-- 線下-USDT卡片 -->
        <!-- <div class="payment-card" @click="selectPaymentType('offline-usdt')">
          <div class="payment-card-content">
            <div
              :class="[
                'content px-4 py-6 flex flex-col items-center justify-center',
                selectedPaymentType === 'offline-usdt' ? 'active' : '',
              ]"
            >
              <div class="mb-2">
                <img src="/src/assets/images/usdt-icon.png" alt="線下-USDT" class="w-12 h-12" />
              </div>
              <div class="text-white text-sm font-medium">線下-USDT</div>
            </div>
            <div :class="['frame', selectedPaymentType === 'offline-usdt' ? 'active' : '']"></div>
          </div>
        </div> -->

        <!-- ATM-A卡片 -->
        <div class="payment-card" @click="selectPaymentType('magic-red')">
          <div class="payment-card-content">
            <div
              :class="[
                'content px-4 py-6 flex flex-col items-center justify-center',
                selectedPaymentType === 'magic-red' ? 'active' : '',
              ]"
            >
              <div class="mb-2">
                <img src="/src/assets/images/coin_1.png" alt="ATM-A" class="w-12 h-12" />
              </div>
              <div class="text-white text-sm font-medium">ATM-A</div>
            </div>
            <div :class="['frame', selectedPaymentType === 'magic-red' ? 'active' : '']"></div>
          </div>
        </div>

        <!-- ATM-B卡片 -->
        <div class="payment-card" @click="selectPaymentType('tf21pay')">
          <div class="payment-card-content">
            <div
              :class="[
                'content px-4 py-6 flex flex-col items-center justify-center',
                selectedPaymentType === 'tf21pay' ? 'active' : '',
              ]"
            >
              <div class="mb-2">
                <img src="/src/assets/images/coin_2.png" alt="ATM-B" class="w-12 h-12" />
              </div>
              <div class="text-white text-sm font-medium">ATM-B</div>
            </div>
            <div :class="['frame', selectedPaymentType === 'tf21pay' ? 'active' : '']"></div>
          </div>
        </div>
      </div>

      <!-- 手機版卡片 - 可滾動 -->
      <div class="md:hidden mb-6">
        <div class="overflow-x-auto pb-2">
          <div class="flex gap-3 min-w-max">
            <!-- 線下-USDT卡片 -->
            <!-- <div
              class="payment-card-mobile flex-shrink-0"
              @click="selectPaymentType('offline-usdt')"
            >
              <div
                :class="[
                  'payment-card-content-mobile',
                  selectedPaymentType === 'offline-usdt' ? 'active' : '',
                ]"
              >
                <div class="content-mobile px-3 py-4 flex flex-col items-center justify-center">
                  <div class="mb-2">
                    <img src="/src/assets/images/usdt-icon.png" alt="線下-USDT" class="w-8 h-8" />
                  </div>
                  <div class="text-white text-xs font-medium text-center">線下-USDT</div>
                </div>
                <div
                  :class="['frame-mobile', selectedPaymentType === 'offline-usdt' ? 'active' : '']"
                ></div>
              </div>
            </div> -->

            <!-- ATM-A卡片 -->
            <div class="payment-card-mobile flex-shrink-0" @click="selectPaymentType('magic-red')">
              <div
                :class="[
                  'payment-card-content-mobile',
                  selectedPaymentType === 'magic-red' ? 'active' : '',
                ]"
              >
                <div class="content-mobile px-3 py-4 flex flex-col items-center justify-center">
                  <div class="mb-2">
                    <img src="/src/assets/images/coin_1.png" alt="ATM-A" class="w-8 h-8" />
                  </div>
                  <div class="text-white text-xs font-medium text-center">ATM-A</div>
                </div>
                <div
                  :class="['frame-mobile', selectedPaymentType === 'magic-red' ? 'active' : '']"
                ></div>
              </div>
            </div>

            <!-- ATM-B卡片 -->
            <div class="payment-card-mobile flex-shrink-0" @click="selectPaymentType('tf21pay')">
              <div
                :class="[
                  'payment-card-content-mobile',
                  selectedPaymentType === 'tf21pay' ? 'active' : '',
                ]"
              >
                <div class="content-mobile px-3 py-4 flex flex-col items-center justify-center">
                  <div class="mb-2">
                    <img src="/src/assets/images/coin_2.png" alt="ATM-B" class="w-8 h-8" />
                  </div>
                  <div class="text-white text-xs font-medium text-center">ATM-B</div>
                </div>
                <div
                  :class="['frame-mobile', selectedPaymentType === 'tf21pay' ? 'active' : '']"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 快速輸入充值標題區塊 -->
      <div class="deposit-title-container mb-4">
        <div class="deposit-title-content">
          <div class="content px-4 py-2 flex items-center justify-start">
            <h2 class="text-white text-md">快速輸入充值</h2>
          </div>
          <div class="frame"></div>
        </div>
      </div>

      <!-- 快速金額選擇區域 -->
      <!-- 電腦版 -->
      <div class="quick-amount-container mb-6 hidden md:block">
        <div class="flex items-center space-x-4 mb-4">
          <!-- 快速金額按鈕 -->
          <button
            v-for="amount in quickAmounts"
            :key="amount.value"
            @click="selectQuickAmount(amount.value)"
            :class="[
              'quick-amount-btn px-6 py-3 text-white font-medium transition-all duration-200',
              selectedAmount === amount.value ? 'active' : '',
            ]"
          >
            {{ amount.label }}
          </button>

          <!-- 清除按鈕 -->
          <button
            @click="clearAmount"
            class="clear-btn px-6 py-3 text-white font-medium transition-all duration-200"
          >
            清除
          </button>

          <!-- 金額輸入框 -->
          <div class="flex-1">
            <input
              v-model="depositAmount"
              type="text"
              placeholder="最低金額為1,000"
              class="w-full px-4 py-3 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-lg text-white text-sm focus:border-[#FFA200] focus:outline-none"
            />
          </div>
        </div>
      </div>

      <!-- 手機版 -->
      <div class="md:hidden mb-6 space-y-4">
        <!-- 快速金額按鈕 - 可滾動 -->
        <div class="overflow-x-auto pb-2">
          <div class="flex gap-3 min-w-max">
            <button
              v-for="amount in quickAmounts"
              :key="amount.value"
              @click="selectQuickAmount(amount.value)"
              :class="[
                'px-4 py-2 text-white font-medium transition-all duration-200 rounded-lg text-sm whitespace-nowrap',
                selectedAmount === amount.value
                  ? 'bg-[#ffa200] text-black'
                  : 'bg-[#232c40] border-2 border-[rgba(255,255,255,0.2)] hover:border-[#ffa200]',
              ]"
            >
              {{ amount.label }}
            </button>

            <!-- 清除按鈕 -->
            <button
              @click="clearAmount"
              class="px-4 py-2 text-white font-medium transition-all duration-200 rounded-lg text-sm whitespace-nowrap bg-[#8b4513] border-2 border-[#8b4513] hover:bg-[#a0522d]"
            >
              清除
            </button>
          </div>
        </div>

        <!-- 金額輸入框 -->
        <div>
          <label class="block text-white text-sm mb-2">充值金額</label>
          <input
            v-model="depositAmount"
            type="text"
            placeholder="最低金額為1,000"
            class="w-full px-4 py-3 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-lg text-white text-sm focus:border-[#FFA200] focus:outline-none"
          />
        </div>
      </div>

      <!-- USDT專用輸入框區域 -->
      <!-- 電腦版 -->
      <div
        v-if="selectedPaymentType === 'offline-usdt'"
        class="usdt-fields-container mb-6 hidden md:block"
      >
        <div class="grid grid-cols-2 gap-4">
          <!-- USDT錢包地址 -->
          <div>
            <label class="block text-white text-sm mb-2">USDT錢包地址（非必填）</label>
            <input
              v-model="usdtWalletAddress"
              type="text"
              placeholder="請輸入USDT錢包地址"
              class="w-full px-4 py-3 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-lg text-white text-sm focus:border-[#FFA200] focus:outline-none"
            />
          </div>

          <!-- 訂單編號 -->
          <div>
            <label class="block text-white text-sm mb-2">訂單編號（非必填）</label>
            <input
              v-model="orderNo"
              type="text"
              placeholder="請輸入訂單編號"
              class="w-full px-4 py-3 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-lg text-white text-sm focus:border-[#FFA200] focus:outline-none"
            />
          </div>
        </div>
        <div class="mt-2">
          <p class="text-yellow-400 text-sm">※ 沒填錢包請找客服手動上分</p>
        </div>
      </div>

      <!-- 手機版 -->
      <div
        v-if="selectedPaymentType === 'offline-usdt'"
        class="md:hidden mb-6 bg-[#232c40] border-2 border-[rgba(255,255,255,0.2)] rounded-lg p-4"
      >
        <div class="space-y-4">
          <!-- USDT錢包地址 -->
          <div>
            <label class="block text-white text-sm mb-2">USDT錢包地址（非必填）</label>
            <input
              v-model="usdtWalletAddress"
              type="text"
              placeholder="請輸入USDT錢包地址"
              class="w-full px-4 py-3 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-lg text-white text-sm focus:border-[#FFA200] focus:outline-none"
            />
          </div>

          <!-- 訂單編號 -->
          <div>
            <label class="block text-white text-sm mb-2">訂單編號（非必填）</label>
            <input
              v-model="orderNo"
              type="text"
              placeholder="請輸入訂單編號"
              class="w-full px-4 py-3 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-lg text-white text-sm focus:border-[#FFA200] focus:outline-none"
            />
          </div>

          <div>
            <p class="text-yellow-400 text-sm">※ 沒填錢包請找客服手動上分</p>
          </div>
        </div>
      </div>

      <!-- ATM-B專用交易類型選擇區域 -->
      <!-- 電腦版 -->
      <div
        v-if="selectedPaymentType === 'tf21pay'"
        class="tf21pay-fields-container mb-6 hidden md:block"
      >
        <div class="mb-4">
          <label class="block text-white text-sm mb-3 font-medium">選擇交易類型</label>
          <div class="grid grid-cols-2 gap-4">
            <!-- 一般轉帳 -->
            <div
              class="payment-type-option cursor-pointer"
              :class="{ 'active': selectedTf21payType === 1 }"
              @click="selectedTf21payType = 1"
            >
              <div class="flex items-center space-x-3 p-3 rounded-lg border-2 transition-all duration-200"
                   :class="selectedTf21payType === 1
                     ? 'border-[#FFA200] bg-[rgba(255,162,0,0.1)]'
                     : 'border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.05)] hover:border-[#FFA200]'">
                <div class="flex-shrink-0">
                  <div class="w-4 h-4 rounded-full border-2 flex items-center justify-center"
                       :class="selectedTf21payType === 1 ? 'border-[#FFA200]' : 'border-gray-400'">
                    <div v-if="selectedTf21payType === 1" class="w-2 h-2 rounded-full bg-[#FFA200]"></div>
                  </div>
                </div>
                <div class="flex-1">
                  <div class="text-white text-sm font-medium">一般轉帳</div>
                  <div class="text-gray-400 text-xs">銀行轉帳付款</div>
                </div>
              </div>
            </div>

            <!-- 超商CVS -->
            <div
              class="payment-type-option cursor-pointer"
              :class="{ 'active': selectedTf21payType === 3 }"
              @click="selectedTf21payType = 3"
            >
              <div class="flex items-center space-x-3 p-3 rounded-lg border-2 transition-all duration-200"
                   :class="selectedTf21payType === 3
                     ? 'border-[#FFA200] bg-[rgba(255,162,0,0.1)]'
                     : 'border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.05)] hover:border-[#FFA200]'">
                <div class="flex-shrink-0">
                  <div class="w-4 h-4 rounded-full border-2 flex items-center justify-center"
                       :class="selectedTf21payType === 3 ? 'border-[#FFA200]' : 'border-gray-400'">
                    <div v-if="selectedTf21payType === 3" class="w-2 h-2 rounded-full bg-[#FFA200]"></div>
                  </div>
                </div>
                <div class="flex-1">
                  <div class="text-white text-sm font-medium">超商CVS</div>
                  <div class="text-gray-400 text-xs">超商代碼繳費</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 交易類型說明 -->
        <div class="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-lg p-4">
          <div class="text-white text-sm">
            <div v-if="selectedTf21payType === 1" class="space-y-2">
              <div class="font-medium text-[#FFA200]">一般轉帳說明：</div>
              <div class="text-gray-300">• 選擇銀行轉帳後，系統將提供專用銀行帳戶</div>
              <div class="text-gray-300">• 請使用上述銀行帳戶進行轉帳付款</div>
              <div class="text-gray-300">• 轉帳完成後系統將自動確認並上分</div>
            </div>
            <div v-if="selectedTf21payType === 3" class="space-y-2">
              <div class="font-medium text-[#FFA200]">超商CVS說明：</div>
              <div class="text-gray-300">• 選擇超商代碼後，系統將產生繳費代碼</div>
              <div class="text-gray-300">• 持代碼至全家、OK、萊爾富等超商繳費</div>
              <div class="text-gray-300">• 繳費完成後系統將自動確認並上分</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 手機版 -->
      <div
        v-if="selectedPaymentType === 'tf21pay'"
        class="md:hidden mb-6 bg-[#232c40] border-2 border-[rgba(255,255,255,0.2)] rounded-lg p-4"
      >
        <div class="mb-4">
          <label class="block text-white text-sm mb-3 font-medium">選擇交易類型</label>
          <div class="space-y-3">
            <!-- 一般轉帳 -->
            <div
              class="payment-type-option-mobile cursor-pointer"
              :class="{ 'active': selectedTf21payType === 1 }"
              @click="selectedTf21payType = 1"
            >
              <div class="flex items-center space-x-3 p-3 rounded-lg border-2 transition-all duration-200"
                   :class="selectedTf21payType === 1
                     ? 'border-[#FFA200] bg-[rgba(255,162,0,0.1)]'
                     : 'border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.05)] hover:border-[#FFA200]'">
                <div class="flex-shrink-0">
                  <div class="w-4 h-4 rounded-full border-2 flex items-center justify-center"
                       :class="selectedTf21payType === 1 ? 'border-[#FFA200]' : 'border-gray-400'">
                    <div v-if="selectedTf21payType === 1" class="w-2 h-2 rounded-full bg-[#FFA200]"></div>
                  </div>
                </div>
                <div class="flex-1">
                  <div class="text-white text-sm font-medium">一般轉帳</div>
                  <div class="text-gray-400 text-xs">銀行轉帳付款</div>
                </div>
              </div>
            </div>

            <!-- 超商CVS -->
            <div
              class="payment-type-option-mobile cursor-pointer"
              :class="{ 'active': selectedTf21payType === 3 }"
              @click="selectedTf21payType = 3"
            >
              <div class="flex items-center space-x-3 p-3 rounded-lg border-2 transition-all duration-200"
                   :class="selectedTf21payType === 3
                     ? 'border-[#FFA200] bg-[rgba(255,162,0,0.1)]'
                     : 'border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.05)] hover:border-[#FFA200]'">
                <div class="flex-shrink-0">
                  <div class="w-4 h-4 rounded-full border-2 flex items-center justify-center"
                       :class="selectedTf21payType === 3 ? 'border-[#FFA200]' : 'border-gray-400'">
                    <div v-if="selectedTf21payType === 3" class="w-2 h-2 rounded-full bg-[#FFA200]"></div>
                  </div>
                </div>
                <div class="flex-1">
                  <div class="text-white text-sm font-medium">超商CVS</div>
                  <div class="text-gray-400 text-xs">超商代碼繳費</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 交易類型說明 -->
        <div class="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-lg p-3">
          <div class="text-white text-sm">
            <div v-if="selectedTf21payType === 1" class="space-y-1">
              <div class="font-medium text-[#FFA200]">一般轉帳說明：</div>
              <div class="text-gray-300 text-xs">• 系統將提供專用銀行帳戶進行轉帳</div>
              <div class="text-gray-300 text-xs">• 轉帳完成後自動上分</div>
            </div>
            <div v-if="selectedTf21payType === 3" class="space-y-1">
              <div class="font-medium text-[#FFA200]">超商CVS說明：</div>
              <div class="text-gray-300 text-xs">• 產生繳費代碼至超商繳費</div>
              <div class="text-gray-300 text-xs">• 繳費完成後自動上分</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 說明文字區域 -->
      <!-- <div class="info-container mb-6">
        <div class="info-content p-6">
          <p class="text-white text-sm leading-relaxed mb-4">
            您好，使用信用卡購買本公司點數，請同意購買的匯率後再進行交易，交易完成後的收據費用6%，並直接於訂單內扣除，請知悉。
          </p>
          <p class="text-white text-sm leading-relaxed mb-4">例:信用卡消費1000點，實際得940點。</p>
          <p class="text-white text-sm leading-relaxed mb-4">
            為避免信用卡資金風險，請保留信用卡交易成功及明細，若超過10分鐘未自動上分，請主動聯繫官方LINE客服查詢，謝謝。
          </p>
          <p class="text-[#FFA200] text-sm leading-relaxed">
            信用卡儲值點數，請務必使用註冊之本人信用卡進行儲值!!!
          </p>
        </div>
      </div> -->

      <!-- 操作按鈕 -->
      <!-- 電腦版 -->
      <div class="hidden md:flex justify-center space-x-6">
        <button
          @click="resetForm"
          class="reset-btn w-50 h-14 text-white font-bold text-lg transition-all duration-200 hover:brightness-110 relative overflow-hidden border-0"
        >
          <span class="relative z-10">重填</span>
        </button>
        <button
          @click="showConfirmDialog"
          :disabled="isSubmitting"
          class="submit-btn w-50 h-14 text-white font-bold text-lg transition-all duration-200 hover:brightness-110 disabled:opacity-50 relative overflow-hidden border-0"
        >
          <span class="relative z-10">{{ isSubmitting ? '處理中...' : '送出' }}</span>
        </button>
      </div>

      <!-- 手機版 -->
      <div class="md:hidden flex gap-4">
        <button
          @click="resetForm"
          class="flex-1 py-3 bg-gray-500 text-white font-medium rounded-lg transition-all duration-200 hover:bg-gray-400"
        >
          重填
        </button>
        <button
          @click="showConfirmDialog"
          :disabled="isSubmitting"
          class="flex-1 py-3 bg-[#d4af37] text-black font-medium rounded-lg transition-all duration-200 hover:bg-[#f0c040] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ isSubmitting ? '處理中...' : '送出' }}
        </button>
      </div>

      <!-- 確認彈窗 -->
      <div
        v-if="showConfirm"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        @click="closeConfirmDialog"
      >
        <div
          class="bg-[#16213e] rounded-lg p-6 max-w-lg w-full mx-4 border border-[#374151]"
          @click.stop
        >
          <div class="text-center mb-6">
            <h3 class="text-white text-xl font-bold mb-2">確認充值資訊</h3>
            <p class="text-gray-400 text-sm">請保存好以下資訊</p>
          </div>

          <div class="space-y-4 mb-6">
            <!-- USDT TRC20收款錢包 - 只有USDT充值時顯示 -->
            <div v-if="selectedPaymentType === 'offline-usdt'" class="bg-[#1a1a2e] rounded-lg p-4">
              <div class="flex items-center justify-between mb-2">
                <span class="text-white text-sm font-medium">USDT TRC20收款錢包</span>
                <button
                  @click="copyAddress(userStore.usdtTrc20Address)"
                  class="px-3 py-1 bg-[#d4af37] text-black text-xs rounded hover:bg-[#f0c040] transition-colors"
                >
                  複製地址
                </button>
              </div>
              <div class="text-gray-300 text-xs break-all font-mono">
                {{ userStore.usdtTrc20Address || '未設定' }}
              </div>
            </div>

            <!-- USDT ERC20收款錢包 - 只有USDT充值時顯示 -->
            <div v-if="selectedPaymentType === 'offline-usdt'" class="bg-[#1a1a2e] rounded-lg p-4">
              <div class="flex items-center justify-between mb-2">
                <span class="text-white text-sm font-medium">USDT ERC20收款錢包</span>
                <button
                  @click="copyAddress(userStore.usdtErc20Address)"
                  class="px-3 py-1 bg-[#d4af37] text-black text-xs rounded hover:bg-[#f0c040] transition-colors"
                >
                  複製地址
                </button>
              </div>
              <div class="text-gray-300 text-xs break-all font-mono">
                {{ userStore.usdtErc20Address || '未設定' }}
              </div>
            </div>

            <!-- 充值金額資訊 -->
            <div class="bg-[#1a1a2e] rounded-lg p-4">
              <div class="text-white text-sm font-medium mb-2">充值金額資訊</div>
              <div class="space-y-1">
                <template v-if="selectedPaymentType === 'offline-usdt'">
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">充值金額:</span>
                    <span class="text-yellow-400">{{ formatDepositAmount }} USDT</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">目前匯率:</span>
                    <span class="text-white">1 USDT = {{ userStore.usdtRate }} TWD</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">約等於:</span>
                    <span class="text-green-400">{{ formatTwdAmount }} TWD</span>
                  </div>
                </template>
                <template v-else-if="selectedPaymentType === 'magic-red'">
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">充值金額:</span>
                    <span class="text-yellow-400"
                      >TWD {{ depositAmount.replace(/,/g, '') || '0' }}</span
                    >
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">充值方式:</span>
                    <span class="text-white">ATM-A</span>
                  </div>
                </template>
                <template v-else-if="selectedPaymentType === 'tf21pay'">
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">充值金額:</span>
                    <span class="text-yellow-400"
                      >TWD {{ depositAmount.replace(/,/g, '') || '0' }}</span
                    >
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">充值方式:</span>
                    <span class="text-white">ATM-B</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">交易類型:</span>
                    <span class="text-white">{{ getTf21payTypeName(selectedTf21payType) }}</span>
                  </div>
                  <div v-if="selectedTf21payType === 3" class="mt-2 p-2 bg-blue-900 bg-opacity-20 rounded border border-blue-600">
                    <div class="text-blue-400 text-xs">
                      ※ 確認後將取得繳費代碼，請至超商完成繳費
                    </div>
                  </div>
                </template>
              </div>
            </div>
          </div>

          <div class="flex gap-3">
            <button
              @click="closeConfirmDialog"
              class="flex-1 px-4 py-2 bg-[#374151] text-white rounded-lg hover:bg-[#4b5563] transition-colors"
            >
              取消
            </button>
            <button
              @click="confirmDeposit"
              :disabled="isSubmitting"
              class="flex-1 px-4 py-2 bg-[#d4af37] text-black rounded-lg hover:bg-[#f0c040] transition-colors disabled:opacity-50"
            >
              {{ isSubmitting ? '處理中...' : '確認充值' }}
            </button>
          </div>
        </div>
      </div>

      <!-- 成功結果彈窗 -->
      <div
        v-if="showResultModal"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        @click="closeResultModal"
      >
        <div
          class="bg-[#16213e] rounded-lg p-6 max-w-md w-full mx-4 border border-[#374151]"
          @click.stop
        >
          <div class="text-center">
            <div class="mb-4">
              <div
                class="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <svg
                  class="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
              </div>
              <h3 class="text-white text-xl font-bold mb-2">訂單建立成功</h3>
            </div>

            <div class="bg-[#1a1a2e] rounded-lg p-4 mb-6 text-left">
              <div class="text-white text-sm space-y-2">
                <div class="flex justify-between">
                  <span class="text-gray-400">訂單ID:</span>
                  <span>{{ orderResult?.order_id }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">訂單編號:</span>
                  <span>{{ orderResult?.order_no }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">充值金額:</span>
                  <span class="text-yellow-400"
                    >USDT {{ formatAmount(orderResult?.amount || 0) }} (匯率：{{
                      userStore.usdtRate
                    }})</span
                  >
                </div>
                <div v-if="orderResult?.usdt_wallet_address" class="flex justify-between">
                  <span class="text-gray-400">錢包地址:</span>
                  <span class="text-xs break-all">{{ orderResult.usdt_wallet_address }}</span>
                </div>
              </div>
            </div>

            <button
              @click="closeResultModal"
              class="w-full px-4 py-2 bg-[#d4af37] text-black rounded-lg hover:bg-[#f0c040] transition-colors font-medium"
            >
              確認
            </button>
          </div>
        </div>
      </div>

      <!-- ATM-A成功結果彈窗 -->
      <div
        v-if="showMagicRedResultModal"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        @click="closeMagicRedResultModal"
      >
        <div
          class="bg-[#16213e] rounded-lg p-6 max-w-md w-full mx-4 border border-[#374151]"
          @click.stop
        >
          <div class="text-center">
            <div class="mb-4">
              <div
                class="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <svg
                  class="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
              </div>
              <h3 class="text-white text-xl font-bold mb-2">ATM-A充值訂單建立成功</h3>
            </div>

            <div class="bg-[#1a1a2e] rounded-lg p-4 mb-6 text-left">
              <div class="text-white text-sm space-y-2">
                <div class="flex justify-between">
                  <span class="text-gray-400">訂單編號:</span>
                  <span>{{ magicRedOrderResult?.order_no }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">充值金額:</span>
                  <span class="text-yellow-400"
                    >TWD {{ formatAmount(magicRedOrderResult?.amount || 0) }}</span
                  >
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">交易編號:</span>
                  <span>{{ magicRedOrderResult?.trade_no }}</span>
                </div>
              </div>
            </div>

            <p class="text-gray-300 text-sm mb-6">充值訂單創建成功！可至交易明細查看</p>

            <div class="flex gap-3">
              <button
                @click="closeMagicRedResultModal"
                class="flex-1 px-4 py-2 bg-[#374151] text-white rounded-lg hover:bg-[#4b5563] transition-colors"
              >
                關閉
              </button>
              <button
                @click="openMagicRedPage"
                class="flex-1 px-4 py-2 bg-[#d4af37] text-black rounded-lg hover:bg-[#f0c040] transition-colors font-medium"
              >
                查看
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- ATM-B成功結果彈窗 -->
      <div
        v-if="showTf21payResultModal"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        @click="closeTf21payResultModal"
      >
        <div
          class="bg-[#16213e] rounded-lg p-6 max-w-md w-full mx-4 border border-[#374151]"
          @click.stop
        >
          <div class="text-center">
            <div class="mb-4">
              <div
                class="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <svg
                  class="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
              </div>
              <h3 class="text-white text-xl font-bold mb-2">ATM-B充值訂單建立成功</h3>
            </div>

            <div class="bg-[#1a1a2e] rounded-lg p-4 mb-6 text-left">
              <div class="text-white text-sm space-y-2">
                <div class="flex justify-between">
                  <span class="text-gray-400">訂單編號:</span>
                  <span>{{ tf21payOrderResult?.order_no }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">充值金額:</span>
                  <span class="text-yellow-400"
                    >TWD {{ formatAmount(tf21payOrderResult?.amount || 0) }}</span
                  >
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">交易編號:</span>
                  <span>{{ tf21payOrderResult?.trade_no }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">交易類型:</span>
                  <span>{{ getTf21payTypeName(tf21payOrderResult?.transaction_type || 1) }}</span>
                </div>
              </div>
            </div>

            <!-- 銀行轉帳資訊 -->
            <div v-if="tf21payOrderResult?.extra && tf21payOrderResult?.extra?.bank_number" class="bg-[#1a1a2e] rounded-lg p-4 mb-6 text-left">
              <div class="text-white text-sm mb-3 font-medium">請轉帳至以下帳戶：</div>
              <div class="space-y-2">
                <div class="flex justify-between">
                  <span class="text-gray-400">銀行代碼:</span>
                  <span class="text-yellow-400">{{ tf21payOrderResult.extra.bank_number }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">銀行名稱:</span>
                  <span class="text-white">{{ tf21payOrderResult.extra.bank_name }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">戶名:</span>
                  <span class="text-white">{{ tf21payOrderResult.extra.account_name }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">帳號:</span>
                  <span class="text-yellow-400 font-mono">{{ tf21payOrderResult.extra.account_number }}</span>
                </div>
              </div>
            </div>

            <!-- 超商CVS資訊 -->
            <div v-if="tf21payOrderResult?.extra && tf21payOrderResult?.extra?.ibon_code" class="bg-[#1a1a2e] rounded-lg p-4 mb-6 text-left">
              <div class="text-white text-sm mb-3 font-medium">超商繳費資訊：</div>
              <div class="space-y-2">
                <div class="flex justify-between">
                  <span class="text-gray-400">繳費代碼:</span>
                  <span class="text-yellow-400 font-mono text-lg font-bold">{{ tf21payOrderResult.extra.ibon_code }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">繳費金額:</span>
                  <span class="text-green-400">TWD {{ tf21payOrderResult.extra.bill_amount }}</span>
                </div>
                <div class="mt-3 p-3 bg-yellow-900 bg-opacity-20 rounded border border-yellow-600">
                  <div class="text-yellow-400 text-sm font-medium mb-1">繳費方式：</div>
                  <div class="text-yellow-300 text-xs space-y-1">
                    <p>• 請至 7-11、全家、萊爾富、OK 等超商</p>
                    <p>• 出示繳費代碼或告知店員代碼</p>
                    <p>• 繳費完成後系統將自動確認</p>
                  </div>
                </div>
              </div>
            </div>

            <p class="text-gray-300 text-sm mb-6">
              {{ tf21payOrderResult?.extra?.bank_number ? '請使用上述銀行帳戶資訊完成轉帳，轉帳完成後系統將自動上分' : tf21payOrderResult?.extra?.ibon_code ? '請使用上述繳費代碼至超商完成繳費，繳費完成後系統將自動上分' : '充值訂單創建成功！請前往支付頁面完成付款' }}
            </p>

            <div class="flex gap-3">
              <button
                @click="closeTf21payResultModal"
                class="flex-1 px-4 py-2 bg-[#374151] text-white rounded-lg hover:bg-[#4b5563] transition-colors"
              >
                關閉
              </button>
              <button
                v-if="tf21payOrderResult?.third_mapping_url"
                @click="openTf21payPage"
                class="flex-1 px-4 py-2 bg-[#d4af37] text-black rounded-lg hover:bg-[#f0c040] transition-colors font-medium"
              >
                前往支付
              </button>
              <button
                v-if="tf21payOrderResult?.extra?.bank_number"
                @click="copyBankInfo"
                class="flex-1 px-4 py-2 bg-[#d4af37] text-black rounded-lg hover:bg-[#f0c040] transition-colors font-medium"
              >
                複製轉帳資訊
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 複製成功提示 -->
      <div
        v-if="showCopySuccess"
        class="fixed top-4 right-4 z-50 bg-[#16213e] rounded-lg p-4 border border-[#d4af37] shadow-lg"
      >
        <div class="text-white">地址已複製到剪貼板</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import MobilePageHeader from '@/components/MobilePageHeader.vue'
import {
  createUsdtRechargeOrder,
  createMagicRedRechargeOrder,
  createTf21payRechargeOrder,
  getSystemSetting,
  type CreateUsdtRechargeOrderResponse,
  type CreateMagicRedRechargeOrderResponse,
  type CreateTf21payRechargeOrderResponse,
} from '@/lib/frontend_api'
import { useUserStore } from '@/stores/user'
import { push } from 'notivue'

const selectedPaymentType = ref('magic-red') // 預設選擇 線下-USDT
const selectedAmount = ref(0)
const depositAmount = ref('')
const usdtWalletAddress = ref('')
const orderNo = ref('')
const isSubmitting = ref(false)
const showResultModal = ref(false)
const showMagicRedResultModal = ref(false)
const showConfirm = ref(false)
const showCopySuccess = ref(false)

// ATM-B相關變數
const selectedTf21payType = ref(1) // 預設一般轉帳
const showTf21payResultModal = ref(false)
const tf21payOrderResult = ref<CreateTf21payRechargeOrderResponse['data'] | null>(null)
const orderResult = ref<CreateUsdtRechargeOrderResponse['data'] | null>(null)
const magicRedOrderResult = ref<CreateMagicRedRechargeOrderResponse['data'] | null>(null)

const userStore = useUserStore()

// 計算屬性：格式化充值金額
const formatDepositAmount = computed(() => {
  const amount = parseFloat(depositAmount.value.replace(/,/g, ''))
  return isNaN(amount) ? '0' : amount.toFixed(2)
})

// 計算屬性：計算台幣金額
const formatTwdAmount = computed(() => {
  const amount = parseFloat(depositAmount.value.replace(/,/g, ''))
  if (isNaN(amount)) return '0'
  const usdtAmount = amount
  const twdAmount = usdtAmount * userStore.usdtRate
  return twdAmount.toLocaleString()
})

// 載入系統設定
const loadSystemSettings = async () => {
  try {
    const response = await getSystemSetting()
    if (response.status === 0) {
      userStore.setSystemSettings(response.data)
    } else {
      console.error('獲取系統設定失敗:', response.desc)
    }
  } catch (error) {
    console.error('載入系統設定失敗:', error)
  }
}

// 頁面載入時獲取系統設定
const initPage = async () => {
  await loadSystemSettings()
}

// 初始化頁面
initPage()

const quickAmounts = [
  { value: 1000, label: '+1000' },
  { value: 2000, label: '+2000' },
  { value: 5000, label: '+5000' },
  { value: 10000, label: '+10000' },
]

const selectPaymentType = (type: string) => {
  selectedPaymentType.value = type
}

const selectQuickAmount = (amount: number) => {
  // 獲取當前金額
  const currentAmount = parseFloat(depositAmount.value.replace(/,/g, '')) || 0
  // 累加金額
  const newAmount = currentAmount + amount
  selectedAmount.value = amount
  depositAmount.value = newAmount.toLocaleString()
}

const clearAmount = () => {
  selectedAmount.value = 0
  depositAmount.value = ''
}

const resetForm = () => {
  selectedPaymentType.value = 'offline-usdt'
  selectedAmount.value = 0
  depositAmount.value = ''
  usdtWalletAddress.value = ''
  orderNo.value = ''
  selectedTf21payType.value = 1 // 重置為預設的一般轉帳
}

const formatAmount = (amount: number) => {
  return (amount / 1000).toFixed(2)
}

const closeResultModal = () => {
  showResultModal.value = false
  orderResult.value = null
}

const closeMagicRedResultModal = () => {
  showMagicRedResultModal.value = false
  magicRedOrderResult.value = null
}

const openMagicRedPage = () => {
  if (magicRedOrderResult.value?.third_mapping_url) {
    window.open(magicRedOrderResult.value.third_mapping_url, '_blank')
  }
}

// ATM-B相關函數
const closeTf21payResultModal = () => {
  showTf21payResultModal.value = false
  tf21payOrderResult.value = null
}

const openTf21payPage = () => {
  if (tf21payOrderResult.value?.third_mapping_url) {
    window.open(tf21payOrderResult.value.third_mapping_url, '_blank')
  } else if (tf21payOrderResult.value?.extra?.short_url) {
    window.open(tf21payOrderResult.value.extra.short_url, '_blank')
  }
}

// 複製銀行轉帳資訊
const copyBankInfo = async () => {
  if (!tf21payOrderResult.value?.extra) {
    push.warning('沒有可複製的銀行資訊')
    return
  }

  const extra = tf21payOrderResult.value.extra
  const bankInfo = `銀行代碼: ${extra.bank_number}
銀行名稱: ${extra.bank_name}
戶名: ${extra.account_name}
帳號: ${extra.account_number}

訂單編號: ${tf21payOrderResult.value.order_no}
金額: TWD ${formatAmount(tf21payOrderResult.value.amount || 0)}`

  try {
    await navigator.clipboard.writeText(bankInfo)
    showCopySuccess.value = true
    setTimeout(() => {
      showCopySuccess.value = false
    }, 2000)
    push.success('轉帳資訊已複製到剪貼板')
  } catch (error) {
    console.error('複製失敗:', error)
    // 備用方案：使用舊的複製方法
    const textArea = document.createElement('textarea')
    textArea.value = bankInfo
    document.body.appendChild(textArea)
    textArea.select()
    try {
      document.execCommand('copy')
      showCopySuccess.value = true
      setTimeout(() => {
        showCopySuccess.value = false
      }, 2000)
      push.success('轉帳資訊已複製到剪貼板')
    } catch (err) {
      console.error('複製失敗:', err)
      push.error('複製失敗，請手動複製銀行資訊')
    }
    document.body.removeChild(textArea)
  }
}

const getTf21payTypeName = (type: number) => {
  const typeMap: Record<number, string> = {
    1: '一般轉帳',
    3: '超商CVS',
    4: '信用卡',
    5: '加密貨幣',
    6: '二維碼',
    7: '虛擬ATM'
  }
  return typeMap[type] || '未知'
}

// 顯示確認彈窗
const showConfirmDialog = () => {
  // 驗證表單
  if (!depositAmount.value) {
    push.warning('請輸入充值金額')
    return
  }

  const amount = parseFloat(depositAmount.value.replace(/,/g, ''))
  if (isNaN(amount) || amount < 1000) {
    push.warning('請輸入有效的充值金額，最低金額為 1,000')
    return
  }

  if (selectedPaymentType.value !== 'offline-usdt' && selectedPaymentType.value !== 'magic-red' && selectedPaymentType.value !== 'tf21pay') {
    push.warning('目前僅支援ATM-A、ATM-B充值')
    return
  }

  showConfirm.value = true
}

// 關閉確認彈窗
const closeConfirmDialog = () => {
  showConfirm.value = false
}

// 複製地址到剪貼板
const copyAddress = async (address: string) => {
  if (!address) {
    push.warning('地址未設定')
    return
  }

  try {
    await navigator.clipboard.writeText(address)
    showCopySuccess.value = true
    setTimeout(() => {
      showCopySuccess.value = false
    }, 2000)
  } catch (error) {
    console.error('複製失敗:', error)
    // 備用方案：使用舊的複製方法
    const textArea = document.createElement('textarea')
    textArea.value = address
    document.body.appendChild(textArea)
    textArea.select()
    try {
      document.execCommand('copy')
      showCopySuccess.value = true
      setTimeout(() => {
        showCopySuccess.value = false
      }, 2000)
    } catch (err) {
      console.error('複製失敗:', err)
      push.error('複製失敗，請手動複製地址')
    }
    document.body.removeChild(textArea)
  }
}

// 確認充值
const confirmDeposit = async () => {
  const amount = parseFloat(depositAmount.value.replace(/,/g, ''))

  try {
    isSubmitting.value = true

    if (selectedPaymentType.value === 'offline-usdt') {
      // 調用 USDT 充值 API
      const response = await createUsdtRechargeOrder({
        amount: amount * 1000, // 轉換為毫（1000毫=1元）
        usdt_wallet_address: usdtWalletAddress.value || undefined,
        order_no: orderNo.value || undefined,
      })

      if (response.status === 0) {
        // 成功
        orderResult.value = response.data
        showConfirm.value = false
        showResultModal.value = true

        // 清空表單（除了支付方式）
        selectedAmount.value = 0
        depositAmount.value = ''
        usdtWalletAddress.value = ''
        orderNo.value = ''
      } else {
        push.error(response.desc || '訂單建立失敗')
      }
    } else if (selectedPaymentType.value === 'magic-red') {
      // 調用ATM-A充值 API
      const response = await createMagicRedRechargeOrder({
        amount: amount * 1000, // 轉換為毫（1000毫=1元）
      })

      if (response.status === 0) {
        // ATM-A成功，儲存結果並顯示特殊彈窗
        magicRedOrderResult.value = response.data
        showConfirm.value = false
        showMagicRedResultModal.value = true

        // 清空表單（除了支付方式）
        selectedAmount.value = 0
        depositAmount.value = ''
      } else {
        push.error(response.desc || 'ATM-A充值訂單建立失敗')
      }
    } else if (selectedPaymentType.value === 'tf21pay') {
      // 調用ATM-B充值 API
      const response = await createTf21payRechargeOrder({
        amount: amount * 1000, // 轉換為毫（1000毫=1元）
        transaction_type: selectedTf21payType.value || 1, // 默認一般轉帳
      })

      if (response.status === 0) {
        // ATM-B成功，儲存結果並顯示特殊彈窗
        tf21payOrderResult.value = response.data
        showConfirm.value = false
        showTf21payResultModal.value = true

        // 清空表單（除了支付方式）
        selectedAmount.value = 0
        depositAmount.value = ''
      } else {
        push.error(response.desc || 'ATM-B充值訂單建立失敗')
      }
    }
  } catch (error) {
    console.error('建立訂單失敗:', error)
    push.error('網路錯誤，請稍後再試')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
/* 支付方式卡片樣式 */
.payment-card {
  cursor: pointer;
  transition: all 0.3s ease;
}

.payment-card-content {
  background: #071025;
  box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
  height: 120px;
}

.payment-card-content > .frame {
  content: '';
  width: calc(100% + 2px);
  height: calc(100% + 2px);
  position: absolute;
  border-radius: 8px;
  background: linear-gradient(0deg, #2f4577, #9e9e9e);
  top: -1px;
  left: -1px;
  z-index: 0;
}

.payment-card-content > .frame.active {
  background: linear-gradient(0deg, #ab8b5a, #b78c49);
}

.payment-card-content > .content {
  width: 100%;
  height: 100%;
  background: #071025;
  box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
  z-index: 1;
}

.payment-card-content > .content.active {
  background: linear-gradient(45deg, #333, #666);
}

/* 手機版支付方式卡片樣式 */
.payment-card-mobile {
  cursor: pointer;
  transition: all 0.3s ease;
  width: 80px;
}

.payment-card-content-mobile {
  background: #071025;
  box-shadow: 0px 3px 8px 0px rgba(4, 0, 0, 0.25);
  border-radius: 6px;
  transition: all 0.3s ease;
  position: relative;
  height: 80px;
}
/* 
.payment-card-content-mobile > .frame-mobile {
  content: '';
  width: calc(100% + 2px);
  height: calc(100% + 2px);
  position: absolute;
  border-radius: 6px;
  background: linear-gradient(0deg, #2f4577, #9e9e9e);
  top: -1px;
  left: -1px;
  z-index: 0;
}

.payment-card-content-mobile > .frame-mobile.active {
  background: linear-gradient(0deg, #ab8b5a, #b78c49);
} */

.payment-card-content-mobile > .content-mobile {
  width: 100%;
  height: 100%;
  background: #071025;
  box-shadow: 0px 3px 8px 0px rgba(4, 0, 0, 0.25);
  border-radius: 6px;
  transition: all 0.3s ease;
  position: relative;
  z-index: 1;
}

.payment-card-content-mobile.active > .content-mobile {
  background: linear-gradient(45deg, #333, #666);
}

/* 充值標題樣式 */
.deposit-title-container {
  display: flex;
  justify-content: center;
  width: 100%;
}

.deposit-title-content {
  background: #071025;
  box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
  width: 100%;
}

.deposit-title-content > .frame {
  content: '';
  width: calc(100% + 2px);
  height: calc(100% + 2px);
  position: absolute;
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
  background: linear-gradient(0deg, #2f4577, #9e9e9e);
  top: -1px;
  left: -1px;
  z-index: 0;
}

.deposit-title-content > .content {
  width: 100%;
  height: 100%;
  background: #071025;
  box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
  text-align: left;
  z-index: 1;
}

/* 快速金額按鈕樣式 */
.quick-amount-btn {
  background: #232c40;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  min-width: 100px;
  transition: all 0.3s ease;
}

.quick-amount-btn.active {
  background: #ffa200;
  border-color: #ffa200;
  color: #000;
}

.quick-amount-btn:hover:not(.active) {
  border-color: #ffa200;
  background: rgba(255, 162, 0, 0.1);
}

/* 清楚按鈕樣式 */
.clear-btn {
  background: #8b4513;
  border: 2px solid #8b4513;
  border-radius: 8px;
  min-width: 100px;
  transition: all 0.3s ease;
}

.clear-btn:hover {
  background: #a0522d;
  border-color: #a0522d;
}

/* USDT專用輸入框樣式 */
.usdt-fields-container {
  background: #232c40;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  padding: 15px;
  margin-top: 10px;
}

.usdt-fields-container .grid {
  gap: 10px;
}

.usdt-fields-container label {
  font-weight: bold;
  color: #fff;
}

.usdt-fields-container input {
  background: #1a1a2e;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  padding: 8px 12px;
  color: #fff;
  font-size: 0.9em;
}

.usdt-fields-container input:focus {
  border-color: #ffa200;
  outline: none;
}

.usdt-fields-container .text-yellow-400 {
  font-weight: bold;
  color: #ffa200;
}

/* ATM-B專用交易類型選擇樣式 */
.tf21pay-fields-container {
  background: #232c40;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  padding: 20px;
  margin-top: 10px;
}

.tf21pay-fields-container label {
  font-weight: bold;
  color: #fff;
}

.payment-type-option {
  transition: all 0.3s ease;
}

.payment-type-option:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 162, 0, 0.3);
}

.payment-type-option-mobile {
  transition: all 0.3s ease;
}

.payment-type-option-mobile:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(255, 162, 0, 0.2);
}

/* 說明文字區域樣式 */
.info-container {
  width: 100%;
  display: flex;
  justify-content: center;
}

.info-content {
  /* background: #232c40; */
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  width: 100%;
}

/* 按鈕樣式 */
.reset-btn {
  background-image: url('@/assets/images/withdraw-reset-btn.png');
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  border: none;
  cursor: pointer;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
}

.reset-btn:hover {
  transform: scale(1.05);
}

.submit-btn {
  background-image: url('@/assets/images/withdraw-submit-btn.png');
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  border: none;
  cursor: pointer;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
}

.submit-btn:hover:not(:disabled) {
  transform: scale(1.05);
}

.submit-btn:disabled {
  cursor: not-allowed;
  transform: none;
}
</style>
