<template>
  <div class="bg-transparent">
    <!-- 手機版 Header -->
    <MobilePageHeader title="帳戶管理" />
    <img
      src="@/assets/images/page_account_bg.png"
      alt="notis-bg"
      class="fixed bottom-0 right-0 opacity-10"
    />
    <div class="relative z-1">
      <div
        class="mb-4 account-header md:px-2 px-4 py-2 mx-2 mt-2 md:mx-0 md:mt-0 rounded-lg md:rounded-none"
      >
        <!-- 桌面版布局 -->
        <div class="hidden md:flex items-center justify-between">
          <div class="flex items-center">
            <h1 class="text-[#DBB275] text-[16px] font-normal mr-4">個人資料</h1>
            <div class="text-[#FBFBFB] text-[14px]">為確保帳戶安全，請填寫完整相關資訊</div>
          </div>
          <!-- 認證狀態顯示 -->
          <div class="flex items-center gap-4">
            <!-- 身份認證狀態 -->
            <div class="flex items-center gap-2">
              <span class="text-[#FBFBFB] text-[14px]">身份認證：</span>
              <span
                :class="[
                  'px-3 py-1 rounded-full text-[12px] font-medium',
                  getVerifyStatusStyle(verifyStatus),
                ]"
              >
                {{ getVerifyStatusText(verifyStatus) }}
              </span>
            </div>

            <!-- 銀行戶頭驗證狀態 -->
            <div class="flex items-center gap-2">
              <span class="text-[#FBFBFB] text-[14px]">銀行戶頭：</span>
              <span
                :class="[
                  'px-3 py-1 rounded-full text-[12px] font-medium',
                  getBankVerifyStatusStyle(),
                ]"
              >
                {{ getBankVerifyStatusText() }}
              </span>
            </div>

            <!-- 虛擬貨幣驗證狀態 -->
            <div class="flex items-center gap-2">
              <span class="text-[#FBFBFB] text-[14px]">虛擬貨幣：</span>
              <span
                :class="[
                  'px-3 py-1 rounded-full text-[12px] font-medium',
                  getUsdtVerifyStatusStyle(),
                ]"
              >
                {{ getUsdtVerifyStatusText() }}
              </span>
            </div>
          </div>
        </div>

        <!-- 手機版布局 -->
        <div class="md:hidden">
          <div class="flex items-center justify-between mb-3">
            <h1 class="text-[#DBB275] text-[16px] font-normal">個人資料</h1>
          </div>
          <div class="text-[#FBFBFB] text-[12px] mb-3">為確保帳戶安全，請填寫完整相關資訊</div>
          <!-- 手機版認證狀態 - 垂直排列 -->
          <div class="space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-[#FBFBFB] text-[12px]">身份認證</span>
              <span
                :class="[
                  'px-2 py-1 rounded-full text-[10px] font-medium',
                  getVerifyStatusStyle(verifyStatus),
                ]"
              >
                {{ getVerifyStatusText(verifyStatus) }}
              </span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-[#FBFBFB] text-[12px]">銀行戶頭</span>
              <span
                :class="[
                  'px-2 py-1 rounded-full text-[10px] font-medium',
                  getBankVerifyStatusStyle(),
                ]"
              >
                {{ getBankVerifyStatusText() }}
              </span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-[#FBFBFB] text-[12px]">虛擬貨幣</span>
              <span
                :class="[
                  'px-2 py-1 rounded-full text-[10px] font-medium',
                  getUsdtVerifyStatusStyle(),
                ]"
              >
                {{ getUsdtVerifyStatusText() }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- 編輯密碼按鈕 -->
      <div class="flex justify-end mb-4 px-4 md:px-0">
        <button
          type="button"
          @click="openPasswordModal"
          class="px-6 py-2 bg-[#D3CDA8] text-black rounded-lg hover:bg-[#FFA200] transition-colors font-semibold text-[14px] md:text-[16px]"
        >
          編輯密碼
        </button>
      </div>

      <!-- 個人資料表單 -->
      <div class="">
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <!-- 個人資料欄位 -->
          <div class="px-4 md:px-0">
            <!-- 桌面版布局 -->
            <div class="hidden md:flex flex-wrap space-x-2 space-y-2 pr-80">
              <!-- 姓名 -->
              <div class="flex items-center w-1/3 max-w-[350px]">
                <label class="text-[#FFD084] text-[14px] input-label">姓名</label>
                <input
                  v-model="profileForm.realName"
                  type="text"
                  placeholder="請輸入您的姓名"
                  required
                  :disabled="!isFormEditable"
                  class="w-full border border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:outline-none transition-colors input-field"
                  :class="{ 'opacity-50 cursor-not-allowed': !isFormEditable }"
                />
              </div>

              <!-- LINE -->
              <div class="flex items-center w-1/3 max-w-[350px]">
                <label class="text-[#FFD084] text-[14px] input-label">LINE</label>
                <input
                  v-model="profileForm.line"
                  type="text"
                  placeholder="請輸入您的LINE"
                  :disabled="!isFormEditable"
                  class="w-full border border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:outline-none transition-colors input-field"
                  :class="{ 'opacity-50 cursor-not-allowed': !isFormEditable }"
                />
              </div>

              <!-- 電話 -->
              <div class="flex items-center w-1/3 max-w-[350px]">
                <label class="text-[#FFD084] text-[14px] input-label">電話</label>
                <input
                  v-model="profileForm.phone"
                  type="tel"
                  placeholder="請輸入您的電話號碼"
                  required
                  :disabled="!isFormEditable"
                  class="w-full border border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:outline-none transition-colors input-field"
                  :class="{ 'opacity-50 cursor-not-allowed': !isFormEditable }"
                />
              </div>

              <!-- 提領密碼 -->
              <div class="flex items-center w-1/3 max-w-[350px]">
                <label class="text-[#FFD084] text-[14px] input-label">提領密碼</label>
                <input
                  v-model="profileForm.withdrawPassword"
                  type="password"
                  placeholder="請設定提領密碼"
                  required
                  :disabled="!isFormEditable"
                  class="w-full border border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:outline-none transition-colors input-field"
                  :class="{ 'opacity-50 cursor-not-allowed': !isFormEditable }"
                />
              </div>

              <!-- 生日 -->
              <div class="flex items-center w-1/3 max-w-[350px]">
                <label class="text-[#FFD084] text-[14px] input-label">生日</label>
                <input
                  v-model="profileForm.birthday"
                  type="date"
                  required
                  :disabled="!isFormEditable"
                  class="w-full border border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:outline-none transition-colors input-field date-input-white"
                  :class="{ 'opacity-50 cursor-not-allowed': !isFormEditable }"
                />
              </div>

              <!-- 暱稱 -->
              <div class="flex items-center w-1/3 max-w-[350px]">
                <label class="text-[#FFD084] text-[14px] input-label">暱稱</label>
                <input
                  v-model="profileForm.nickname"
                  type="text"
                  placeholder="請輸入您的暱稱"
                  required
                  :disabled="!isFormEditable"
                  class="w-full border border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:outline-none transition-colors input-field"
                  :class="{ 'opacity-50 cursor-not-allowed': !isFormEditable }"
                />
              </div>
              <!-- 密碼 -->
              <div class="flex items-center w-1/3 max-w-[350px]">
                <label class="text-[#FFD084] text-[14px] input-label">密碼</label>
                <input
                  v-model="profileForm.password"
                  type="password"
                  placeholder="請輸入您的登入密碼"
                  required
                  :disabled="!isFormEditable"
                  class="w-full border border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:outline-none transition-colors input-field"
                  :class="{ 'opacity-50 cursor-not-allowed': !isFormEditable }"
                />
              </div>
            </div>

            <!-- 手機版布局 -->
            <div class="md:hidden space-y-4">
              <!-- 姓名 -->
              <div class="space-y-2">
                <label class="text-[#FFD084] text-[14px] block">姓名</label>
                <input
                  v-model="profileForm.realName"
                  type="text"
                  placeholder="請輸入您的姓名"
                  required
                  :disabled="!isFormEditable"
                  class="w-full px-4 py-3 bg-[#263042] border border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:border-[#D3CDA8] focus:outline-none transition-colors"
                  :class="{ 'opacity-50 cursor-not-allowed': !isFormEditable }"
                />
              </div>

              <!-- LINE -->
              <div class="space-y-2">
                <label class="text-[#FFD084] text-[14px] block">LINE</label>
                <input
                  v-model="profileForm.line"
                  type="text"
                  placeholder="請輸入您的LINE"
                  :disabled="!isFormEditable"
                  class="w-full px-4 py-3 bg-[#263042] border border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:border-[#D3CDA8] focus:outline-none transition-colors"
                  :class="{ 'opacity-50 cursor-not-allowed': !isFormEditable }"
                />
              </div>

              <!-- 電話 -->
              <div class="space-y-2">
                <label class="text-[#FFD084] text-[14px] block">電話</label>
                <input
                  v-model="profileForm.phone"
                  type="tel"
                  placeholder="請輸入您的電話號碼"
                  required
                  :disabled="!isFormEditable"
                  class="w-full px-4 py-3 bg-[#263042] border border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:border-[#D3CDA8] focus:outline-none transition-colors"
                  :class="{ 'opacity-50 cursor-not-allowed': !isFormEditable }"
                />
              </div>

              <!-- 提領密碼 -->
              <div class="space-y-2">
                <label class="text-[#FFD084] text-[14px] block">提領密碼</label>
                <input
                  v-model="profileForm.withdrawPassword"
                  type="password"
                  placeholder="請設定提領密碼"
                  required
                  :disabled="!isFormEditable"
                  class="w-full px-4 py-3 bg-[#263042] border border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:border-[#D3CDA8] focus:outline-none transition-colors"
                  :class="{ 'opacity-50 cursor-not-allowed': !isFormEditable }"
                />
              </div>

              <!-- 生日 -->
              <div class="space-y-2">
                <label class="text-[#FFD084] text-[14px] block">生日</label>
                <input
                  v-model="profileForm.birthday"
                  type="date"
                  required
                  :disabled="!isFormEditable"
                  class="w-full px-4 py-3 bg-[#263042] border border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:border-[#D3CDA8] focus:outline-none transition-colors date-input-white"
                  :class="{ 'opacity-50 cursor-not-allowed': !isFormEditable }"
                />
              </div>

              <!-- 暱稱 -->
              <div class="space-y-2">
                <label class="text-[#FFD084] text-[14px] block">暱稱</label>
                <input
                  v-model="profileForm.nickname"
                  type="text"
                  placeholder="請輸入您的暱稱"
                  required
                  :disabled="!isFormEditable"
                  class="w-full px-4 py-3 bg-[#263042] border border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:border-[#D3CDA8] focus:outline-none transition-colors"
                  :class="{ 'opacity-50 cursor-not-allowed': !isFormEditable }"
                />
              </div>

              <!-- 密碼 -->
              <div class="space-y-2">
                <label class="text-[#FFD084] text-[14px] block">密碼</label>
                <input
                  v-model="profileForm.password"
                  type="password"
                  placeholder="請輸入您的登入密碼"
                  required
                  :disabled="!isFormEditable"
                  class="w-full px-4 py-3 bg-[#263042] border border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:border-[#D3CDA8] focus:outline-none transition-colors"
                  :class="{ 'opacity-50 cursor-not-allowed': !isFormEditable }"
                />
              </div>
            </div>
          </div>

          <div class="px-4 md:px-0 mb-6">
            <div class="bg-[rgba(38,48,66,0.4)] rounded-lg p-4 border border-[#DBB275] space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-[#FFD084] text-[12px] font-medium">超商綁定</span>
                <span
                  class="text-[12px]"
                  :class="{
                    'text-[#D3CDA8]': isIbonStoreBound,
                    'text-[#A8A8A8]': !isIbonStoreBound,
                  }"
                >
                  {{ isIbonStoreBound ? '已綁定' : '尚未綁定' }}
                </span>
              </div>

              <div class="flex items-center gap-2">
                <input
                  :value="isIbonStoreBound ? boundStoreDisplay : ibonStoreKeyword"
                  type="text"
                  class="flex-1 px-3 py-2 bg-[#263042] border border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:border-[#D3CDA8] focus:outline-none transition-colors"
                  :placeholder="isIbonStoreBound ? '已綁定店家，無法修改' : '請輸入地址或門市名稱搜尋'"
                  :readonly="isIbonStoreBound"
                  @input="handleIbonKeywordInput"
                />
                <button
                  type="button"
                  class="px-3 py-2 bg-[#D3CDA8] text-black rounded-lg text-[14px] font-medium hover:bg-[#FFA200] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  @click="handleSearchIbonStore()"
                  :disabled="isIbonStoreBound || isSearchingIbonStore"
                >
                  {{ isSearchingIbonStore ? '搜尋中...' : '查詢' }}
                </button>
              </div>

              <p class="text-white text-[14px] font-semibold">{{ selectedIbonStoreLabel }}</p>
              <p v-if="profileForm.ibonStoreAddress" class="text-[#A8A8A8] text-[12px]">{{ profileForm.ibonStoreAddress }}</p>

              <div v-if="!isIbonStoreBound">
                <div v-if="ibonStoreResults.length" class="space-y-2">
                  <button
                    v-for="store in ibonStoreResults"
                    :key="store.id"
                    type="button"
                    @click="handleSelectIbonStore(store)"
                    class="w-full text-left rounded-lg border px-4 py-3 transition-colors bg-[#111a2b] hover:border-[#D3CDA8]"
                    :class="profileForm.ibonStoreId === store.id ? 'border-[#D3CDA8]' : 'border-[#394665]'"
                  >
                    <div class="text-[#FFD084] font-medium text-[14px]">{{ store.store }}</div>
                    <div class="text-[#A8A8A8] text-[12px]">{{ store.city }} · {{ store.address }}</div>
                    <div class="text-[#A8A8A8] text-[12px]">店號：{{ store.id }}</div>
                  </button>
                </div>

                <div v-else class="text-[#A8A8A8] text-[12px]">
                  <span v-if="isSearchingIbonStore">搜尋中...</span>
                  <span v-else-if="ibonStoreSearchMessage">{{ ibonStoreSearchMessage }}</span>
                  <span v-else>輸入地址或店名後即可取得可選超商</span>
                </div>
              </div>
            </div>
          </div>

          <div class="mb-4">
            <!-- 桌面版 -->
            <div
              class="hidden md:flex items-center account-header md:px-2 px-4 py-2 mx-2 mt-2 md:mx-0 md:mt-0 rounded-lg md:rounded-none"
            >
              <h1 class="text-[#DBB275] text-[16px] font-normal mr-4">實名認證</h1>
              <div
                @click="openExampleModal"
                class="text-[#FBFBFB] text-[14px] underline cursor-pointer hover:text-[#DBB275] transition-colors"
              >
                查看範例
              </div>
            </div>
            <!-- 手機版 -->
            <div class="md:hidden">
              <div class="flex items-center justify-between mb-3">
                <h1 class="text-[#DBB275] text-[16px] font-normal">實名認證</h1>
                <div
                  @click="openExampleModal"
                  class="text-[#FBFBFB] text-[12px] underline cursor-pointer hover:text-[#DBB275] transition-colors"
                >
                  查看範例
                </div>
              </div>
            </div>
          </div>

          <!-- Tab 選項按鈕 -->
          <div class="px-4 md:px-0 mb-6">
            <!-- 桌面版 Tab -->
            <div class="hidden md:flex space-x-2">
              <button
                @click="currentVerificationTab = 'identity'"
                :class="[
                  'px-4 py-2 rounded-lg text-[14px] font-medium transition-colors',
                  currentVerificationTab === 'identity'
                    ? 'bg-[#D3CDA8] text-black'
                    : 'bg-[#263042] text-[#DBB275] border border-[#DBB275] hover:bg-[#DBB275] hover:text-black',
                ]"
              >
                身份證驗證
              </button>
              <button
                @click="currentVerificationTab = 'bank'"
                :class="[
                  'px-4 py-2 rounded-lg text-[14px] font-medium transition-colors',
                  currentVerificationTab === 'bank'
                    ? 'bg-[#D3CDA8] text-black'
                    : 'bg-[#263042] text-[#DBB275] border border-[#DBB275] hover:bg-[#DBB275] hover:text-black',
                ]"
              >
                銀行戶頭驗證
              </button>
              <button
                @click="currentVerificationTab = 'virtual'"
                :class="[
                  'px-4 py-2 rounded-lg text-[14px] font-medium transition-colors hidden',
                  currentVerificationTab === 'virtual'
                    ? 'bg-[#D3CDA8] text-black'
                    : 'bg-[#263042] text-[#DBB275] border border-[#DBB275] hover:bg-[#DBB275] hover:text-black',
                ]"
              >
                虛擬貨幣驗證
              </button>
              <button
                @click="currentVerificationTab = 'store'"
                :class="[
                  'px-4 py-2 rounded-lg text-[14px] font-medium transition-colors hidden',
                  currentVerificationTab === 'store'
                    ? 'bg-[#D3CDA8] text-black'
                    : 'bg-[#263042] text-[#DBB275] border border-[#DBB275] hover:bg-[#DBB275] hover:text-black',
                ]"
              >
                超商店號綁定
              </button>
              <button
                @click="currentVerificationTab = 'ewallet'"
                :class="[
                  'px-4 py-2 rounded-lg text-[14px] font-medium transition-colors hidden',
                  currentVerificationTab === 'ewallet'
                    ? 'bg-[#D3CDA8] text-black'
                    : 'bg-[#263042] text-[#DBB275] border border-[#DBB275] hover:bg-[#DBB275] hover:text-black',
                ]"
              >
                電子錢包驗證
              </button>
              <button
                @click="currentVerificationTab = 'usdt'"
                :class="[
                  'px-4 py-2 rounded-lg text-[14px] font-medium transition-colors',
                  currentVerificationTab === 'usdt'
                    ? 'bg-[#D3CDA8] text-black'
                    : 'bg-[#263042] text-[#DBB275] border border-[#DBB275] hover:bg-[#DBB275] hover:text-black',
                ]"
              >
                USDT驗證
              </button>
            </div>

            <!-- 手機版 Tab - 橫向滾動 -->
            <div class="md:hidden overflow-x-auto">
              <div class="flex space-x-2 min-w-max pb-2">
                <button
                  @click="currentVerificationTab = 'identity'"
                  :class="[
                    'px-3 py-2 rounded-lg text-[12px] font-medium transition-colors whitespace-nowrap',
                    currentVerificationTab === 'identity'
                      ? 'bg-[#D3CDA8] text-black'
                      : 'bg-[#263042] text-[#DBB275] border border-[#DBB275]',
                  ]"
                >
                  身份證驗證
                </button>
                <button
                  @click="currentVerificationTab = 'bank'"
                  :class="[
                    'px-3 py-2 rounded-lg text-[12px] font-medium transition-colors whitespace-nowrap',
                    currentVerificationTab === 'bank'
                      ? 'bg-[#D3CDA8] text-black'
                      : 'bg-[#263042] text-[#DBB275] border border-[#DBB275]',
                  ]"
                >
                  銀行戶頭
                </button>
                <button
                  @click="currentVerificationTab = 'virtual'"
                  :class="[
                    'px-3 py-2 rounded-lg text-[12px] font-medium transition-colors whitespace-nowrap hidden',
                    currentVerificationTab === 'virtual'
                      ? 'bg-[#D3CDA8] text-black'
                      : 'bg-[#263042] text-[#DBB275] border border-[#DBB275]',
                  ]"
                >
                  虛擬貨幣
                </button>
                <button
                  @click="currentVerificationTab = 'store'"
                  :class="[
                    'px-3 py-2 rounded-lg text-[12px] font-medium transition-colors whitespace-nowrap hidden',
                    currentVerificationTab === 'store'
                      ? 'bg-[#D3CDA8] text-black'
                      : 'bg-[#263042] text-[#DBB275] border border-[#DBB275]',
                  ]"
                >
                  超商店號
                </button>
                <button
                  @click="currentVerificationTab = 'ewallet'"
                  :class="[
                    'px-3 py-2 rounded-lg text-[12px] font-medium transition-colors whitespace-nowrap hidden',
                    currentVerificationTab === 'ewallet'
                      ? 'bg-[#D3CDA8] text-black'
                      : 'bg-[#263042] text-[#DBB275] border border-[#DBB275]',
                  ]"
                >
                  電子錢包
                </button>
                <button
                  @click="currentVerificationTab = 'usdt'"
                  :class="[
                    'px-3 py-2 rounded-lg text-[12px] font-medium transition-colors whitespace-nowrap',
                    currentVerificationTab === 'usdt'
                      ? 'bg-[#D3CDA8] text-black'
                      : 'bg-[#263042] text-[#DBB275] border border-[#DBB275]',
                  ]"
                >
                  USDT
                </button>
              </div>
            </div>
          </div>

          <!-- Tab 內容區域 -->
          <div class="mt-8 px-4 md:px-0">
            <!-- 身份證驗證 Tab -->
            <template v-if="currentVerificationTab === 'identity'">
              <!-- 桌面版布局 -->
              <div class="hidden md:grid grid-cols-1 lg:grid-cols-2 gap-6">
                <!-- 身分證正面+手寫資料 -->
                <div
                  class="bg-[rgba(38,48,66,0.4)] rounded-lg p-6 border-1 border-dashed border-[#DBB275]"
                >
                  <div class="text-center">
                    <div class="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                      <img
                        v-if="!profileForm.idCardFrontUrl"
                        src="@/assets/images/upload-icon.png"
                        alt="upload"
                        class="w-16 h-16 mb-2"
                      />
                      <span v-else class="text-green-500 text-[24px]">✓</span>
                    </div>
                    <h3 class="text-[#fff] text-[14px] mb-2">
                      身分證正面+手寫資料 <br />《未提供完整將退件處理》
                    </h3>
                    <p class="text-[#DBB275] text-[14px] mb-4">（點擊上傳圖檔）</p>

                    <!-- 狀態顯示 -->
                    <div class="mb-4">
                      <div
                        v-if="profileForm.idCardFrontUrl && verifyStatus === 4"
                        class="text-red-500 text-[12px] flex items-center justify-center"
                      >
                        <span class="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                        驗證失敗，請重新上傳
                      </div>
                      <div
                        v-else-if="profileForm.idCardFrontUrl && verifyStatus === 2"
                        class="text-yellow-500 text-[12px] flex items-center justify-center"
                      >
                        <span class="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                        審核中
                      </div>
                      <div
                        v-else-if="profileForm.idCardFrontUrl && verifyStatus === 3"
                        class="text-green-500 text-[12px] flex items-center justify-center"
                      >
                        <span class="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                        驗證成功
                      </div>
                    </div>

                    <input
                      type="file"
                      accept="image/*"
                      class="hidden"
                      id="id-front"
                      @change="handleIdFrontUpload"
                      :disabled="uploading.front || !isFormEditable"
                    />
                    <label
                      for="id-front"
                      :class="{
                        'cursor-pointer': isFormEditable,
                        'cursor-not-allowed': !isFormEditable,
                      }"
                    >
                      <div
                        class="w-full h-32 border-2 border-dashed border-[rgba(255,255,255,0.3)] rounded-lg flex items-center justify-center hover:border-[#D3CDA8] transition-colors overflow-hidden"
                        :class="{ 'opacity-50': uploading.front || !isFormEditable }"
                      >
                        <span v-if="uploading.front" class="text-[#FFA200] text-[14px]"
                          >上傳中...</span
                        >
                        <div v-else-if="profileForm.idCardFrontUrl" class="relative w-full h-full">
                          <img
                            :src="profileForm.idCardFrontUrl"
                            alt="身分證正面"
                            class="w-full h-full object-cover rounded-lg"
                          />
                          <div
                            v-if="isFormEditable"
                            class="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                          >
                            <span class="text-white text-[12px]">點擊重新上傳</span>
                          </div>
                        </div>
                        <span v-else class="text-[#B0B0B0] text-[14px]">{{
                          isFormEditable ? '點擊上傳' : '無法編輯'
                        }}</span>
                      </div>
                    </label>
                  </div>
                </div>

                <!-- 身分證反面+手寫資料 -->
                <div
                  class="bg-[rgba(38,48,66,0.4)] rounded-lg p-6 border-1 border-dashed border-[#DBB275]"
                >
                  <div class="text-center">
                    <div class="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                      <img
                        v-if="!profileForm.idCardBackUrl"
                        src="@/assets/images/upload-icon.png"
                        alt="upload"
                        class="w-16 h-16 mb-2"
                      />
                      <span v-else class="text-green-500 text-[24px]">✓</span>
                    </div>
                    <h3 class="text-[#fff] text-[14px] mb-2">
                      身分證反面+手寫資料 <br />《未提供完整將退件處理》
                    </h3>
                    <p class="text-[#DBB275] text-[14px] mb-4">（點擊上傳圖檔）</p>

                    <!-- 狀態顯示 -->
                    <div class="mb-4">
                      <div
                        v-if="profileForm.idCardBackUrl && verifyStatus === 4"
                        class="text-red-500 text-[12px] flex items-center justify-center"
                      >
                        <span class="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                        驗證失敗，請重新上傳
                      </div>
                      <div
                        v-else-if="profileForm.idCardBackUrl && verifyStatus === 2"
                        class="text-yellow-500 text-[12px] flex items-center justify-center"
                      >
                        <span class="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                        審核中
                      </div>
                      <div
                        v-else-if="profileForm.idCardBackUrl && verifyStatus === 3"
                        class="text-green-500 text-[12px] flex items-center justify-center"
                      >
                        <span class="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                        驗證成功
                      </div>
                    </div>

                    <input
                      type="file"
                      accept="image/*"
                      class="hidden"
                      id="id-back"
                      @change="handleIdBackUpload"
                      :disabled="uploading.back || !isFormEditable"
                    />
                    <label
                      for="id-back"
                      :class="{
                        'cursor-pointer': isFormEditable,
                        'cursor-not-allowed': !isFormEditable,
                      }"
                    >
                      <div
                        class="w-full h-32 border-2 border-dashed border-[rgba(255,255,255,0.3)] rounded-lg flex items-center justify-center hover:border-[#D3CDA8] transition-colors overflow-hidden"
                        :class="{ 'opacity-50': uploading.back || !isFormEditable }"
                      >
                        <span v-if="uploading.back" class="text-[#FFA200] text-[14px]"
                          >上傳中...</span
                        >
                        <div v-else-if="profileForm.idCardBackUrl" class="relative w-full h-full">
                          <img
                            :src="profileForm.idCardBackUrl"
                            alt="身分證反面"
                            class="w-full h-full object-cover rounded-lg"
                          />
                          <div
                            v-if="isFormEditable"
                            class="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                          >
                            <span class="text-white text-[12px]">點擊重新上傳</span>
                          </div>
                        </div>
                        <span v-else class="text-[#B0B0B0] text-[14px]">{{
                          isFormEditable ? '點擊上傳' : '無法編輯'
                        }}</span>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              <!-- 手機版布局 -->
              <div class="md:hidden space-y-6">
                <!-- 身分證正面+手寫資料 -->
                <div
                  class="bg-[rgba(38,48,66,0.4)] rounded-lg p-4 border border-dashed border-[#DBB275]"
                >
                  <div class="text-center">
                    <div class="w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                      <img
                        v-if="!profileForm.idCardFrontUrl"
                        src="@/assets/images/upload-icon.png"
                        alt="upload"
                        class="w-12 h-12 mb-2"
                      />
                      <span v-else class="text-green-500 text-[20px]">✓</span>
                    </div>
                    <h3 class="text-[#fff] text-[12px] mb-2">
                      身分證正面+手寫資料<br />《未提供完整將退件處理》
                    </h3>
                    <p class="text-[#DBB275] text-[12px] mb-3">（點擊上傳圖檔）</p>

                    <!-- 狀態顯示 -->
                    <div class="mb-3">
                      <div
                        v-if="profileForm.idCardFrontUrl && verifyStatus === 4"
                        class="text-red-500 text-[10px] flex items-center justify-center"
                      >
                        <span class="w-1.5 h-1.5 bg-red-500 rounded-full mr-1"></span>
                        驗證失敗，請重新上傳
                      </div>
                      <div
                        v-else-if="profileForm.idCardFrontUrl && verifyStatus === 2"
                        class="text-yellow-500 text-[10px] flex items-center justify-center"
                      >
                        <span class="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-1"></span>
                        審核中
                      </div>
                      <div
                        v-else-if="profileForm.idCardFrontUrl && verifyStatus === 3"
                        class="text-green-500 text-[10px] flex items-center justify-center"
                      >
                        <span class="w-1.5 h-1.5 bg-green-500 rounded-full mr-1"></span>
                        驗證成功
                      </div>
                    </div>

                    <input
                      type="file"
                      accept="image/*"
                      class="hidden"
                      id="mobile-id-front"
                      @change="handleIdFrontUpload"
                      :disabled="uploading.front || !isFormEditable"
                    />
                    <label
                      for="mobile-id-front"
                      :class="{
                        'cursor-pointer': isFormEditable,
                        'cursor-not-allowed': !isFormEditable,
                      }"
                    >
                      <div
                        class="w-full h-24 border-2 border-dashed border-[rgba(255,255,255,0.3)] rounded-lg flex items-center justify-center hover:border-[#D3CDA8] transition-colors overflow-hidden"
                        :class="{ 'opacity-50': uploading.front || !isFormEditable }"
                      >
                        <span v-if="uploading.front" class="text-[#FFA200] text-[12px]"
                          >上傳中...</span
                        >
                        <div v-else-if="profileForm.idCardFrontUrl" class="relative w-full h-full">
                          <img
                            :src="profileForm.idCardFrontUrl"
                            alt="身分證正面"
                            class="w-full h-full object-cover rounded-lg"
                          />
                          <div
                            v-if="isFormEditable"
                            class="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                          >
                            <span class="text-white text-[10px]">點擊重新上傳</span>
                          </div>
                        </div>
                        <span v-else class="text-[#B0B0B0] text-[12px]">{{
                          isFormEditable ? '點擊上傳' : '無法編輯'
                        }}</span>
                      </div>
                    </label>
                  </div>
                </div>

                <!-- 身分證反面+手寫資料 -->
                <div
                  class="bg-[rgba(38,48,66,0.4)] rounded-lg p-4 border border-dashed border-[#DBB275]"
                >
                  <div class="text-center">
                    <div class="w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                      <img
                        v-if="!profileForm.idCardBackUrl"
                        src="@/assets/images/upload-icon.png"
                        alt="upload"
                        class="w-12 h-12 mb-2"
                      />
                      <span v-else class="text-green-500 text-[20px]">✓</span>
                    </div>
                    <h3 class="text-[#fff] text-[12px] mb-2">
                      身分證反面+手寫資料<br />《未提供完整將退件處理》
                    </h3>
                    <p class="text-[#DBB275] text-[12px] mb-3">（點擊上傳圖檔）</p>

                    <!-- 狀態顯示 -->
                    <div class="mb-3">
                      <div
                        v-if="profileForm.idCardBackUrl && verifyStatus === 4"
                        class="text-red-500 text-[10px] flex items-center justify-center"
                      >
                        <span class="w-1.5 h-1.5 bg-red-500 rounded-full mr-1"></span>
                        驗證失敗，請重新上傳
                      </div>
                      <div
                        v-else-if="profileForm.idCardBackUrl && verifyStatus === 2"
                        class="text-yellow-500 text-[10px] flex items-center justify-center"
                      >
                        <span class="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-1"></span>
                        審核中
                      </div>
                      <div
                        v-else-if="profileForm.idCardBackUrl && verifyStatus === 3"
                        class="text-green-500 text-[10px] flex items-center justify-center"
                      >
                        <span class="w-1.5 h-1.5 bg-green-500 rounded-full mr-1"></span>
                        驗證成功
                      </div>
                    </div>

                    <input
                      type="file"
                      accept="image/*"
                      class="hidden"
                      id="mobile-id-back"
                      @change="handleIdBackUpload"
                      :disabled="uploading.back || !isFormEditable"
                    />
                    <label
                      for="mobile-id-back"
                      :class="{
                        'cursor-pointer': isFormEditable,
                        'cursor-not-allowed': !isFormEditable,
                      }"
                    >
                      <div
                        class="w-full h-24 border-2 border-dashed border-[rgba(255,255,255,0.3)] rounded-lg flex items-center justify-center hover:border-[#D3CDA8] transition-colors overflow-hidden"
                        :class="{ 'opacity-50': uploading.back || !isFormEditable }"
                      >
                        <span v-if="uploading.back" class="text-[#FFA200] text-[12px]"
                          >上傳中...</span
                        >
                        <div v-else-if="profileForm.idCardBackUrl" class="relative w-full h-full">
                          <img
                            :src="profileForm.idCardBackUrl"
                            alt="身分證反面"
                            class="w-full h-full object-cover rounded-lg"
                          />
                          <div
                            v-if="isFormEditable"
                            class="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                          >
                            <span class="text-white text-[10px]">點擊重新上傳</span>
                          </div>
                        </div>
                        <span v-else class="text-[#B0B0B0] text-[12px]">{{
                          isFormEditable ? '點擊上傳' : '無法編輯'
                        }}</span>
                      </div>
                    </label>
                  </div>
                </div>

              </div>

            <!-- 身分證字號與發證資訊 -->
            <div class="space-y-6 mt-8 md:mt-12">
              <div class="grid gap-4 md:grid-cols-3">
                <div class="md:col-span-3">
                  <h3 class="text-[#fff] text-[14px] mb-2">請填寫您的身分證字號</h3>
                  <input
                    v-model="profileForm.identityNumber"
                    type="text"
                    placeholder="起首為一個大寫英文字母接九個阿拉伯數字"
                    required
                    :disabled="!isFormEditable"
                    class="w-full px-4 py-3 bg-[#263042] border border-dashed border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:border-[#D3CDA8] focus:outline-none transition-colors"
                    :class="{ 'opacity-50 cursor-not-allowed': !isFormEditable }"
                  />
                  <div class="text-[#A8A8A8] text-[12px]">
                    起首為一個大寫英文字母接續的九個阿拉伯数字
                  </div>
                </div>
              </div>
              <div class="grid gap-4 md:grid-cols-3">
                <div>
                  <h3 class="text-[#fff] text-[14px] mb-2">發證地點</h3>
                  <div class="custom-select-wrapper">
                    <CustomSelect
                      v-model="profileForm.issueSiteId"
                      :options="issueSiteOptions"
                      placeholder="請選擇發證地點"
                      :disabled="!isFormEditable"
                    />
                  </div>
                </div>
                <div>
                  <h3 class="text-[#fff] text-[14px] mb-2">領補換類別</h3>
                  <div class="custom-select-wrapper">
                    <CustomSelect
                      v-model="profileForm.applyCode"
                      :options="applyCodeOptions"
                      placeholder="請選擇類別"
                      :disabled="!isFormEditable"
                    />
                  </div>
                </div>
                <div>
                  <h3 class="text-[#fff] text-[14px] mb-2">發證日期</h3>
                      <input
                        v-model="profileForm.applyDate"
                        type="text"
                        placeholder="民國YYYMMDD，例如 1140105"
                        :disabled="!isFormEditable"
                        class="w-full px-4 py-3 bg-[#263042] border border-dashed border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:border-[#D3CDA8] focus:outline-none transition-colors"
                        :class="{ 'opacity-50 cursor-not-allowed': !isFormEditable }"
                      />
                  <p class="text-[#B0B0B0] text-[12px] mt-1">會自動轉換為民國YYYMMDD</p>
                </div>
              </div>
            </div>

            <div class="flex justify-center mt-6" v-if="verifyStatus !== 3">
              <button
                type="button"
                @click="handleIdentitySubmit"
                :disabled="isSubmitting || verifyStatus === 2"
                class="w-full px-6 py-3 bg-[#D3CDA8] text-black rounded-lg hover:bg-[#FFA200] transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {{ getIdentitySubmitButtonText }}
              </button>
            </div>

          </template>

            <!-- 銀行戶頭驗證 Tab -->
            <template v-if="currentVerificationTab === 'bank'">
              <!-- 桌面版布局 -->
              <div class="hidden md:grid grid-cols-1 lg:grid-cols-1 gap-6">
                <!-- 存摺封面 -->
                <div
                  class="bg-[rgba(38,48,66,0.4)] rounded-lg p-6 border-1 border-dashed border-[#DBB275] w-[60%] mx-auto"
                >
                  <div class="text-center">
                    <div class="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                      <img
                        v-if="!bankForm.bankAccountImgPath"
                        src="@/assets/images/upload-icon.png"
                        alt="upload"
                        class="w-16 h-16 mb-2"
                      />
                      <span v-else class="text-green-500 text-[24px]">✓</span>
                    </div>
                    <h3 class="text-[#fff] text-[14px] mb-2">存摺封面</h3>
                    <p class="text-[#DBB275] text-[14px] mb-4">（點擊上傳圖檔）</p>

                    <!-- 狀態顯示 -->
                    <div class="mb-4">
                      <div
                        v-if="
                          bankForm.bankAccountImgPath &&
                          bankAccountData &&
                          bankAccountData.verify_status === 4
                        "
                        class="text-red-500 text-[12px] flex items-center justify-center"
                      >
                        <span class="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                        驗證失敗，請重新上傳
                      </div>
                      <div
                        v-else-if="
                          bankForm.bankAccountImgPath &&
                          bankAccountData &&
                          bankAccountData.verify_status === 2
                        "
                        class="text-yellow-500 text-[12px] flex items-center justify-center"
                      >
                        <span class="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                        審核中
                      </div>
                      <div
                        v-else-if="
                          bankForm.bankAccountImgPath &&
                          bankAccountData &&
                          bankAccountData.verify_status === 3
                        "
                        class="text-green-500 text-[12px] flex items-center justify-center"
                      >
                        <span class="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                        驗證成功
                      </div>
                    </div>

                    <input
                      type="file"
                      accept="image/*"
                      class="hidden"
                      id="bank-account"
                      @change="handleBankAccountUpload"
                      :disabled="uploading.bank || !isBankFormEditable"
                    />
                    <label
                      for="bank-account"
                      :class="{
                        'cursor-pointer': isBankFormEditable,
                        'cursor-not-allowed': !isBankFormEditable,
                      }"
                    >
                      <div
                        class="w-full h-32 border-2 border-dashed border-[rgba(255,255,255,0.3)] rounded-lg flex items-center justify-center hover:border-[#D3CDA8] transition-colors overflow-hidden"
                        :class="{ 'opacity-50': uploading.bank || !isBankFormEditable }"
                      >
                        <span v-if="uploading.bank" class="text-[#FFA200] text-[14px]"
                          >上傳中...</span
                        >
                        <div v-else-if="bankForm.bankAccountImgPath" class="relative w-full h-full">
                          <img
                            :src="bankForm.bankAccountImgPath"
                            alt="存摺封面"
                            class="w-full h-full object-cover rounded-lg"
                          />
                          <div
                            v-if="isBankFormEditable"
                            class="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                          >
                            <span class="text-white text-[12px]">點擊重新上傳</span>
                          </div>
                        </div>
                        <span v-else class="text-[#B0B0B0] text-[14px]">{{
                          isBankFormEditable ? '點擊上傳' : '無法編輯'
                        }}</span>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              <!-- 手機版存摺封面上傳 -->
              <div class="md:hidden space-y-6">
                <!-- 存摺封面 -->
                <div
                  class="bg-[rgba(38,48,66,0.4)] rounded-lg p-4 border border-dashed border-[#DBB275]"
                >
                  <div class="text-center">
                    <div class="w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                      <img
                        v-if="!bankForm.bankAccountImgPath"
                        src="@/assets/images/upload-icon.png"
                        alt="upload"
                        class="w-12 h-12 mb-2"
                      />
                      <span v-else class="text-green-500 text-[20px]">✓</span>
                    </div>
                    <h3 class="text-[#fff] text-[12px] mb-2">存摺封面</h3>
                    <p class="text-[#DBB275] text-[12px] mb-3">（點擊上傳圖檔）</p>

                    <!-- 狀態顯示 -->
                    <div class="mb-3">
                      <div
                        v-if="
                          bankForm.bankAccountImgPath &&
                          bankAccountData &&
                          bankAccountData.verify_status === 4
                        "
                        class="text-red-500 text-[10px] flex items-center justify-center"
                      >
                        <span class="w-1.5 h-1.5 bg-red-500 rounded-full mr-1"></span>
                        驗證失敗，請重新上傳
                      </div>
                      <div
                        v-else-if="
                          bankForm.bankAccountImgPath &&
                          bankAccountData &&
                          bankAccountData.verify_status === 2
                        "
                        class="text-yellow-500 text-[10px] flex items-center justify-center"
                      >
                        <span class="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-1"></span>
                        審核中
                      </div>
                      <div
                        v-else-if="
                          bankForm.bankAccountImgPath &&
                          bankAccountData &&
                          bankAccountData.verify_status === 3
                        "
                        class="text-green-500 text-[10px] flex items-center justify-center"
                      >
                        <span class="w-1.5 h-1.5 bg-green-500 rounded-full mr-1"></span>
                        驗證成功
                      </div>
                    </div>

                    <input
                      type="file"
                      accept="image/*"
                      class="hidden"
                      id="mobile-bank-account"
                      @change="handleBankAccountUpload"
                      :disabled="uploading.bank || !isBankFormEditable"
                    />
                    <label
                      for="mobile-bank-account"
                      :class="{
                        'cursor-pointer': isBankFormEditable,
                        'cursor-not-allowed': !isBankFormEditable,
                      }"
                    >
                      <div
                        class="w-full h-24 border-2 border-dashed border-[rgba(255,255,255,0.3)] rounded-lg flex items-center justify-center hover:border-[#D3CDA8] transition-colors overflow-hidden"
                        :class="{ 'opacity-50': uploading.bank || !isBankFormEditable }"
                      >
                        <span v-if="uploading.bank" class="text-[#FFA200] text-[12px]"
                          >上傳中...</span
                        >
                        <div v-else-if="bankForm.bankAccountImgPath" class="relative w-full h-full">
                          <img
                            :src="bankForm.bankAccountImgPath"
                            alt="存摺封面"
                            class="w-full h-full object-cover rounded-lg"
                          />
                          <div
                            v-if="isBankFormEditable"
                            class="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                          >
                            <span class="text-white text-[10px]">點擊重新上傳</span>
                          </div>
                        </div>
                        <span v-else class="text-[#B0B0B0] text-[12px]">{{
                          isBankFormEditable ? '點擊上傳' : '無法編輯'
                        }}</span>
                      </div>
                    </label>
                  </div>
                </div>

                <!-- 手機版銀行表單輸入 -->
                <div class="space-y-4">
                  <!-- 選擇銀行 -->
                  <div class="space-y-2">
                    <h3 class="text-[#fff] text-[14px]">選擇銀行</h3>
                    <div class="custom-select-wrapper">
                      <CustomSelect
                        v-model="bankForm.bankCode"
                        :options="bankOptions"
                        placeholder="請選擇銀行"
                        :disabled="!isBankFormEditable"
                        @change="handleBankChange"
                      />
                    </div>
                  </div>

                  <!-- 選擇分行 -->
                  <div class="space-y-2">
                    <h3 class="text-[#fff] text-[14px]">選擇分行</h3>
                    <div class="custom-select-wrapper">
                      <CustomSelect
                        v-model="bankForm.branchCode"
                        :options="branchOptions"
                        :placeholder="
                          Object.keys(branchList).length === 0 ? '請先選擇銀行' : '請選擇分行'
                        "
                        :disabled="!isBankFormEditable || Object.keys(branchList).length === 0"
                        @change="handleBranchChange"
                      />
                    </div>
                  </div>

                  <!-- 銀行帳號 -->
                  <div class="space-y-2">
                    <h3 class="text-[#fff] text-[14px]">銀行帳號</h3>
                    <input
                      v-model="bankForm.accountNumber"
                      type="text"
                      placeholder="請輸入帳號"
                      required
                      :disabled="!isBankFormEditable"
                      class="w-full px-4 py-3 bg-[#263042] border border-dashed border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:border-[#D3CDA8] focus:outline-none transition-colors"
                      :class="{ 'opacity-50 cursor-not-allowed': !isBankFormEditable }"
                    />
                  </div>

                  <!-- 戶名 -->
                  <div class="space-y-2">
                    <h3 class="text-[#fff] text-[14px]">戶名</h3>
                    <input
                      v-model="bankForm.accountName"
                      type="text"
                      placeholder="請輸入戶名"
                      required
                      :disabled="!isBankFormEditable"
                      class="w-full px-4 py-3 bg-[#263042] border border-dashed border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:border-[#D3CDA8] focus:outline-none transition-colors"
                      :class="{ 'opacity-50 cursor-not-allowed': !isBankFormEditable }"
                    />
                  </div>
                </div>

                <!-- 手機版提交按鈕 -->
                <div class="flex justify-center mt-6" v-if="bankAccountData?.verify_status !== 3">
                  <button
                    type="button"
                    @click="handleBankSubmit"
                    :disabled="isSubmitting || bankAccountData?.verify_status === 2"
                    class="w-full px-6 py-3 bg-[#D3CDA8] text-black rounded-lg hover:bg-[#FFA200] transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {{ getBankSubmitButtonText }}
                  </button>
                </div>
              </div>

              <!-- 桌面版銀行帳號相關輸入框 -->
              <div class="hidden md:flex p-0 justify-start items-start mt-8 space-x-8">
                <div class="">
                  <h3 class="text-[#fff] text-[14px] mb-2">選擇銀行</h3>
                  <div class="custom-select-wrapper mb-4">
                    <CustomSelect
                      v-model="bankForm.bankCode"
                      :options="bankOptions"
                      placeholder="請選擇銀行"
                      :disabled="!isBankFormEditable"
                      @change="handleBankChange"
                    />
                  </div>
                </div>

                <div class="">
                  <h3 class="text-[#fff] text-[14px] mb-2">選擇分行</h3>
                  <div class="custom-select-wrapper">
                    <CustomSelect
                      v-model="bankForm.branchCode"
                      :options="branchOptions"
                      :placeholder="
                        Object.keys(branchList).length === 0 ? '請先選擇銀行' : '請選擇分行'
                      "
                      :disabled="!isBankFormEditable || Object.keys(branchList).length === 0"
                      @change="handleBranchChange"
                    />
                  </div>
                </div>
              </div>
              <div class="hidden md:flex p-0 justify-start items-start mt-8 space-x-8">
                <div class="">
                  <h3 class="text-[#fff] text-[14px] mb-2">銀行帳號</h3>
                  <input
                    v-model="bankForm.accountNumber"
                    type="text"
                    placeholder="請輸入帳號"
                    required
                    :disabled="!isBankFormEditable"
                    class="w-full px-4 py-3 bg-[#263042] border border-dashed border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:border-[#D3CDA8] focus:outline-none transition-colors"
                    :class="{ 'opacity-50 cursor-not-allowed': !isBankFormEditable }"
                  />
                </div>
                <div class="">
                  <h3 class="text-[#fff] text-[14px] mb-2">戶名</h3>
                  <input
                    v-model="bankForm.accountName"
                    type="text"
                    placeholder="請輸入戶名"
                    required
                    :disabled="!isBankFormEditable"
                    class="w-full px-4 py-3 bg-[#263042] border border-dashed border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:border-[#D3CDA8] focus:outline-none transition-colors"
                    :class="{ 'opacity-50 cursor-not-allowed': !isBankFormEditable }"
                  />
                </div>
              </div>

              <!-- 桌面版提交按鈕 -->
              <div
                class="hidden md:flex justify-center mt-8"
                v-if="bankAccountData?.verify_status !== 3"
              >
                <button
                  type="button"
                  @click="handleBankSubmit"
                  :disabled="isSubmitting || bankAccountData?.verify_status === 2"
                  class="px-12 py-3 rounded-lg font-semibold transition-colors submit-btn disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {{ getBankSubmitButtonText }}
                </button>
              </div>
            </template>

            <!-- 虛擬貨幣驗證 Tab -->
            <template v-if="currentVerificationTab === 'virtual'">
              <div class="text-center py-12">
                <div class="text-[#A8A8A8] text-[16px]">虛擬貨幣驗證功能開發中...</div>
              </div>
            </template>

            <!-- 超商店號綁定 Tab -->
            <template v-if="currentVerificationTab === 'store'">
              <div class="text-center py-12">
                <div class="text-[#A8A8A8] text-[16px]">超商店號綁定功能開發中...</div>
              </div>
            </template>

            <!-- 電子錢包驗證 Tab -->
            <template v-if="currentVerificationTab === 'ewallet'">
              <div class="text-center py-12">
                <div class="text-[#A8A8A8] text-[16px]">電子錢包驗證功能開發中...</div>
              </div>
            </template>

            <!-- USDT驗證 Tab -->
            <template v-if="currentVerificationTab === 'usdt'">
              <div class="space-y-6">
                <!-- 新增USDT按鈕 -->
                <div class="flex justify-center">
                  <button
                    @click="openUsdtModal"
                    class="flex items-center justify-center h-24 bg-[#394665] md:bg-[#263042] border-2 border-dashed border-[#DBB275] rounded-lg hover:border-[#D3CDA8] transition-colors w-full md:w-24"
                  >
                    <div class="text-center flex md:block items-center justify-center">
                      <div class="text-[#DBB275] text-[32px] mb-1 mr-2 md:mr-0">+</div>
                      <div class="text-[#DBB275] text-[16px] md:text-[12px]">新增USDT</div>
                    </div>
                  </button>
                </div>

                <!-- USDT錢包列表 (如果有的話) -->
                <div
                  v-if="usdtWalletData"
                  class="bg-[rgba(38,48,66,0.4)] rounded-lg p-6 border border-[#DBB275]"
                >
                  <div class="flex items-center justify-between">
                    <div>
                      <div class="text-[#fff] text-[16px] font-medium">
                        {{ usdtWalletData.wallet_name }}
                      </div>
                      <div class="text-[#A8A8A8] text-[14px]">
                        {{ usdtWalletData.usdt_address }}
                      </div>
                      <div class="text-[#A8A8A8] text-[12px]">{{ usdtWalletData.protocol }}</div>
                    </div>
                    <div>
                      <span
                        :class="[
                          'px-3 py-1 rounded-full text-[12px] font-medium',
                          getVerifyStatusStyle(usdtWalletData.verify_status),
                        ]"
                      >
                        {{ getVerifyStatusText(usdtWalletData.verify_status) }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </template>
          </div>

          <div class="px-4 md:px-0">
            <div
              class="text-[#fff] md:text-[14px] text-[12px] mt-4 px-4 py-6 border-1 border-dashed border-[#DBB275] rounded-lg leading-6"
            >
              ※《身分證件》及《銀行帳戶》驗證資料,上傳前請先查看範例進行資料驗證拍攝與準備,未提供完整將退件處理。
              <br />
              ※《身分證件》驗證資料上傳成功後，請聯絡《客服中心》聯繫，進行二階段供應影像證實查證。
              <br />
              ※《銀行帳戶》驗證完成後，VIP1、VIP2會員將無法按授及其他幣戶戶行額優惠及託會，開始VIP3《含》以上會員可新增最多5本帳戶功能儲值兑換。
              <br />
              ※《超商儲值》需請先定個超商功能成於後，VIP2即可聯繫客服中心手動開超商儲值
            </div>
          </div>

          <!-- 提交按鈕 -->
          <div class="px-4 md:px-0">
            <div class="flex justify-center mt-8" v-if="currentVerificationTab === 'usdt'">
              <button
                type="button"
                @click="submitUsdtVerification"
                :disabled="isButtonDisabled"
                class="md:px-8 px-6 py-3 bg-[#D3CDA8] text-black rounded-lg hover:bg-[#FFA200] transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed md:w-auto w-full"
              >
                {{ getButtonText }}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>

    <!-- 頁面標題和認證狀態 -->

    <!-- 編輯密碼彈窗 -->
    <div
      v-if="showPasswordModal"
      class="fixed inset-0 bg-[rgba(0,0,0,.5)] flex items-center justify-center z-50"
      @click.self="closePasswordModal"
    >
      <div
        class="bg-[rgba(38,48,66,1)] rounded-lg p-6 w-full max-w-md mx-4 border border-[#DBB275]"
      >
        <h3 class="text-[#DBB275] text-[18px] font-semibold mb-6 text-center">編輯密碼</h3>

        <form @submit.prevent="handlePasswordSubmit" class="space-y-4">
          <!-- 選擇密碼類型 -->
          <div>
            <label class="block text-[#FFD084] text-[14px] mb-2">選擇欲修改密碼類型</label>
            <select
              v-model="passwordForm.password_type"
              required
              class="w-full px-4 py-3 bg-[#263042] border border-[#DBB275] rounded-lg text-[#DBB275] focus:border-[#D3CDA8] focus:outline-none"
            >
              <option value="password">登錄密碼</option>
              <option value="withdraw_password">提領密碼</option>
            </select>
          </div>

          <!-- 舊密碼 -->
          <div>
            <label class="block text-[#FFD084] text-[14px] mb-2">舊密碼</label>
            <input
              v-model="passwordForm.old_password"
              type="password"
              placeholder="請輸入舊密碼"
              required
              class="w-full px-4 py-3 bg-[#263042] border border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:border-[#D3CDA8] focus:outline-none"
            />
          </div>

          <!-- 新密碼 -->
          <div>
            <label class="block text-[#FFD084] text-[14px] mb-2">新密碼</label>
            <input
              v-model="passwordForm.new_password"
              type="password"
              placeholder="請輸入新密碼"
              required
              class="w-full px-4 py-3 bg-[#263042] border border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:border-[#D3CDA8] focus:outline-none"
            />
          </div>

          <!-- 確認新密碼 -->
          <div>
            <label class="block text-[#FFD084] text-[14px] mb-2">確認新密碼</label>
            <input
              v-model="passwordForm.confirm_password"
              type="password"
              placeholder="請再次輸入新密碼"
              required
              class="w-full px-4 py-3 bg-[#263042] border border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:border-[#D3CDA8] focus:outline-none"
            />
          </div>

          <!-- 按鈕組 -->
          <div class="flex space-x-4 pt-4">
            <button
              type="button"
              @click="closePasswordModal"
              class="flex-1 px-4 py-3 border border-[#DBB275] text-[#DBB275] rounded-lg hover:bg-[#DBB275] hover:text-black transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              :disabled="isPasswordSubmitting"
              class="flex-1 px-4 py-3 bg-[#D3CDA8] text-black rounded-lg hover:bg-[#FFA200] transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ isPasswordSubmitting ? '修改中...' : '確認' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- USDT 彈窗 -->
    <div
      v-if="showUsdtModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click.self="closeUsdtModal"
    >
      <div
        class="bg-[rgba(38,48,66,0.4)] rounded-lg p-6 w-full max-w-md mx-4 border border-[#DBB275]"
      >
        <h3 class="text-[#DBB275] text-[18px] font-semibold mb-6 text-center">新增USDT錢包</h3>

        <form @submit.prevent="handleUsdtSubmit" class="space-y-4">
          <!-- USDT地址 -->
          <div>
            <label class="block text-[#FFD084] text-[14px] mb-2">USDT地址</label>
            <input
              v-model="usdtForm.usdtAddress"
              type="text"
              placeholder="請輸入USDT地址"
              required
              class="w-full px-4 py-3 bg-[#263042] border border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:border-[#D3CDA8] focus:outline-none"
            />
          </div>

          <!-- 協議 -->
          <div>
            <label class="block text-[#FFD084] text-[14px] mb-2">協議</label>
            <select
              v-model="usdtForm.protocol"
              required
              class="w-full px-4 py-3 bg-[#263042] border border-[#DBB275] rounded-lg text-[#DBB275] focus:border-[#D3CDA8] focus:outline-none"
            >
              <option value="ERC20">ERC20</option>
              <option value="TRC20">TRC20</option>
            </select>
          </div>

          <!-- 錢包名稱 -->
          <div>
            <label class="block text-[#FFD084] text-[14px] mb-2">錢包名稱</label>
            <input
              v-model="usdtForm.walletName"
              type="text"
              placeholder="請輸入錢包名稱"
              required
              class="w-full px-4 py-3 bg-[#263042] border border-[#DBB275] rounded-lg text-[#DBB275] placeholder-[#999] focus:border-[#D3CDA8] focus:outline-none"
            />
          </div>

          <!-- 按鈕組 -->
          <div class="flex space-x-4 pt-4">
            <button
              type="button"
              @click="closeUsdtModal"
              class="flex-1 px-4 py-3 border border-[#DBB275] text-[#DBB275] rounded-lg hover:bg-[#DBB275] hover:text-black transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              :disabled="isUsdtSubmitting"
              class="flex-1 px-4 py-3 bg-[#D3CDA8] text-black rounded-lg hover:bg-[#FFA200] transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ isUsdtSubmitting ? '新增中...' : '確認' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- 範例彈窗 -->
    <div
      v-if="showExampleModal"
      class="fixed inset-0 flex items-center justify-center z-50 modal-overlay"
      @click.self="closeExampleModal"
    >
      <div
        class="bg-[#12436C] rounded-2xl md:p-8 p-4 w-full md:max-w-2xl max-w-[95%] mx-4 relative md:h-[80%] h-[90%] overflow-y-auto"
      >
        <!-- 關閉按鈕 -->
        <button
          @click="closeExampleModal"
          class="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full transition-colors"
        >
          <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            ></path>
          </svg>
        </button>

        <!-- 彈窗標題 -->
        <h3 class="text-white md:text-[24px] text-[20px] font-bold md:mb-8 mb-6 text-left">
          上傳範例
        </h3>

        <!-- 桌面版範例圖片容器 -->
        <div class="hidden md:block space-y-8">
          <!-- 身分證 (正面) -->
          <div class="flex items-center justify-between">
            <!-- 左側標題 -->
            <h4 class="text-white text-[16px] font-medium w-32">身分證（正面）</h4>

            <!-- 中間圖片 -->
            <div class="flex-1 flex justify-center">
              <img
                src="@/assets/images/idcard_front_example.png"
                alt="身分證正面範例"
                class="w-60 h-auto rounded-lg shadow-lg border-2 border-white border-opacity-20"
              />
            </div>

            <!-- 右側正確標示 -->
            <div class="flex items-center text-green-400 w-32 justify-end">
              <img src="@/assets/images/example_check.png" alt="正確" class="w-6 h-6 mr-2" />
              <span class="text-[16px] font-medium">正確範例</span>
            </div>
          </div>

          <!-- 身分證 (反面) -->
          <div class="flex items-center justify-between">
            <!-- 左側標題 -->
            <h4 class="text-white text-[16px] font-medium w-32">身分證（反面）</h4>

            <!-- 中間圖片 -->
            <div class="flex-1 flex justify-center">
              <img
                src="@/assets/images/idcard_back_example.png"
                alt="身分證反面範例"
                class="w-60 h-auto rounded-lg shadow-lg border-2 border-white border-opacity-20"
              />
            </div>

            <!-- 右側正確標示 -->
            <div class="flex items-center text-green-400 w-32 justify-end">
              <img src="@/assets/images/example_check.png" alt="正確" class="w-6 h-6 mr-2" />
              <span class="text-[16px] font-medium">正確範例</span>
            </div>
          </div>

          <!-- 數位存摺 -->
          <div class="flex items-center justify-between">
            <!-- 左側標題 -->
            <h4 class="text-white text-[16px] font-medium w-32">數位存摺</h4>

            <!-- 中間圖片 -->
            <div class="flex-1 flex justify-center">
              <img
                src="@/assets/images/bank_example.png"
                alt="數位存摺範例"
                class="w-60 h-auto rounded-lg shadow-lg border-2 border-white border-opacity-20"
              />
            </div>

            <!-- 右側正確標示 -->
            <div class="flex items-center text-green-400 w-32 justify-end">
              <img src="@/assets/images/example_check.png" alt="正確" class="w-6 h-6 mr-2" />
              <span class="text-[16px] font-medium">正確範例</span>
            </div>
          </div>
        </div>

        <!-- 手機版範例圖片容器 -->
        <div class="md:hidden space-y-6">
          <!-- 身分證 (正面) -->
          <div class="text-center">
            <div class="flex items-center justify-between mb-4">
              <h4 class="text-white text-[16px] font-medium">身分證（正面）</h4>
              <div class="flex items-center text-green-400">
                <img src="@/assets/images/example_check.png" alt="正確" class="w-5 h-5 mr-1" />
                <span class="text-[14px] font-medium">正確範例</span>
              </div>
            </div>
            <div class="flex justify-center">
              <img
                src="@/assets/images/idcard_front_example.png"
                alt="身分證正面範例"
                class="w-full max-w-[280px] h-auto rounded-lg shadow-lg border-2 border-white border-opacity-20"
              />
            </div>
          </div>

          <!-- 身分證 (反面) -->
          <div class="text-center">
            <div class="flex items-center justify-between mb-4">
              <h4 class="text-white text-[16px] font-medium">身分證（反面）</h4>
              <div class="flex items-center text-green-400">
                <img src="@/assets/images/example_check.png" alt="正確" class="w-5 h-5 mr-1" />
                <span class="text-[14px] font-medium">正確範例</span>
              </div>
            </div>
            <div class="flex justify-center">
              <img
                src="@/assets/images/idcard_back_example.png"
                alt="身分證反面範例"
                class="w-full max-w-[280px] h-auto rounded-lg shadow-lg border-2 border-white border-opacity-20"
              />
            </div>
          </div>

          <!-- 數位存摺 -->
          <div class="text-center">
            <div class="flex items-center justify-between mb-4">
              <h4 class="text-white text-[16px] font-medium">數位存摺</h4>
              <div class="flex items-center text-green-400">
                <img src="@/assets/images/example_check.png" alt="正確" class="w-5 h-5 mr-1" />
                <span class="text-[14px] font-medium">正確範例</span>
              </div>
            </div>
            <div class="flex justify-center">
              <img
                src="@/assets/images/bank_example.png"
                alt="數位存摺範例"
                class="w-full max-w-[280px] h-auto rounded-lg shadow-lg border-2 border-white border-opacity-20"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import {
  uploadImage,
  userVerification,
  createBankAccount,
  getBankAccountList,
  getBankCodeList,
  createUsdtWallet,
  getUsdtWalletList,
  getUserFind,
  searchIbonStore,
  updatePassword,
  type UserVerificationRequest,
  type BankAccountCreateRequest,
  type BankAccountData,
  type UsdtWalletCreateRequest,
  type UsdtWalletData,
  type UpdatePasswordRequest,
  type BankCode,
  type BankBranch,
  type IbonStoreItem,
} from '@/lib/frontend_api'
import { useUserStore } from '@/stores/user'
import { push } from 'notivue'
import MobilePageHeader from '@/components/MobilePageHeader.vue'
import CustomSelect from '@/components/CustomSelect.vue'

const userStore = useUserStore()

// 當前驗證步驟 ('identity' | 'bank' | 'usdt')
const currentVerificationStep = ref<'identity' | 'bank' | 'usdt'>('identity')

// 當前驗證 Tab ('identity' | 'bank' | 'virtual' | 'store' | 'ewallet' | 'usdt')
const currentVerificationTab = ref<'identity' | 'bank' | 'virtual' | 'store' | 'ewallet' | 'usdt'>(
  'identity',
)

// 個人資料表單數據
const profileForm = ref({
  realName: '',
  line: '',
  phone: '',
  birthday: '',
  nickname: '',
  password: '',
  withdrawPassword: '',
  identityNumber: '',
  idCardFrontUrl: '',
  idCardBackUrl: '',
  issueSiteId: '',
  applyCode: '',
  applyDate: '',
  ibonStoreId: '',
  ibonStoreName: '',
  ibonStoreAddress: '',
})

const boundIbonStore = ref<IbonStoreItem | null>(null)

const issueSiteOptions = [
  { value: '10001', label: '北縣' },
  { value: '10002', label: '宜縣' },
  { value: '10003', label: '桃縣' },
  { value: '10004', label: '竹縣' },
  { value: '10005', label: '苗縣' },
  { value: '10006', label: '中縣' },
  { value: '10007', label: '彰縣' },
  { value: '10008', label: '投縣' },
  { value: '10009', label: '雲縣' },
  { value: '10010', label: '嘉縣' },
  { value: '10011', label: '南縣' },
  { value: '10012', label: '高縣' },
  { value: '10013', label: '屏縣' },
  { value: '10014', label: '東縣' },
  { value: '10015', label: '花縣' },
  { value: '10016', label: '澎縣' },
  { value: '10017', label: '基市' },
  { value: '10018', label: '竹市' },
  { value: '10020', label: '嘉市' },
  { value: '09007', label: '連江' },
  { value: '09020', label: '金門' },
  { value: '63000', label: '北市' },
  { value: '64000', label: '高市' },
  { value: '65000', label: '新北市' },
  { value: '66000', label: '中市' },
  { value: '67000', label: '南市' },
  { value: '68000', label: '桃市' },
]

const applyCodeOptions = [
  { value: '1', label: '初發' },
  { value: '2', label: '補發' },
  { value: '3', label: '換發' },
]

// ibon_store 搜尋狀態
const ibonStoreKeyword = ref('')
const ibonStoreResults = ref<IbonStoreItem[]>([])
const isSearchingIbonStore = ref(false)
const ibonStoreSearchMessage = ref('')
const lastSearchTime = ref(0)
const MIN_SEARCH_INTERVAL_MS = 900
const isIbonStoreBound = computed(() => !!profileForm.value.ibonStoreId)

const selectedIbonStoreLabel = computed(() => {
  if (profileForm.value.ibonStoreName && profileForm.value.ibonStoreId) {
    return `${profileForm.value.ibonStoreName}（${profileForm.value.ibonStoreId}）`
  }
  if (profileForm.value.ibonStoreId) {
    return `店號：${profileForm.value.ibonStoreId}`
  }
  return '尚未選擇超商'
})

const boundStoreDisplay = computed(() => {
  if (!boundIbonStore.value) return ''
  return `${boundIbonStore.value.city}${boundIbonStore.value.store}`
})

const applyIbonStoreToForm = (store: IbonStoreItem | null) => {
  if (store) {
    profileForm.value.ibonStoreId = store.id
    profileForm.value.ibonStoreName = store.store
    profileForm.value.ibonStoreAddress = `${store.city} ${store.address}`
    ibonStoreKeyword.value = store.store
    boundIbonStore.value = store
  } else {
    profileForm.value.ibonStoreId = ''
    profileForm.value.ibonStoreName = ''
    profileForm.value.ibonStoreAddress = ''
    ibonStoreKeyword.value = ''
    boundIbonStore.value = null
  }
}

let ibonStoreSearchDebounce: ReturnType<typeof setTimeout> | null = null

const handleIbonKeywordInput = (event: Event) => {
  if (isIbonStoreBound.value) return
  const target = event.target as HTMLInputElement
  ibonStoreKeyword.value = target.value
}

const handleSearchIbonStore = async (keywordOverride?: string) => {
  if (boundIbonStore.value) {
    return
  }

  const keyword = (keywordOverride ?? ibonStoreKeyword.value).trim()
  if (!keyword) {
    ibonStoreResults.value = []
    ibonStoreSearchMessage.value = ''
    return
  }

  const now = Date.now()
  if (now - lastSearchTime.value < MIN_SEARCH_INTERVAL_MS) {
    ibonStoreSearchMessage.value = '操作過於頻繁，請稍後再試'
    return
  }

  lastSearchTime.value = now
  isSearchingIbonStore.value = true
  ibonStoreResults.value = []
  ibonStoreSearchMessage.value = ''

    try {
      const response = await searchIbonStore({ keyword })
      if (response.status === 0 && response.data && response.data.length > 0) {
        ibonStoreResults.value = response.data
      } else {
        if (response.status === 0 && response.data && response.data.length === 0) {
          ibonStoreSearchMessage.value = '未找到店家'
        } else {
          ibonStoreSearchMessage.value = response.desc || '查無符合的超商'
        }
      }
    } catch (error) {
    console.error('ibon store search error:', error)
    showMessage('搜尋超商失敗，請稍後再試', false)
  } finally {
    isSearchingIbonStore.value = false
  }
}

const handleSelectIbonStore = (store: IbonStoreItem) => {
  applyIbonStoreToForm(store)
  ibonStoreResults.value = []
  ibonStoreSearchMessage.value = ''
}

const loadBoundIbonStore = async (storeId?: string) => {
  if (!storeId) {
    applyIbonStoreToForm(null)
    return
  }

  try {
    const response = await searchIbonStore({ id: storeId })
    if (response.status === 0 && response.data && response.data.length > 0) {
      applyIbonStoreToForm(response.data[0])
    } else {
      applyIbonStoreToForm(null)
    }
  } catch (error) {
    console.error('ibon store lookup error:', error)
    applyIbonStoreToForm(null)
  }
}

watch(
  () => ibonStoreKeyword.value,
  (keyword) => {
    if (isIbonStoreBound.value) return
    if (ibonStoreSearchDebounce) clearTimeout(ibonStoreSearchDebounce)

    if (!keyword.trim()) {
      ibonStoreResults.value = []
      ibonStoreSearchMessage.value = ''
      return
    }

    ibonStoreSearchDebounce = setTimeout(() => {
      handleSearchIbonStore(keyword)
    }, 400)
  },
)

// 銀行代碼列表
const bankCodeList = ref<Record<string, BankCode>>({})

// 分行列表（根據選擇的銀行動態更新）
const branchList = ref<Record<string, BankBranch>>({})

// 銀行戶頭表單數據
const bankForm = ref({
  bankName: '',
  bankCode: '',
  branchName: '',
  branchCode: '',
  accountNumber: '',
  accountName: '',
  bankAccountImgPath: '',
})

// 銀行帳戶資料
const bankAccountData = ref<BankAccountData | null>(null)

// USDT 錢包表單數據
const usdtForm = ref({
  usdtAddress: '',
  protocol: 'ERC20' as 'ERC20' | 'TRC20',
  walletName: '',
})

// USDT 錢包資料
const usdtWalletData = ref<UsdtWalletData | null>(null)

// USDT 彈窗相關狀態
const showUsdtModal = ref(false)
const isUsdtSubmitting = ref(false)

// 編輯密碼相關狀態
const showPasswordModal = ref(false)
const isPasswordSubmitting = ref(false)

// 範例彈窗相關狀態
const showExampleModal = ref(false)
const passwordForm = ref<UpdatePasswordRequest>({
  password_type: 'password',
  old_password: '',
  new_password: '',
  confirm_password: '',
})

// 上傳狀態
const uploading = ref({
  front: false,
  back: false,
  bank: false,
})

// 提交狀態
const isSubmitting = ref(false)

// 認證狀態
const verifyStatus = computed(() => {
  if (!userStore.userData) return 1 // 默認未認證
  return userStore.userData.account_verify_status || 1
})

// 表單是否可編輯 (狀態為 1 未認證或 4 認證拒絕時可編輯)
const isFormEditable = computed(() => {
  return verifyStatus.value === 1 || verifyStatus.value === 4
})

// 銀行表單是否可編輯 (沒有資料、未認證、認證拒絕時可編輯，審核中不可編輯)
const isBankFormEditable = computed(() => {
  if (!bankAccountData.value) return true // 沒有銀行資料時可編輯
  const status = bankAccountData.value.verify_status
  return status === 1 || status === 4 // 未認證或認證拒絕時可編輯
})

// 計算身份證資料是否可以提交
const canSubmitIdentity = computed(() => {
  return (
    profileForm.value.realName &&
    profileForm.value.nickname &&
    profileForm.value.phone &&
    profileForm.value.birthday &&
    profileForm.value.password &&
    profileForm.value.withdrawPassword &&
    profileForm.value.identityNumber &&
    profileForm.value.issueSiteId &&
    profileForm.value.applyCode &&
    profileForm.value.applyDate &&
    profileForm.value.idCardFrontUrl &&
    profileForm.value.idCardBackUrl
  )
})

// 計算銀行戶頭資料是否可以提交
const canSubmitBank = computed(() => {
  return (
    bankForm.value.bankName &&
    bankForm.value.bankCode &&
    bankForm.value.branchName &&
    bankForm.value.branchCode &&
    bankForm.value.accountNumber &&
    bankForm.value.accountName &&
    bankForm.value.bankAccountImgPath
  )
})

// 計算 USDT 錢包驗證是否可以提交
const canSubmitUsdt = computed(() => {
  return usdtForm.value.usdtAddress && usdtForm.value.protocol && usdtForm.value.walletName
})

// 獲取身份證提交按鈕文字
const getIdentitySubmitButtonText = computed(() => {
  if (isSubmitting.value) return '送出中...'

  // 檢查身份認證狀態
  if (verifyStatus.value === 2) return '身份認證審核中'
  if (verifyStatus.value === 3) return '驗證完成'

  return '送出'
})

// 獲取銀行戶頭提交按鈕文字
const getBankSubmitButtonText = computed(() => {
  if (isSubmitting.value) return '送出中...'

  // 檢查銀行戶頭認證狀態
  if (bankAccountData.value && bankAccountData.value.verify_status === 2) {
    return '銀行戶頭審核中'
  }
  if (bankAccountData.value && bankAccountData.value.verify_status === 3) {
    return '驗證完成'
  }

  return '送出'
})

// 獲取按鈕文字
const getButtonText = computed(() => {
  if (currentVerificationTab.value === 'usdt') {
    if (usdtWalletData.value) {
      switch (usdtWalletData.value.verify_status) {
        case 2:
          return 'USDT錢包驗證申請中'
        case 3:
          return '驗證完成'
        default:
          return isSubmitting.value ? '提交中...' : '提交虛擬貨幣申請'
      }
    }
    return isSubmitting.value ? '提交中...' : '提交虛擬貨幣申請'
  }
  return '提交申請'
})

// 判斷按鈕是否可點擊
const isButtonDisabled = computed(() => {
  if (currentVerificationTab.value === 'usdt') {
    if (usdtWalletData.value && usdtWalletData.value.verify_status === 2) {
      return true // USDT錢包驗證申請中不可點擊
    }
    if (usdtWalletData.value && usdtWalletData.value.verify_status === 3) {
      return true // 驗證完成按鈕不可點擊
    }
    return isSubmitting.value || !canSubmitUsdt.value
  }
  return false
})

// 準備銀行選項數據
const bankOptions = computed(() => {
  return Object.entries(bankCodeList.value).map(([, bank]) => ({
    value: bank.bank_code,
    label: `${bank.name} (${bank.bank_code})`,
  }))
})

// 準備分行選項數據
const branchOptions = computed(() => {
  return Object.entries(branchList.value).map(([, branch]) => ({
    value: branch.branch_code,
    label: `${branch.branch_name} (${branch.branch_code})`,
  }))
})

// 從 userStore 預填表單資料
const prefillFormData = () => {
  if (userStore.userData) {
    console.log(userStore.userData, 'userStore.userData')
    profileForm.value.realName = userStore.userData.real_name || ''
    profileForm.value.line = userStore.userData.line || ''
    profileForm.value.phone = userStore.userData.phone_num || ''
    profileForm.value.birthday = userStore.userData.birthday || ''
    profileForm.value.nickname = userStore.userData.nick_name || ''
    profileForm.value.identityNumber = userStore.userData.id_card_number || ''
    profileForm.value.idCardFrontUrl = userStore.userData.id_card_front_img_path || ''
    profileForm.value.idCardBackUrl = userStore.userData.id_card_back_img || ''
    profileForm.value.issueSiteId = userStore.userData.issue_site_id || ''
    profileForm.value.applyCode = userStore.userData.apply_code ? String(userStore.userData.apply_code) : ''
    profileForm.value.applyDate = userStore.userData.apply_yymmdd || ''
    const boundId = userStore.userData.ibon_store_id || ''
    if (boundId) {
      loadBoundIbonStore(boundId)
    } else {
      applyIbonStoreToForm(null)
    }
  }
}


// 獲取 USDT 錢包資料並預填表單
const fetchAndPrefillUsdtData = async () => {
  try {
    const response = await getUsdtWalletList()

    if (response.status === 0 && response.data && response.data.length > 0) {
      // 取第一筆 USDT 錢包資料
      const usdtData = response.data[0]
      usdtWalletData.value = usdtData
      usdtWalletData.value.verify_status = parseInt(String(usdtWalletData.value.verify_status))

      // 預填表單
      usdtForm.value.usdtAddress = usdtData.usdt_address
      usdtForm.value.protocol = usdtData.protocol as 'ERC20' | 'TRC20'
      usdtForm.value.walletName = usdtData.wallet_name
    } else {
      // 如果沒有 USDT 錢包資料，清空表單
      usdtForm.value.usdtAddress = ''
      usdtForm.value.protocol = 'ERC20'
      usdtForm.value.walletName = ''
    }
  } catch (error) {
    console.error('獲取 USDT 錢包資料失敗:', error)
    showMessage('獲取 USDT 錢包資料失敗', false)
  }
}

// 獲取認證狀態文字
const getVerifyStatusText = (status: number | string) => {
  switch (status) {
    case 1:
      return '未認證'
    case 2:
      return '認證申請中'
    case 3:
      return '已認證'
    case 4:
      return '認證拒絕'
    default:
      return '未知狀態'
  }
}

// 獲取認證狀態樣式
const getVerifyStatusStyle = (status: number | string) => {
  switch (status) {
    case 1:
      return 'bg-gray-500 text-white'
    case 2:
      return 'bg-blue-500 text-white'
    case 3:
      return 'bg-green-500 text-white'
    case 4:
      return 'bg-red-500 text-white'
    default:
      return 'bg-gray-500 text-white'
  }
}

// 獲取銀行戶頭驗證狀態文字
const getBankVerifyStatusText = () => {
  if (!bankAccountData.value) return '未驗證'
  return getVerifyStatusText(bankAccountData.value.verify_status)
}

// 獲取銀行戶頭驗證狀態樣式
const getBankVerifyStatusStyle = () => {
  if (!bankAccountData.value) return 'bg-gray-500 text-white'
  return getVerifyStatusStyle(bankAccountData.value.verify_status)
}

// 獲取 USDT 錢包驗證狀態文字
const getUsdtVerifyStatusText = () => {
  if (!usdtWalletData.value) return '未驗證'
  return getVerifyStatusText(usdtWalletData.value.verify_status)
}

// 獲取 USDT 錢包驗證狀態樣式
const getUsdtVerifyStatusStyle = () => {
  if (!usdtWalletData.value) return 'bg-gray-500 text-white'
  return getVerifyStatusStyle(usdtWalletData.value.verify_status)
}

// CustomSelect 銀行選擇事件處理
const handleBankChange = (option: { value: string | number; label: string }) => {
  console.log('handleBankChange called with:', option)
  const selectedBankCode = String(option.value)
  // 找到對應的銀行
  const selectedBank = Object.values(bankCodeList.value).find(
    (bank) => bank.bank_code === selectedBankCode,
  )

  console.log('selectedBank:', selectedBank)

  if (selectedBank) {
    bankForm.value.bankCode = selectedBank.bank_code
    bankForm.value.bankName = selectedBank.name

    // 更新分行列表
    branchList.value = selectedBank.branches || {}

    // 清空分行選擇
    bankForm.value.branchCode = ''
    bankForm.value.branchName = ''
  }
}

// CustomSelect 分行選擇事件處理
const handleBranchChange = (option: { value: string | number; label: string }) => {
  console.log('handleBranchChange called with:', option)
  const selectedBranchCode = String(option.value)
  const selectedBranch = Object.values(branchList.value).find(
    (branch) => branch.branch_code === selectedBranchCode,
  )

  console.log('selectedBranch:', selectedBranch)

  if (selectedBranch) {
    bankForm.value.branchCode = selectedBranch.branch_code
    bankForm.value.branchName = selectedBranch.branch_name
    console.log('Branch updated:', bankForm.value.branchCode, bankForm.value.branchName)
  }
}

// 根據銀行名稱查找銀行代碼
const findBankCodeByName = (bankName: string): string | null => {
  for (const [code, bank] of Object.entries(bankCodeList.value)) {
    if (bank.name === bankName) {
      return code
    }
  }
  return null
}

// 處理身分證正面上傳
const handleIdFrontUpload = async (event: Event) => {
  if (!isFormEditable.value) return // 不可編輯時直接返回

  const target = event.target as HTMLInputElement
  const file = target.files?.[0]

  if (!file) return

  try {
    uploading.value.front = true
    const res = await uploadImage(file)
    const response = res.data

    if (response.status === 0 && response.url) {
      profileForm.value.idCardFrontUrl = response.url
      showMessage('身分證正面上傳成功', true)
    } else {
      showMessage(response.desc || '上傳失敗', false)
    }
  } catch (error) {
    console.error('上傳錯誤:', error)
    showMessage('上傳失敗，請稍後再試', false)
  } finally {
    uploading.value.front = false
    // 清空 input 值，允許重新選擇同一個文件
    target.value = ''
  }
}

// 處理身分證反面上傳
const handleIdBackUpload = async (event: Event) => {
  if (!isFormEditable.value) return // 不可編輯時直接返回

  const target = event.target as HTMLInputElement
  const file = target.files?.[0]

  if (!file) return

  try {
    uploading.value.back = true
    const res = await uploadImage(file)
    const response = res.data

    if (response.status === 0 && response.url) {
      profileForm.value.idCardBackUrl = response.url
      showMessage('身分證反面上傳成功', true)
    } else {
      showMessage(response.desc || '上傳失敗', false)
    }
  } catch (error) {
    console.error('上傳錯誤:', error)
    showMessage('上傳失敗，請稍後再試', false)
  } finally {
    uploading.value.back = false
    // 清空 input 值，允許重新選擇同一個文件
    target.value = ''
  }
}

// 處理銀行戶頭照片上傳
const handleBankAccountUpload = async (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]

  if (!file) return

  try {
    uploading.value.bank = true
    const res = await uploadImage(file)
    const response = res.data

    if (response.status === 0 && response.url) {
      bankForm.value.bankAccountImgPath = response.url
      showMessage('銀行戶頭照片上傳成功', true)
    } else {
      showMessage(response.desc || '上傳失敗', false)
    }
  } catch (error) {
    console.error('上傳錯誤:', error)
    showMessage('上傳失敗，請稍後再試', false)
  } finally {
    uploading.value.bank = false
    // 清空 input 值，允許重新選擇同一個文件
    target.value = ''
  }
}

// 處理主要提交動作 - 現在只作為空函數，避免表單自動提交
const handleSubmit = async () => {
  // 所有提交行為現在都通過各個 Tab 的獨立按鈕處理
  // 這個函數保持空白，防止表單的意外提交
}

// 處理身份證驗證提交
const handleIdentitySubmit = async () => {
  if (!canSubmitIdentity.value) {
    // 檢查缺少的欄位並提供詳細提示
    const missingFields = []

    if (!profileForm.value.realName) missingFields.push('姓名')
    if (!profileForm.value.nickname) missingFields.push('暱稱')
    if (!profileForm.value.phone) missingFields.push('電話')
    if (!profileForm.value.birthday) missingFields.push('生日')
    if (!profileForm.value.password) missingFields.push('密碼')
    if (!profileForm.value.withdrawPassword) missingFields.push('提領密碼')
    if (!profileForm.value.identityNumber) missingFields.push('身分證字號')
    if (!profileForm.value.issueSiteId) missingFields.push('發證地點')
    if (!profileForm.value.applyCode) missingFields.push('領補換類別')
    if (!profileForm.value.applyDate) missingFields.push('發證日期')
    if (!profileForm.value.idCardFrontUrl) missingFields.push('身分證正面照片')
    if (!profileForm.value.idCardBackUrl) missingFields.push('身分證反面照片')

    if (missingFields.length > 0) {
      showMessage(`請填寫以下必填欄位：${missingFields.join('、')}`, false)
    } else {
      showMessage('請填寫所有必填欄位並上傳證件照片', false)
    }
    return
  }

  try {
    isSubmitting.value = true

    const rocApplyDate = profileForm.value.applyDate.trim()
    if (!/^\d{7}$/.test(rocApplyDate)) {
      showMessage('請輸入民國發證日期（7 位數，例如 1140105）', false)
      return
    }

    const verificationData: UserVerificationRequest = {
      real_name: profileForm.value.realName,
      nick_name: profileForm.value.nickname,
      line: profileForm.value.line,
      phone_num: profileForm.value.phone,
      id_card_front_img_path: profileForm.value.idCardFrontUrl,
      id_card_back_img: profileForm.value.idCardBackUrl,
      id_card_number: profileForm.value.identityNumber,
      birthday: profileForm.value.birthday,
      withdraw_password: profileForm.value.withdrawPassword,
      password: profileForm.value.password,
      issue_site_id: profileForm.value.issueSiteId,
      apply_code: Number(profileForm.value.applyCode),
      apply_yymmdd: rocApplyDate,
      ibon_store: profileForm.value.ibonStoreId,
    }

    const response = await userVerification(verificationData)

    if (response.status === 0 || response.status === 100409) {
      showMessage('身份認證申請成功！請等待審核', true)
      // 刷新數據
      await initializePageData()
    } else {
      showMessage(response.desc || '身份認證申請失敗', false)
    }
  } catch (error) {
    console.error('提交錯誤:', error)
    showMessage('提交失敗，請稍後再試', false)
  } finally {
    isSubmitting.value = false
  }
}

// 處理銀行戶頭驗證提交
const handleBankSubmit = async () => {
  if (!canSubmitBank.value) {
    // 檢查缺少的欄位並提供詳細提示
    const missingFields = []

    if (!bankForm.value.bankName) missingFields.push('銀行名稱')
    if (!bankForm.value.bankCode) missingFields.push('銀行代碼')
    if (!bankForm.value.branchName) missingFields.push('分行名稱')
    if (!bankForm.value.branchCode) missingFields.push('分行代碼')
    if (!bankForm.value.accountNumber) missingFields.push('銀行帳號')
    if (!bankForm.value.accountName) missingFields.push('戶名')
    if (!bankForm.value.bankAccountImgPath) missingFields.push('存摺封面照片')

    if (missingFields.length > 0) {
      showMessage(`請填寫以下必填欄位：${missingFields.join('、')}`, false)
    } else {
      showMessage('請填寫所有必填欄位並上傳存摺照片', false)
    }
    return
  }

  try {
    isSubmitting.value = true

    const bankData: BankAccountCreateRequest = {
      bank_name: bankForm.value.bankName,
      bank_code: bankForm.value.bankCode,
      branch_name: bankForm.value.branchName,
      branch_code: bankForm.value.branchCode,
      account_number: bankForm.value.accountNumber,
      account_name: bankForm.value.accountName,
      bank_account_img_path: bankForm.value.bankAccountImgPath,
    }

    const response = await createBankAccount(bankData)

    if (response.status === 0) {
      showMessage('銀行戶頭驗證申請成功！請等待審核', true)
      // 刷新數據
      await initializePageData()
    } else {
      showMessage(response.desc || '銀行戶頭驗證申請失敗', false)
    }
  } catch (error) {
    console.error('提交錯誤:', error)
    showMessage('提交失敗，請稍後再試', false)
  } finally {
    isSubmitting.value = false
  }
}

// 提交 USDT 錢包驗證申請
const submitUsdtVerification = async () => {
  if (!canSubmitUsdt.value) {
    // 檢查缺少的欄位並提供詳細提示
    const missingFields = []

    if (!usdtForm.value.usdtAddress) missingFields.push('USDT地址')
    if (!usdtForm.value.protocol) missingFields.push('協議')
    if (!usdtForm.value.walletName) missingFields.push('錢包名稱')

    if (missingFields.length > 0) {
      showMessage(`請填寫以下必填欄位：${missingFields.join('、')}`, false)
    } else {
      showMessage('請填寫所有必填欄位', false)
    }
    return
  }

  try {
    isSubmitting.value = true

    const usdtData: UsdtWalletCreateRequest = {
      usdt_address: usdtForm.value.usdtAddress,
      protocol: usdtForm.value.protocol,
      wallet_name: usdtForm.value.walletName,
    }

    const response = await createUsdtWallet(usdtData)

    if (response.status === 0) {
      showMessage('USDT錢包驗證申請成功！請等待審核', true)
      // 重新獲取 USDT 錢包資料
      await fetchAndPrefillUsdtData()
    } else {
      showMessage(response.desc || 'USDT錢包驗證申請失敗', false)
    }
  } catch (error) {
    console.error('提交錯誤:', error)
    showMessage('提交失敗，請稍後再試', false)
  } finally {
    isSubmitting.value = false
  }
}

// 顯示提示訊息
const showMessage = (message: string, success: boolean) => {
  if (success) {
    push.success(message)
  } else {
    push.error(message)
  }
}

// 打開密碼修改彈窗
const openPasswordModal = () => {
  showPasswordModal.value = true
  // 重置表單
  passwordForm.value = {
    password_type: 'password',
    old_password: '',
    new_password: '',
    confirm_password: '',
  }
}

// 關閉密碼修改彈窗
const closePasswordModal = () => {
  showPasswordModal.value = false
  passwordForm.value = {
    password_type: 'password',
    old_password: '',
    new_password: '',
    confirm_password: '',
  }
}

// 處理密碼修改提交
const handlePasswordSubmit = async () => {
  // 檢查新密碼和確認密碼是否一致
  if (passwordForm.value.new_password !== passwordForm.value.confirm_password) {
    showMessage('新密碼和確認密碼不一致', false)
    return
  }

  // 檢查新密碼長度
  if (passwordForm.value.new_password.length < 6) {
    showMessage('新密碼長度至少需要6位', false)
    return
  }

  try {
    isPasswordSubmitting.value = true

    const response = await updatePassword(passwordForm.value)

    if (response.status === 0) {
      showMessage('密碼修改成功！', true)
      closePasswordModal()
    } else {
      showMessage(response.desc || '密碼修改失敗', false)
    }
  } catch (error) {
    console.error('密碼修改錯誤:', error)
    showMessage('密碼修改失敗，請稍後再試', false)
  } finally {
    isPasswordSubmitting.value = false
  }
}

// 初始化頁面數據
const initializePageData = async () => {
  try {
    // 同時調用四個 API
    const [userDataResult, bankCodeResult, bankDataResult, usdtDataResult] =
      await Promise.allSettled([
        getUserFind(),
        getBankCodeList(),
        getBankAccountList(),
        getUsdtWalletList(),
      ])

    // 更新銀行代碼列表
    if (bankCodeResult.status === 'fulfilled' && bankCodeResult.value.status === 0) {
      bankCodeList.value = bankCodeResult.value.data
    }

    // 更新用戶資料
    if (userDataResult.status === 'fulfilled' && userDataResult.value.status === 0) {
      userStore.updateUserDataFromFind(userDataResult.value.data)
    }

    // 更新銀行資料
    if (bankDataResult.status === 'fulfilled' && bankDataResult.value.status === 0) {
      const bankData = bankDataResult.value.data
      if (bankData && bankData.length > 0) {
        bankAccountData.value = bankData[0]
        bankAccountData.value.verify_status = parseInt(String(bankAccountData.value.verify_status))

        // 預填銀行戶頭表單
        bankForm.value.bankName = bankAccountData.value.bank_name
        bankForm.value.branchName = bankAccountData.value.branch_name
        bankForm.value.branchCode = bankAccountData.value.branch_code || ''
        bankForm.value.accountNumber = bankAccountData.value.account_number
        bankForm.value.accountName = bankAccountData.value.account_name
        bankForm.value.bankAccountImgPath = bankAccountData.value.bank_account_img_path

        // 根據銀行代碼設置分行列表
        const bankCode = findBankCodeByName(bankAccountData.value.bank_name)
        if (bankCode && bankCodeList.value[bankCode]) {
          bankForm.value.bankCode = bankCode
          branchList.value = bankCodeList.value[bankCode].branches || {}
        }
      }
    }

    // 更新 USDT 錢包資料
    if (usdtDataResult.status === 'fulfilled' && usdtDataResult.value.status === 0) {
      const usdtData = usdtDataResult.value.data
      if (usdtData && usdtData.length > 0) {
        usdtWalletData.value = usdtData[0]
        usdtWalletData.value.verify_status = parseInt(String(usdtWalletData.value.verify_status))

        // 預填 USDT 錢包表單
        usdtForm.value.usdtAddress = usdtWalletData.value.usdt_address
        usdtForm.value.protocol = usdtWalletData.value.protocol as 'ERC20' | 'TRC20'
        usdtForm.value.walletName = usdtWalletData.value.wallet_name
      }
    }

    // 根據驗證狀態決定當前步驟
    autoNavigateToCurrentStep()
  } catch (error) {
    console.error('初始化頁面數據失敗:', error)
  }
}

// 根據驗證狀態自動導航到當前步驟
const autoNavigateToCurrentStep = () => {
  // 如果身份認證未完成，停留在身份認證步驟
  if (verifyStatus.value !== 3) {
    currentVerificationStep.value = 'identity'
    return
  }

  // 如果銀行戶頭驗證未完成，跳轉到銀行戶頭驗證步驟
  if (!bankAccountData.value || bankAccountData.value.verify_status !== 3) {
    currentVerificationStep.value = 'bank'
    return
  }

  // 如果 USDT 錢包驗證未完成，跳轉到 USDT 錢包驗證步驟
  if (!usdtWalletData.value || usdtWalletData.value.verify_status !== 3) {
    currentVerificationStep.value = 'usdt'
    return
  }

  // 全部完成，停留在 USDT 步驟顯示"驗證完成"
  currentVerificationStep.value = 'usdt'
}

// 監聽 userStore 變化以預填表單
watch(
  () => userStore.userData,
  () => {
    prefillFormData()
  },
  { immediate: true },
)

onMounted(() => {
  initializePageData()
})

// 打開 USDT 彈窗
const openUsdtModal = () => {
  showUsdtModal.value = true
  // 重置表單
  usdtForm.value = {
    usdtAddress: '',
    protocol: 'TRC20',
    walletName: '',
  }
}

// 關閉 USDT 彈窗
const closeUsdtModal = () => {
  showUsdtModal.value = false
  usdtForm.value = {
    usdtAddress: '',
    protocol: 'TRC20',
    walletName: '',
  }
}

// 處理 USDT 彈窗提交
const handleUsdtSubmit = async () => {
  if (!canSubmitUsdt.value) {
    // 檢查缺少的欄位並提供詳細提示
    const missingFields = []

    if (!usdtForm.value.usdtAddress) missingFields.push('USDT地址')
    if (!usdtForm.value.protocol) missingFields.push('協議')
    if (!usdtForm.value.walletName) missingFields.push('錢包名稱')

    if (missingFields.length > 0) {
      showMessage(`請填寫以下必填欄位：${missingFields.join('、')}`, false)
    } else {
      showMessage('請填寫所有必填欄位', false)
    }
    return
  }

  try {
    isUsdtSubmitting.value = true

    const usdtData: UsdtWalletCreateRequest = {
      usdt_address: usdtForm.value.usdtAddress,
      protocol: usdtForm.value.protocol,
      wallet_name: usdtForm.value.walletName,
    }

    const response = await createUsdtWallet(usdtData)

    if (response.status === 0) {
      showMessage('USDT錢包新增成功！', true)
      closeUsdtModal()
      // 重新獲取 USDT 錢包資料
      await fetchAndPrefillUsdtData()
    } else {
      showMessage(response.desc || 'USDT錢包新增失敗', false)
    }
  } catch (error) {
    console.error('提交錯誤:', error)
    showMessage('新增失敗，請稍後再試', false)
  } finally {
    isUsdtSubmitting.value = false
  }
}

// 打開範例彈窗
const openExampleModal = () => {
  showExampleModal.value = true
}

// 關閉範例彈窗
const closeExampleModal = () => {
  showExampleModal.value = false
}
</script>

<style scoped>
.account-header {
  background: rgba(7, 16, 37, 0.8);
  box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
  border-radius: 12px 0 0 0;
  border: 1px solid;
  border-image: linear-gradient(0deg, #2f4577, #9e9e9e) 1 1;
  height: 44px;
}

@media (max-width: 768px) {
  .account-header {
    height: auto;
  }
}

.input-label {
  background-image: url('@/assets/images/input_label.png');
  width: 90px;
  height: 50px;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
}

.input-field {
  height: 42px;
  padding: 0 10px;
  margin-left: -5px;
  border-radius: 0 12px 12px 0;
  width: 100%;
}

.step-card {
  background: #071025;
  box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
  width: 160px;
  height: 140px;
  > .frame {
    content: '';
    width: calc(100% + 2px);
    height: calc(100% + 2px);
    position: absolute;
    border-radius: 8px;
    background: linear-gradient(0deg, #2f4577, #9e9e9e);
    top: -1px;
    left: -1px;
    z-index: 0;

    &.active {
      background: linear-gradient(0deg, #ab8b5a, #b78c49);
    }
  }
  > .content {
    width: 100%;
    height: 100%;
    background: #071025;
    box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
    border-radius: 8px;
    transition: all 0.3s ease;
    position: relative;
    z-index: 1;
  }
}

/* 白色日曆圖標樣式 - 使用自定義SVG */
input[type='date'].date-input-white {
  color-scheme: dark !important;
  position: relative !important;
  background-color: #071025 !important;
  color: #dbb275 !important;
}

/* 使用自定義白色日曆SVG圖標 */
input[type='date'].date-input-white::-webkit-calendar-picker-indicator {
  background: none !important;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%23ffffff' viewBox='0 0 16 16'%3e%3cpath d='M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z'/%3e%3c/svg%3e") !important;
  width: 16px !important;
  height: 16px !important;
  cursor: pointer !important;
  opacity: 1 !important;
  border: none !important;
  outline: none !important;
  background-size: 16px 16px !important;
  background-repeat: no-repeat !important;
  background-position: center !important;
  filter: none !important;
  margin-left: 4px !important;
}

input[type='date'].date-input-white::-webkit-inner-spin-button {
  display: none !important;
}

input[type='date'].date-input-white::-webkit-clear-button {
  display: none !important;
}

/* Firefox 支援 */
input[type='date'].date-input-white::-moz-calendar-picker-indicator {
  background: none !important;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%23ffffff' viewBox='0 0 16 16'%3e%3cpath d='M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z'/%3e%3c/svg%3e") !important;
  width: 16px !important;
  height: 16px !important;
  cursor: pointer !important;
  opacity: 1 !important;
  border: none !important;
  background-size: 16px 16px !important;
  background-repeat: no-repeat !important;
  background-position: center !important;
}

/* 提交按鈕樣式 */
.submit-btn {
  background-image: url('@/assets/images/submit-btn.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  color: #000;
  border: none;
  width: 200px;
  height: 50px;
}

.modal-overlay {
  background-color: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(2px);
}

/* 客製化下拉框樣式覆蓋 */
.custom-select-wrapper :deep(.select-trigger) {
  background: #263042;
  border: 1px dashed #dbb275;
  border-radius: 8px;
  color: #dbb275;
  min-height: 48px;
  pointer-events: auto;
  cursor: pointer;
}

.custom-select-wrapper :deep(.select-trigger:hover) {
  border-color: #d3cda8;
}

.custom-select-wrapper :deep(.custom-select.is-active .select-trigger) {
  border-color: #d3cda8;
  box-shadow: 0 0 0 1px rgba(211, 205, 168, 0.2);
}

.custom-select-wrapper :deep(.dropdown-content) {
  background: #263042;
  border: 1px solid #dbb275;
}

.custom-select-wrapper :deep(.dropdown-item) {
  color: #dbb275;
}

.custom-select-wrapper :deep(.dropdown-item:hover) {
  background: #394665;
  border-left-color: #d3cda8;
}

.custom-select-wrapper :deep(.dropdown-item.selected) {
  background: #394665;
  color: #d3cda8;
  border-left-color: #d3cda8;
}

/* 禁用狀態樣式覆蓋 */
.custom-select-wrapper :deep(.custom-select.disabled .select-trigger) {
  background: #263042;
  color: #999;
  cursor: not-allowed;
  border-color: #666;
  opacity: 0.6;
}
</style>
