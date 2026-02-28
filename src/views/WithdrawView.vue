<template>
  <div class="withdraw w-full bg-[#071025] min-h-screen">
    <!-- 手機版 Header -->
    <MobilePageHeader title="提領" />
    <img
      src="@/assets/images/page_deposit_withdraw_bg.png"
      alt="notis-bg"
      class="fixed bottom-0 right-0 opacity-10"
    />
    <div class="md:p-8 p-4 relative z-1">
      <!-- 上方三張卡片 -->
      <!-- 電腦版 -->
      <div class="hidden md:flex space-x-4 mb-6">
        <!-- 銀行帳戶卡片 -->
        <!-- <div class="wallet-card" @click="selectWalletType('bank')">
          <div class="wallet-card-content">
            <div
              :class="[
                'content px-6 py-6 flex flex-col items-center justify-center',
                selectedWalletType === 'bank' ? 'active' : '',
              ]"
            >
              <div class="mb-2">
                <img src="/src/assets/images/point-icon.png" alt="銀行帳戶" class="w-16 h-16" />
              </div>
              <div class="text-white text-md font-medium">銀行帳戶</div>
            </div>
            <div :class="['frame', selectedWalletType === 'bank' ? 'active' : '']"></div>
          </div>
        </div> -->

        <!-- USDT卡片 -->
        <!-- <div class="wallet-card" @click="selectWalletType('usdt')">
          <div class="wallet-card-content">
            <div
              :class="[
                'content px-6 py-6 flex flex-col items-center justify-center',
                selectedWalletType === 'usdt' ? 'active' : '',
              ]"
            >
              <div class="mb-2">
                <img src="/src/assets/images/usdt-icon.png" alt="USDT" class="w-16 h-16" />
              </div>
              <div class="text-white text-md font-medium">USDT</div>
            </div>
            <div :class="['frame', selectedWalletType === 'usdt' ? 'active' : '']"></div>
          </div>
        </div> -->

        <!-- ATM-A卡片 -->
        <div class="wallet-card" @click="selectWalletType('moli')">
          <div class="wallet-card-content">
            <div
              :class="[
                'content px-6 py-6 flex flex-col items-center justify-center',
                selectedWalletType === 'moli' ? 'active' : '',
              ]"
            >
              <div class="mb-2">
                <img src="/src/assets/images/coin_1.png" alt="ATM-A" class="w-16 h-16" />
              </div>
              <div class="text-white text-md font-medium">ATM-A</div>
            </div>
            <div :class="['frame', selectedWalletType === 'moli' ? 'active' : '']"></div>
          </div>
        </div>

        <!-- ATM-B卡片 -->
        <div class="wallet-card" @click="selectWalletType('tf21pay')">
          <div class="wallet-card-content">
            <div
              :class="[
                'content px-6 py-6 flex flex-col items-center justify-center',
                selectedWalletType === 'tf21pay' ? 'active' : '',
              ]"
            >
              <div class="mb-2">
                <img src="/src/assets/images/coin_2.png" alt="ATM-B" class="w-16 h-16" />
              </div>
              <div class="text-white text-md font-medium">ATM-B</div>
            </div>
            <div :class="['frame', selectedWalletType === 'tf21pay' ? 'active' : '']"></div>
          </div>
        </div>
      </div>

      <!-- 手機版卡片 -->
      <div class="md:hidden mb-6">
        <div class="grid grid-cols-3 gap-3">
          <!-- 銀行帳戶卡片 -->
          <!-- <div class="wallet-card-mobile" @click="selectWalletType('bank')">
            <div
              :class="['wallet-card-content-mobile', selectedWalletType === 'bank' ? 'active' : '']"
            >
              <div class="content-mobile p-3 flex flex-col items-center justify-center">
                <div class="mb-2">
                  <img src="/src/assets/images/point-icon.png" alt="銀行帳戶" class="w-8 h-8" />
                </div>
                <div class="text-white text-xs font-medium text-center">銀行帳戶</div>
              </div>
              <div :class="['frame-mobile', selectedWalletType === 'bank' ? 'active' : '']"></div>
            </div>
          </div> -->

          <!-- USDT卡片 -->
          <!-- <div class="wallet-card-mobile" @click="selectWalletType('usdt')">
            <div
              :class="['wallet-card-content-mobile', selectedWalletType === 'usdt' ? 'active' : '']"
            >
              <div class="content-mobile p-3 flex flex-col items-center justify-center">
                <div class="mb-2">
                  <img src="/src/assets/images/usdt-icon.png" alt="USDT" class="w-8 h-8" />
                </div>
                <div class="text-white text-xs font-medium text-center">USDT</div>
              </div>
              <div :class="['frame-mobile', selectedWalletType === 'usdt' ? 'active' : '']"></div>
            </div>
          </div> -->

          <!-- 魔力紅卡片 -->
          <div class="wallet-card-mobile" @click="selectWalletType('moli')">
            <div
              :class="['wallet-card-content-mobile', selectedWalletType === 'moli' ? 'active' : '']"
            >
              <div class="content-mobile p-3 flex flex-col items-center justify-center">
                <div class="mb-2">
                  <img src="/src/assets/images/coin_1.png" alt="ATM-A" class="w-8 h-8" />
                </div>
                <div class="text-white text-xs font-medium text-center">ATM-A</div>
              </div>
              <div :class="['frame-mobile', selectedWalletType === 'moli' ? 'active' : '']"></div>
            </div>
          </div>

          <!-- ATM-B卡片 -->
          <div class="wallet-card-mobile" @click="selectWalletType('tf21pay')">
            <div
              :class="['wallet-card-content-mobile', selectedWalletType === 'tf21pay' ? 'active' : '']"
            >
              <div class="content-mobile p-3 flex flex-col items-center justify-center">
                <div class="mb-2">
                  <img src="/src/assets/images/coin_2.png" alt="ATM-B" class="w-8 h-8" />
                </div>
                <div class="text-white text-xs font-medium text-center">ATM-B</div>
              </div>
              <div :class="['frame-mobile', selectedWalletType === 'tf21pay' ? 'active' : '']"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- 提領標題區塊 -->
      <div class="withdraw-title-container mb-4">
        <div class="withdraw-title-content">
          <div class="content px-4 py-2 flex items-center justify-start">
            <h2 class="text-white text-md">提領</h2>
          </div>
          <div class="frame"></div>
        </div>
      </div>

      <!-- 提領表單 -->
      <div class="mb-6">
        <div class="">
          <div class="md:p-4 md:px-2 p-0">
            <!-- 電腦版：2列布局 -->
            <div class="hidden md:grid grid-cols-2 gap-8">
              <!-- 左側表單 -->
              <div class="space-y-6">
                <div>
                  <label class="block text-white text-sm mb-2">主錢包</label>
                  <input
                    :value="formatMoney(userBalance)"
                    type="text"
                    class="w-full px-4 py-3 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-lg text-white text-sm focus:border-[#FFA200] focus:outline-none"
                    placeholder="載入中..."
                    readonly
                  />
                </div>

              <div>
                <label class="block text-white text-sm mb-2">
                  {{
                    selectedWalletType === 'bank'
                      ? '銀行帳戶'
                      : selectedWalletType === 'usdt'
                        ? 'USDT錢包'
                        : selectedWalletType === 'tf21pay'
                          ? 'ATM-B帳戶'
                          : 'ATM-A帳戶'
                  }}
                </label>
                  <div class="withdraw-custom-select-wrapper">
                    <CustomSelect
                      v-model="formData.accountId"
                      :options="accountOptions"
                      :placeholder="getAccountPlaceholder"
                      :disabled="!hasValidAccounts"
                      @change="handleAccountChange"
                    />
                  </div>
                </div>
              </div>

              <!-- 右側表單 -->
              <div class="space-y-6">
                <div>
                  <label class="block text-white text-sm mb-2">
                    提領金額
                    {{
                      selectedWalletType === 'bank'
                        ? '(元)'
                        : selectedWalletType === 'usdt'
                          ? '(USDT)'
                          : '(元)'
                    }}
                  </label>
                  <input
                    v-model="formData.withdrawAmount"
                    type="number"
                    step="0.01"
                    min="0"
                    class="w-full px-4 py-3 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-lg text-white text-sm focus:border-[#FFA200] focus:outline-none"
                    placeholder="1,000~200,000"
                  />
                </div>

                <div>
                  <label class="block text-white text-sm mb-2">提領密碼</label>
                  <div class="flex items-center space-x-2">
                    <input
                      v-model="formData.withdrawPassword"
                      type="password"
                      class="flex-1 px-4 py-3 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-lg text-white text-sm focus:border-[#FFA200] focus:outline-none"
                      placeholder="請輸入提領密碼"
                    />
                    <button
                      @click="showForgotPasswordAlert"
                      class="text-[#FFA200] text-sm hover:text-[#FFD084] transition-colors"
                    >
                      忘記密碼
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- 手機版：垂直布局 -->
            <div class="md:hidden space-y-4">
              <div>
                <label class="block text-white text-sm mb-2">主錢包</label>
                <input
                  :value="formatMoney(userBalance)"
                  type="text"
                  class="w-full px-4 py-3 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-lg text-white text-sm focus:border-[#FFA200] focus:outline-none"
                  placeholder="載入中..."
                  readonly
                />
              </div>

              <div>
                <label class="block text-white text-sm mb-2">
                  {{
                    selectedWalletType === 'bank'
                      ? '銀行帳戶'
                      : selectedWalletType === 'usdt'
                        ? 'USDT錢包'
                        : selectedWalletType === 'tf21pay'
                          ? 'ATM-B帳戶'
                          : 'ATM-A帳戶'
                  }}
                </label>
                <div class="withdraw-custom-select-wrapper">
                  <CustomSelect
                    v-model="formData.accountId"
                    :options="accountOptions"
                    :placeholder="getAccountPlaceholder"
                    :disabled="!hasValidAccounts"
                    @change="handleAccountChange"
                  />
                </div>
              </div>

              <div>
                <label class="block text-white text-sm mb-2">
                  提領金額
                  {{
                    selectedWalletType === 'bank'
                      ? '(元)'
                      : selectedWalletType === 'usdt'
                        ? '(USDT)'
                        : '(元)'
                  }}
                </label>
                <input
                  v-model="formData.withdrawAmount"
                  type="number"
                  step="0.01"
                  min="0"
                  class="w-full px-4 py-3 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-lg text-white text-sm focus:border-[#FFA200] focus:outline-none"
                  placeholder="1,000~200,000"
                />
              </div>

              <div>
                <label class="block text-white text-sm mb-2">提領密碼</label>
                <div class="flex items-center space-x-2">
                  <input
                    v-model="formData.withdrawPassword"
                    type="password"
                    class="flex-1 px-4 py-3 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-lg text-white text-sm focus:border-[#FFA200] focus:outline-none"
                    placeholder="請輸入提領密碼"
                  />
                  <button
                    @click="showForgotPasswordAlert"
                    class="text-[#FFA200] text-sm hover:text-[#FFD084] transition-colors whitespace-nowrap"
                  >
                    忘記密碼
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 溫馨提示 -->
      <div class="hint-container mb-4">
        <div class="hint-content p-6">
          <h3 class="text-white text-lg font-medium mb-4">溫馨提醒:</h3>
          <p class="text-white text-sm leading-relaxed">
            請先將點數轉回主錢包，避免託售失敗隆亨遊戲平台提供24小時即時提款，<br />
            皆不需提款手續費【因應銀行相關作業，實際可託售條件，請依照平台公告為主】
          </p>
        </div>
      </div>

      <!-- 操作按鈕 -->
      <!-- 電腦版 -->
      <div class="hidden md:flex justify-center space-x-6">
        <button
          @click="resetForm"
          class="reset-btn w-32 h-12 text-white font-medium transition-all duration-200 hover:brightness-110"
        >
          重填
        </button>
        <button
          @click="showConfirmDialog"
          :disabled="!canSubmit"
          class="submit-btn w-32 h-12 text-white font-medium transition-all duration-200 hover:brightness-110"
          :class="{ 'opacity-50 cursor-not-allowed': !canSubmit }"
        >
          送出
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
          :disabled="!canSubmit"
          class="flex-1 py-3 bg-[#d4af37] text-black font-medium rounded-lg transition-all duration-200 hover:bg-[#f0c040] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          送出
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
            <h3 class="text-white text-xl font-bold mb-2">確認提領資訊</h3>
            <p class="text-gray-400 text-sm">請確認以下提領資訊</p>
          </div>

          <div class="space-y-4 mb-6">
            <!-- 提領方式資訊 -->
            <div class="bg-[#1a1a2e] rounded-lg p-4">
              <div class="text-white text-sm font-medium mb-2">提領方式</div>
              <div class="text-gray-300 text-sm">
                {{
                  selectedWalletType === 'bank'
                    ? '銀行帳戶'
                    : selectedWalletType === 'usdt'
                      ? 'USDT錢包'
                      : selectedWalletType === 'tf21pay'
                        ? 'ATM-B'
                        : 'ATM-A'
                }}
              </div>
            </div>

            <!-- 提領帳戶資訊 -->
            <div class="bg-[#1a1a2e] rounded-lg p-4" v-if="selectedAccount">
              <div class="text-white text-sm font-medium mb-2">
                {{
                  selectedWalletType === 'bank'
                    ? '提領銀行帳戶'
                    : selectedWalletType === 'usdt'
                      ? '提領USDT錢包'
                      : selectedWalletType === 'tf21pay'
                        ? '提領ATM-B帳戶'
                        : '提領ATM-A帳戶'
                }}
              </div>
              <div class="space-y-1">
                <template v-if="selectedWalletType === 'bank' || selectedWalletType === 'moli' || selectedWalletType === 'tf21pay'">
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">銀行名稱:</span>
                    <span class="text-white">{{ (selectedAccount as any).bank_name }}</span>
                  </div>
                  <div
                    class="flex justify-between text-sm"
                    v-if="(selectedAccount as any).branch_name"
                  >
                    <span class="text-gray-400">分行名稱:</span>
                    <span class="text-white">{{ (selectedAccount as any).branch_name }}</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">帳戶號碼:</span>
                    <span class="text-white">{{ (selectedAccount as any).account_number }}</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">戶名:</span>
                    <span class="text-white">{{ (selectedAccount as any).account_name }}</span>
                  </div>
                  <div v-if="selectedWalletType === 'moli'" class="flex justify-between text-sm">
                    <span class="text-gray-400">提領方式:</span>
                    <span class="text-yellow-400">ATM-A</span>
                  </div>
                  <div v-if="selectedWalletType === 'tf21pay'" class="flex justify-between text-sm">
                    <span class="text-gray-400">提領方式:</span>
                    <span class="text-yellow-400">ATM-B</span>
                  </div>
                </template>
                <template v-else>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">錢包名稱:</span>
                    <span class="text-white">{{ (selectedAccount as any).wallet_name }}</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">協議類型:</span>
                    <span class="text-white">{{ (selectedAccount as any).protocol }}</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">錢包地址:</span>
                    <span class="text-white text-xs break-all font-mono">{{
                      (selectedAccount as any).usdt_address
                    }}</span>
                  </div>
                </template>
              </div>
            </div>

            <!-- 提領金額資訊 -->
            <div class="bg-[#1a1a2e] rounded-lg p-4">
              <div class="text-white text-sm font-medium mb-2">提領金額資訊</div>
              <div class="space-y-1">
                <template v-if="selectedWalletType === 'bank' || selectedWalletType === 'moli' || selectedWalletType === 'tf21pay'">
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">提領金額:</span>
                    <span class="text-yellow-400">{{ formData.withdrawAmount }} TWD</span>
                  </div>
                </template>
                <template v-else>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-400">提領金額:</span>
                    <span class="text-yellow-400">{{ formatUsdtAmount }} USDT</span>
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
              </div>
            </div>

            <!-- 提醒資訊 -->
            <!-- <div class="bg-[#2a1a1a] border border-yellow-600 rounded-lg p-4">
            <div class="text-yellow-400 text-sm font-medium mb-2">重要提醒</div>
            <div class="text-yellow-300 text-xs space-y-1">
              <p>• 請確認提領資訊無誤，訂單提交後無法修改</p>
              <p>• 提領處理時間為1-3個工作天</p>
              <p v-if="selectedWalletType === 'usdt'">• USDT提領將按當前匯率進行轉換</p>
            </div>
          </div> -->
          </div>

          <div class="flex gap-3">
            <button
              @click="closeConfirmDialog"
              class="flex-1 px-4 py-2 bg-[#374151] text-white rounded-lg hover:bg-[#4b5563] transition-colors"
            >
              取消
            </button>
            <button
              @click="confirmWithdraw"
              :disabled="isSubmitting"
              class="flex-1 px-4 py-2 bg-[#d4af37] text-black rounded-lg hover:bg-[#f0c040] transition-colors disabled:opacity-50"
            >
              {{ isSubmitting ? '提交中...' : '確認提領' }}
            </button>
          </div>
        </div>
      </div>

      <!-- 加載中遮罩 -->
      <div
        v-if="isLoading"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      >
        <div class="bg-[#16213e] rounded-lg p-6">
          <div class="flex items-center gap-3">
            <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-[#d4af37]"></div>
            <span class="text-white">載入中...</span>
          </div>
        </div>
      </div>

      <!-- 缺少驗證方式提示 -->
      <div
        v-if="showValidationError"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        @click="closeValidationError"
      >
        <div class="bg-[#16213e] rounded-lg p-6 max-w-md w-full mx-4" @click.stop>
          <h3 class="text-white text-lg font-bold mb-4">提醒</h3>
          <p class="text-[#8b9dc3] mb-6">
            您尚未通過{{
              selectedWalletType === 'bank' || selectedWalletType === 'moli' || selectedWalletType === 'tf21pay'
                ? '銀行帳戶'
                : 'USDT錢包'
            }}驗證，請至帳戶管理頁面完成驗證。
          </p>
          <div class="flex gap-3">
            <button
              @click="closeValidationError"
              class="flex-1 px-4 py-2 bg-[#374151] text-white rounded-lg hover:bg-[#4b5563] transition-colors"
            >
              取消
            </button>
            <button
              @click="goToAccountManagement"
              class="flex-1 px-4 py-2 bg-[#d4af37] text-black rounded-lg hover:bg-[#f0c040] transition-colors"
            >
              前往驗證
            </button>
          </div>
        </div>
      </div>

      <!-- 提領明細彈窗 -->
      <div
        v-if="showWithdrawDetail"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        @click="closeWithdrawDetailDialog"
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
              <h3 class="text-white text-xl font-bold mb-2">提領訂單創建成功</h3>
            </div>

            <div class="bg-[#1a1a2e] rounded-lg p-4 mb-6 text-left" v-if="withdrawOrderInfo">
              <div class="text-white text-sm space-y-2">
                <div class="flex justify-between">
                  <span class="text-gray-400">訂單編號:</span>
                  <span>{{ withdrawOrderInfo.order_number }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">提領金額:</span>
                  <span class="text-yellow-400"
                    >TWD {{ (withdrawOrderInfo.amount / 1000).toLocaleString() }}</span
                  >
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">提領方式:</span>
                  <span>{{
                    withdrawOrderInfo.withdraw_method === 1
                      ? '銀行帳戶'
                      : withdrawOrderInfo.withdraw_method === 6
                        ? 'USDT'
                        : withdrawOrderInfo.withdraw_method === 7
                          ? 'ATM-A'
                          : withdrawOrderInfo.withdraw_method === 8
                            ? 'ATM-B'
                          : '其他'
                  }}</span>
                </div>
              </div>
            </div>

            <p class="text-gray-300 mb-6">您的提領訂單已成功創建，點擊下方按鈕查看詳細資訊。</p>

            <div class="flex gap-3">
              <button
                @click="closeWithdrawDetailDialog"
                class="flex-1 px-4 py-2 bg-[#374151] text-white rounded-lg hover:bg-[#4b5563] transition-colors"
              >
                關閉
              </button>
              <button
                @click="openWithdrawDetail"
                class="flex-1 px-4 py-2 bg-[#d4af37] text-black rounded-lg hover:bg-[#f0c040] transition-colors"
              >
                查看明細
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import MobilePageHeader from '@/components/MobilePageHeader.vue'
import CustomSelect from '@/components/CustomSelect.vue'
import {
  getBankAccountList,
  getUsdtWalletList,
  getUserFind,
  getSystemSetting,
  createWithdrawOrder,
  type BankAccountData,
  type UsdtWalletData,
} from '@/lib/frontend_api'
import { formatMoney } from '@/lib/utils'
import { push } from 'notivue'

const router = useRouter()
const userStore = useUserStore()

// 響應式數據
const selectedWalletType = ref<'bank' | 'usdt' | 'moli' | 'tf21pay'>('moli')
const bankAccounts = ref<BankAccountData[]>([])
const usdtWallets = ref<UsdtWalletData[]>([])
const userBalance = ref<number>(0)
const isLoading = ref(false)
const showConfirm = ref(false)
const showValidationError = ref(false)
const isSubmitting = ref(false)
const showWithdrawDetail = ref(false)
const withdrawDetailUrl = ref('')
const withdrawOrderInfo = ref<{
  order_number: string
  amount: number
  withdraw_method: number
} | null>(null)

// 表單數據
const formData = ref({
  accountId: '',
  withdrawAmount: '',
  withdrawPassword: '',
})

// 計算屬性
const validBankAccounts = computed(() => {
  return bankAccounts.value.filter((account) => account.verify_status === '3')
})

const validUsdtWallets = computed(() => {
  return usdtWallets.value.filter((wallet) => wallet.verify_status === '3')
})

const validAccounts = computed(() => {
  if (selectedWalletType.value === 'bank' || selectedWalletType.value === 'moli' || selectedWalletType.value === 'tf21pay') {
    return validBankAccounts.value
  } else {
    return validUsdtWallets.value
  }
})

const hasValidAccounts = computed(() => {
  return validAccounts.value.length > 0
})

const getAccountPlaceholder = computed(() => {
  if (selectedWalletType.value === 'bank') {
    return hasValidAccounts.value ? '請選擇銀行帳戶' : '請先至帳戶管理完成銀行帳戶驗證'
  } else if (selectedWalletType.value === 'usdt') {
    return hasValidAccounts.value ? '請選擇USDT錢包' : '請先至帳戶管理完成USDT錢包驗證'
  } else {
    return hasValidAccounts.value ? '請選擇銀行帳戶' : '請先至帳戶管理完成銀行帳戶驗證'
  }
})

const selectedAccount = computed(() => {
  const accountId = formData.value.accountId
  return validAccounts.value.find((account) => account.id === accountId)
})

const canSubmit = computed(() => {
  return (
    formData.value.accountId &&
    formData.value.withdrawAmount &&
    formData.value.withdrawPassword &&
    parseFloat(formData.value.withdrawAmount) > 0 &&
    hasValidAccounts.value
  )
})

// 計算屬性：格式化 USDT 金額
const formatUsdtAmount = computed(() => {
  const amount = parseFloat(formData.value.withdrawAmount)
  if (isNaN(amount)) return '0.00'
  return amount.toFixed(2)
})

// 計算屬性：計算 TWD 金額（用於 USDT 提領顯示）
const formatTwdAmount = computed(() => {
  const amount = parseFloat(formData.value.withdrawAmount)
  if (isNaN(amount)) return '0'
  return (amount * userStore.usdtRate).toLocaleString()
})

// 準備帳戶選項數據
const accountOptions = computed(() => {
  return validAccounts.value.map((account) => ({
    value: account.id,
    label: getAccountDisplayText(account),
  }))
})

// 方法
const selectWalletType = (type: 'bank' | 'usdt' | 'moli' | 'tf21pay') => {
  selectedWalletType.value = type
  formData.value.accountId = ''

  if (!hasValidAccounts.value) {
    showValidationError.value = true
  }
}

// CustomSelect 帳戶選擇事件處理
const handleAccountChange = (option: { value: string | number; label: string }) => {
  formData.value.accountId = String(option.value)
}

const getAccountDisplayText = (account: BankAccountData | UsdtWalletData): string => {
  if (selectedWalletType.value === 'bank' || selectedWalletType.value === 'moli' || selectedWalletType.value === 'tf21pay') {
    const bankAccount = account as BankAccountData
    return `${bankAccount.bank_name} ${bankAccount.account_number}`
  } else {
    const usdtWallet = account as UsdtWalletData
    return `${usdtWallet.wallet_name} (${usdtWallet.protocol}) ${usdtWallet.usdt_address}`
  }
}

const resetForm = () => {
  formData.value = {
    accountId: '',
    withdrawAmount: '',
    withdrawPassword: '',
  }
}

const showForgotPasswordAlert = () => {
  push.warning('忘記密碼請聯絡客服')
}

const showConfirmDialog = () => {
  if (!hasValidAccounts.value) {
    showValidationError.value = true
    return
  }

  if (!canSubmit.value) {
    push.error('請完整填寫所有欄位')
    return
  }

  showConfirm.value = true
}

const closeConfirmDialog = () => {
  showConfirm.value = false
}

const closeValidationError = () => {
  showValidationError.value = false
}

const goToAccountManagement = () => {
  router.push('/user-center/account')
}

const closeWithdrawDetailDialog = () => {
  showWithdrawDetail.value = false
  withdrawDetailUrl.value = ''
  withdrawOrderInfo.value = null
  push.success('提領訂單創建成功！可至交易紀錄查看')
}

const openWithdrawDetail = () => {
  if (withdrawDetailUrl.value) {
    window.open(withdrawDetailUrl.value, '_blank')
  }
}

const confirmWithdraw = async () => {
  if (!canSubmit.value) return

  try {
    isSubmitting.value = true

    const withdrawData = {
      amount: Math.round(parseFloat(formData.value.withdrawAmount) * 1000), // 轉換為API需要的格式
      withdraw_method:
        selectedWalletType.value === 'bank' ? 1 : selectedWalletType.value === 'usdt' ? 6 : selectedWalletType.value === 'moli' ? 7 : selectedWalletType.value === 'tf21pay' ? 8 : 0,
      withdraw_account_id: parseInt(formData.value.accountId),
    }

    const response = await createWithdrawOrder(withdrawData)

    if (response.status === 0) {
      // 儲存訂單資訊
      // withdrawOrderInfo.value = {
      //   order_number: response.data?.order_number,
      //   amount: response.data?.amount,
      //   withdraw_method: response.data?.withdraw_method,
      // }

      // 檢查是否有提領明細網址
      if (response.data) {
        withdrawDetailUrl.value = response.data.third_mapping_url || ''
        showWithdrawDetail.value = true
      } else {
        push.success(response.desc || '提領訂單創建成功！可至交易紀錄查看')
      }

      resetForm()
      closeConfirmDialog()
    } else {
      push.error(response.desc || '提領訂單創建失敗')
    }
  } catch (error) {
    console.error('提領訂單創建失敗:', error)
    push.error('提領訂單創建失敗，請稍後再試')
  } finally {
    isSubmitting.value = false
  }
}

const fetchUserData = async () => {
  try {
    const response = await getUserFind()
    if (response.status === 0) {
      userBalance.value = parseFloat(response.data.gold) || 0
      // 更新用戶store
      if (userStore.userData) {
        userStore.userData.gold = response.data.gold
      }
    }
  } catch (error) {
    console.error('獲取用戶資料失敗:', error)
  }
}

const fetchBankAccounts = async () => {
  try {
    const response = await getBankAccountList()
    if (response.status === 0) {
      bankAccounts.value = response.data || []
    }
  } catch (error) {
    console.error('獲取銀行帳戶列表失敗:', error)
  }
}

const fetchUsdtWallets = async () => {
  try {
    const response = await getUsdtWalletList()
    if (response.status === 0) {
      usdtWallets.value = response.data || []
    }
  } catch (error) {
    console.error('獲取USDT錢包列表失敗:', error)
  }
}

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

const initializeData = async () => {
  isLoading.value = true
  try {
    await Promise.all([
      fetchUserData(),
      fetchBankAccounts(),
      fetchUsdtWallets(),
      loadSystemSettings(),
    ])
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  initializeData()
})
</script>

<style scoped>
/* 錢包卡片樣式 */
.wallet-card {
  width: 200px;
  height: 150px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.wallet-card-content {
  background: #071025;
  box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
}

.wallet-card-content > .frame {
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

.wallet-card-content > .frame.active {
  background: linear-gradient(0deg, #ab8b5a, #b78c49);
}

.wallet-card-content > .content {
  width: 100%;
  height: 100%;
  background: #071025;
  box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
  z-index: 1;
}

.wallet-card-content > .content.active {
  background: linear-gradient(90deg, #333, #000);
}

/* 手機版錢包卡片樣式 */
.wallet-card-mobile {
  cursor: pointer;
  transition: all 0.3s ease;
}

.wallet-card-content-mobile {
  background: #071025;
  box-shadow: 0px 3px 8px 0px rgba(4, 0, 0, 0.25);
  border-radius: 6px;
  transition: all 0.3s ease;
  position: relative;
  height: 80px;
}

.wallet-card-content-mobile > .frame-mobile {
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

.wallet-card-content-mobile > .frame-mobile.active {
  background: linear-gradient(0deg, #ab8b5a, #b78c49);
}

.wallet-card-content-mobile > .content-mobile {
  width: 100%;
  height: 100%;
  background: #071025;
  box-shadow: 0px 3px 8px 0px rgba(4, 0, 0, 0.25);
  border-radius: 6px;
  transition: all 0.3s ease;
  position: relative;
  z-index: 1;
}

.wallet-card-content-mobile.active > .content-mobile {
  background: linear-gradient(90deg, #333, #000);
}

/* 提領標題樣式 */
.withdraw-title-container {
  display: flex;
  justify-content: center;
  width: 100%;
}

.withdraw-title-content {
  background: #071025;
  box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
  width: 100%;
}

.withdraw-title-content > .frame {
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

.withdraw-title-content > .content {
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

/* 提領表單樣式 */
.withdraw-form-content {
  background: #071025;
  box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
}

.withdraw-form-content > .frame {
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

.withdraw-form-content > .content {
  width: 100%;
  height: 100%;
  background: #071025;
  box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
  z-index: 1;
}

/* 溫馨提示樣式 */
.hint-container {
  width: 100%;
  display: flex;
  justify-content: center;
}

.hint-content {
  background-image: url('/src/assets/images/hint-bg.png');
  background-size: cover;
  background-position: center;
  border-radius: 8px;
  width: 100%;
}

/* 按鈕樣式 */
.reset-btn {
  background-image: url('/src/assets/images/withdraw-reset-btn.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  border: none;
}

.submit-btn {
  background-image: url('/src/assets/images/withdraw-submit-btn.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  border: none;
}

/* 提領頁面客製化下拉框樣式 */
.withdraw-custom-select-wrapper :deep(.select-trigger) {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  color: white;
  font-size: 14px;
  min-height: 48px;
  pointer-events: auto;
  cursor: pointer;
}

.withdraw-custom-select-wrapper :deep(.select-trigger:hover) {
  border-color: #ffa200;
}

.withdraw-custom-select-wrapper :deep(.custom-select.is-active .select-trigger) {
  border-color: #ffa200;
  box-shadow: 0 0 0 1px rgba(255, 162, 0, 0.2);
}

.withdraw-custom-select-wrapper :deep(.dropdown-content) {
  background: rgba(38, 48, 66, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
}

.withdraw-custom-select-wrapper :deep(.dropdown-item) {
  color: white;
  font-size: 14px;
}

.withdraw-custom-select-wrapper :deep(.dropdown-item:hover) {
  background: rgba(255, 162, 0, 0.1);
  border-left-color: #ffa200;
}

.withdraw-custom-select-wrapper :deep(.dropdown-item.selected) {
  background: rgba(255, 162, 0, 0.2);
  color: #ffa200;
  border-left-color: #ffa200;
}

/* 禁用狀態樣式 */
.withdraw-custom-select-wrapper :deep(.custom-select.disabled .select-trigger) {
  background: rgba(255, 255, 255, 0.05);
  color: rgba(255, 255, 255, 0.5);
  cursor: not-allowed;
  border-color: rgba(255, 255, 255, 0.1);
  opacity: 0.6;
}
</style>
