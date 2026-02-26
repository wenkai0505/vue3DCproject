<template>
  <div class="transactions w-full">
    <!-- 手機版 Header -->
    <MobilePageHeader title="交易紀錄" />
    <img
      src="@/assets/images/page_transaction_bg.png"
      alt="transactions-bg"
      class="fixed bottom-0 right-0 opacity-10"
    />
    <div class="md:p-8 p-4 relative z-1" style="overflow: visible">
      <!-- Tab 導航 -->
      <!-- 電腦版 Tab -->
      <div class="hidden md:flex mb-6 space-x-0 items-end border-b border-[#394665]">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          :class="[
            'relative px-0 py-3 text-white font-medium text-sm bg-center bg-contain bg-no-repeat',
            activeTab === tab.key ? 'trans-tab-active' : 'trans-tab hover:brightness-110',
          ]"
          @click="activeTab = tab.key"
        >
          {{ tab.name }}
        </button>
      </div>

      <!-- 手機版 Tab -->
      <div class="md:hidden mb-6">
        <div class="flex gap-2 overflow-x-auto pb-2">
          <button
            v-for="tab in tabs"
            :key="tab.key"
            :class="[
              'relative px-0 py-3 text-white font-medium text-sm bg-center bg-contain bg-no-repeat whitespace-nowrap',
              activeTab === tab.key ? 'trans-tab-active' : 'trans-tab hover:brightness-110',
            ]"
            @click="activeTab = tab.key"
          >
            {{ tab.name }}
          </button>
        </div>
      </div>

      <!-- 搜尋條件區域 -->
      <div class="mb-20 md:mb-6 relative" style="z-index: 100">
        <!-- 快速日期按鈕 -->
        <div
          class="flex items-center mb-4 md:space-x-1 gap-2 overflow-x-auto pb-2"
          style="overflow-y: visible !important; overflow-x: auto"
        >
          <!-- 充值明細才顯示訂單狀態 -->
          <div
            v-if="activeTab === 'deposit_detail'"
            class="flex items-center space-x-2 whitespace-nowrap relative"
            style="z-index: 200"
          >
            <label class="text-white text-sm">訂單狀態</label>
            <div class="w-32 relative" style="z-index: 300">
              <CustomSelect
                v-model="selectedOrderStatus"
                :options="orderStatusOptions"
                placeholder="全部"
              />
            </div>
          </div>
          <!-- 提領明細才顯示訂單狀態和提領方式 -->
          <div
            v-if="activeTab === 'withdraw_detail'"
            class="flex items-center md:space-x-4 gap-4 relative"
            style="z-index: 200"
          >
            <div
              class="flex items-center space-x-2 whitespace-nowrap relative"
              style="z-index: 300"
            >
              <label class="text-white text-sm">訂單狀態</label>
              <div class="w-32 relative" style="z-index: 400">
                <CustomSelect
                  v-model="selectedWithdrawStatus"
                  :options="withdrawStatusOptions"
                  placeholder="全部"
                />
              </div>
            </div>
            <div
              class="flex items-center space-x-2 whitespace-nowrap relative"
              style="z-index: 300"
            >
              <label class="text-white text-sm">提領方式</label>
              <div class="w-32 relative" style="z-index: 400">
                <CustomSelect
                  v-model="selectedWithdrawMethod"
                  :options="withdrawMethodOptions"
                  placeholder="全部"
                />
              </div>
            </div>
          </div>
          <!-- 金幣紀錄才顯示金幣類型和日期選擇器 -->
          <div
            v-if="activeTab === 'gold_log'"
            class="flex items-center md:space-x-4 gap-4 relative"
            style="z-index: 200"
          >
            <div
              class="flex items-center space-x-2 whitespace-nowrap relative"
              style="z-index: 300"
            >
              <label class="text-white text-sm">金幣類型</label>
              <div class="w-40 relative" style="z-index: 400">
                <CustomSelect
                  v-model="selectedGoldType"
                  :options="goldTypeOptions"
                  placeholder="全部"
                />
              </div>
            </div>
            <div class="flex items-center space-x-2 whitespace-nowrap">
              <label class="text-white text-sm">開始日期</label>
              <input
                v-model="goldLogStartDate"
                type="datetime-local"
                class="px-3 py-2 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-lg text-white text-sm focus:border-[#FFA200] focus:outline-none"
              />
            </div>
            <span class="text-white">-</span>
            <div class="flex items-center space-x-2 whitespace-nowrap">
              <label class="text-white text-sm">結束日期</label>
              <input
                v-model="goldLogEndDate"
                type="datetime-local"
                class="px-3 py-2 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-lg text-white text-sm focus:border-[#FFA200] focus:outline-none"
              />
            </div>
          </div>
          <!-- <button
          v-for="quickDate in quickDates"
          :key="quickDate.key"
          :class="[
            'relative px-4 text-white font-medium text-sm bg-center bg-contain bg-no-repeat transition-all duration-200',
            selectedQuickDate === quickDate.key
              ? 'quick-search-btn-active'
              : 'quick-search-btn hover:brightness-110',
          ]"
          @click="setQuickDate(quickDate.key)"
        >
          {{ quickDate.name }}
        </button> -->
          <!-- <div class="flex items-center space-x-2">
          <label class="text-white text-sm">起始日期</label>
          <input
            v-model="startDate"
            type="date"
            class="px-3 py-2 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-lg text-white text-sm focus:border-[#FFA200] focus:outline-none"
          />
        </div>
        <span class="text-white">-</span>
        <div class="flex items-center space-x-2">
          <label class="text-white text-sm">結束日期</label>
          <input
            v-model="endDate"
            type="date"
            class="px-3 py-2 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-lg text-white text-sm focus:border-[#FFA200] focus:outline-none"
          />
        </div> -->

          <!-- 查詢按鈕 -->
          <button
            @click="searchData"
            class="submit-btn px-6 py-2 text-white font-medium text-sm bg-center bg-contain bg-no-repeat transition-all duration-200 hover:brightness-110 whitespace-nowrap"
          >
            查詢
          </button>
        </div>
      </div>

      <!-- 表格區域 -->
      <!-- 電腦版表格 -->
      <div class="trans-table-container hidden md:block">
        <!-- 帳務報表 -->
        <div v-if="activeTab === 'account_report'" class="trans-table">
          <div class="table-header">
            <div class="table-row">
              <div class="table-cell">時間</div>
              <div class="table-cell">總注單量</div>
              <div class="table-cell">下注金額</div>
              <div class="table-cell">有效投注</div>
              <div class="table-cell">會員結果</div>
            </div>
          </div>
          <div class="table-body">
            <div v-for="item in accountReportData" :key="item.id" class="table-row">
              <div class="table-cell">{{ item.time }}</div>
              <div class="table-cell">{{ item.totalBets }}</div>
              <div class="table-cell">${{ item.betAmount }}</div>
              <div class="table-cell">${{ item.validBet }}</div>
              <div class="table-cell" :class="getResultColor(item.result)">
                {{ item.result >= 0 ? '+' : '' }}{{ item.result }}
              </div>
            </div>
          </div>
          <!-- 總計行 -->
          <div class="table-summary">
            <div class="table-row">
              <div class="table-cell">總計</div>
              <div class="table-cell">{{ accountReportSummary.totalBets }}</div>
              <div class="table-cell">${{ accountReportSummary.totalBetAmount }}</div>
              <div class="table-cell">${{ accountReportSummary.totalValidBet }}</div>
              <div class="table-cell" :class="getResultColor(accountReportSummary.totalResult)">
                {{ accountReportSummary.totalResult >= 0 ? '+' : ''
                }}{{ accountReportSummary.totalResult }}
              </div>
            </div>
          </div>
        </div>

        <!-- 遊戲紀錄 -->
        <div v-if="activeTab === 'game_record'" class="trans-table">
          <div class="table-header">
            <div class="table-row">
              <div class="table-cell">遊戲平台</div>
              <div class="table-cell">投注時間</div>
              <div class="table-cell">投注資訊</div>
              <div class="table-cell">投注金額</div>
              <div class="table-cell">有效投注金額</div>
              <div class="table-cell">遊戲結果</div>
            </div>
          </div>
          <div class="table-body">
            <div v-for="item in gameRecordData" :key="item.id" class="table-row">
              <div class="table-cell">{{ item.platform }}</div>
              <div class="table-cell">{{ item.betTime }}</div>
              <div class="table-cell">{{ item.betInfo }}</div>
              <div class="table-cell">${{ item.betAmount }}</div>
              <div class="table-cell">${{ item.validBetAmount }}</div>
              <div class="table-cell" :class="getResultColor(item.result)">
                {{ item.result >= 0 ? '+' : '' }}{{ item.result }}
              </div>
            </div>
          </div>
        </div>

        <!-- 充值明細 -->
        <div v-if="activeTab === 'deposit_detail'" class="trans-table">
          <div class="table-header">
            <div class="table-row">
              <div class="table-cell">訂單編號</div>
              <div class="table-cell">建立時間</div>
              <div class="table-cell">充值金額</div>
              <div class="table-cell">支付方式</div>
              <div class="table-cell">訂單狀態</div>
              <div class="table-cell">備註</div>
              <div class="table-cell">操作</div>
            </div>
          </div>
          <div class="table-body">
            <div v-if="loading" class="table-row">
              <div class="table-cell" colspan="7">
                <div class="flex items-center justify-center py-4">
                  <div
                    class="animate-spin rounded-full h-6 w-6 border-b-2 border-[#FFA200] mr-2"
                  ></div>
                  <span class="text-white">載入中...</span>
                </div>
              </div>
            </div>
            <div v-else-if="depositDetailData.length === 0" class="table-row">
              <div class="table-cell" colspan="7">
                <div class="text-center py-4 text-gray-400">暫無資料</div>
              </div>
            </div>
            <div v-else v-for="item in depositDetailData" :key="item.id" class="table-row">
              <div class="table-cell">{{ item.order_no || '-' }}</div>
              <div class="table-cell">{{ formatDateTime(item.created_at) }}</div>
              <div class="table-cell text-[#00ff88]">TWD {{ formatAmount(item.amount) }}</div>
              <div class="table-cell">{{ getPaymentMethodLabel(Number(item.payment_method)) }}</div>
              <div class="table-cell">
                <span :class="getOrderStatusColor(item.status)">{{
                  getOrderStatusLabel(item.status)
                }}</span>
              </div>
              <div class="table-cell">{{ item.remark_by_user || '-' }}</div>
              <div class="table-cell">
                <div class="flex items-center space-x-2 justify-center">
                  <button
                    v-if="item.status === 'pending'"
                    @click="showCancelConfirm(item)"
                    class="px-3 py-1 bg-[#ff4757] text-white text-sm rounded hover:bg-[#ff3838] transition-colors"
                  >
                    取消
                  </button>
                  <button
                    v-if="item.third_mapping_url && !['failed'].includes(item.status)"
                    @click="openThirdMappingUrl(item.third_mapping_url)"
                    class="px-3 py-1 bg-[#2196F3] text-white text-sm rounded hover:bg-[#1976D2] transition-colors"
                  >
                    查看
                  </button>
                  <span
                    v-if="
                      (!item.third_mapping_url || ['failed'].includes(item.status)) &&
                      item.status !== 'pending'
                    "
                    class="text-gray-500 text-sm"
                    >-</span
                  >
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 提領明細 -->
        <div v-if="activeTab === 'withdraw_detail'" class="trans-table">
          <div class="table-header">
            <div class="table-row">
              <div class="table-cell">訂單編號</div>
              <div class="table-cell">建立時間</div>
              <div class="table-cell">申請金額</div>
              <div class="table-cell">實際到帳</div>
              <div class="table-cell">退回金額</div>
              <div class="table-cell">提領方式</div>
              <div class="table-cell">帳戶資訊</div>
              <div class="table-cell">訂單狀態</div>
              <div class="table-cell">備註</div>
              <div class="table-cell">操作</div>
            </div>
          </div>
          <div class="table-body">
            <div v-if="loading" class="table-row">
              <div class="table-cell" colspan="10">
                <div class="flex items-center justify-center py-4">
                  <div
                    class="animate-spin rounded-full h-6 w-6 border-b-2 border-[#FFA200] mr-2"
                  ></div>
                  <span class="text-white">載入中...</span>
                </div>
              </div>
            </div>
            <div v-else-if="withdrawDetailData.length === 0" class="table-row">
              <div class="table-cell" colspan="10">
                <div class="text-center py-4 text-gray-400">暫無資料</div>
              </div>
            </div>
            <div v-else v-for="item in withdrawDetailData" :key="item.id" class="table-row">
              <div class="table-cell">{{ item.order_number || '-' }}</div>
              <div class="table-cell">{{ formatDateTime(item.created_time) }}</div>
              <div class="table-cell text-[#ff4757]">TWD {{ formatAmount(item.amount) }}</div>
              <div class="table-cell text-[#00ff88]">
                {{ item.actual_amount ? 'TWD ' + formatAmount(item.actual_amount) : '-' }}
              </div>
              <div class="table-cell text-[#FFA200]">
                {{ item.returned_amount ? 'TWD ' + formatAmount(item.returned_amount) : '-' }}
              </div>
              <div class="table-cell">{{ getWithdrawMethodLabel(item.withdraw_method) }}</div>
              <div class="table-cell">{{ getAccountInfo(item) }}</div>
              <div class="table-cell">
                <span :class="getWithdrawStatusColor(item.status)">{{
                  getWithdrawStatusLabel(item.status)
                }}</span>
              </div>
              <div class="table-cell">
                {{ item.remark_by_user || item.remark_by_system || '-' }}
              </div>
              <div class="table-cell">
                <div class="flex items-center space-x-2 justify-center">
                  <button
                    v-if="item.status === 'pending'"
                    @click="showWithdrawCancelConfirm(item)"
                    class="px-3 py-1 bg-[#ff4757] text-white text-sm rounded hover:bg-[#ff3838] transition-colors"
                  >
                    取消
                  </button>
                  <button
                    v-if="item.third_mapping_url && !['failed'].includes(item.status)"
                    @click="openThirdMappingUrl(item.third_mapping_url)"
                    class="px-3 py-1 bg-[#2196F3] text-white text-sm rounded hover:bg-[#1976D2] transition-colors"
                  >
                    查看
                  </button>
                  <span
                    v-if="
                      (!item.third_mapping_url || ['failed'].includes(item.status)) &&
                      item.status !== 'pending'
                    "
                    class="text-gray-500 text-sm"
                    >-</span
                  >
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 金幣紀錄 -->
        <div v-if="activeTab === 'gold_log'" class="trans-table">
          <div class="table-header">
            <div class="table-row">
              <div class="table-cell">時間</div>
              <div class="table-cell">詳情</div>
              <div class="table-cell">變動前金幣</div>
              <div class="table-cell">金幣變動</div>
              <div class="table-cell">變動後金幣</div>
            </div>
          </div>
          <div class="table-body">
            <div v-if="loading" class="table-row">
              <div class="table-cell" colspan="6">
                <div class="flex items-center justify-center py-4">
                  <div
                    class="animate-spin rounded-full h-6 w-6 border-b-2 border-[#FFA200] mr-2"
                  ></div>
                  <span class="text-white">載入中...</span>
                </div>
              </div>
            </div>
            <div v-else-if="goldLogData.length === 0" class="table-row">
              <div class="table-cell" colspan="6">
                <div class="text-center py-4 text-gray-400">暫無資料</div>
              </div>
            </div>
            <div v-else v-for="item in goldLogData" :key="item.id" class="table-row">
              <div class="table-cell">{{ formatDateTime(item.created_at) }}</div>
              <div class="table-cell text-[#B0B0B0] break-all">
                {{ item.note || '-' }}
              </div>
              <div class="table-cell text-[#B0B0B0]">
                TWD {{ formatAmount(item.before_gold) }}
              </div>
              <div class="table-cell" :class="getResultColor(item.gold)">
                {{ item.gold >= 0 ? '+' : '' }}TWD {{ formatAmount(item.gold) }}
              </div>
              <div class="table-cell text-[#00ff88]">
                TWD {{ formatAmount(item.after_gold) }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 手機版卡片 -->
      <div class="md:hidden space-y-4">
        <!-- 充值明細卡片 -->
        <div v-if="activeTab === 'deposit_detail'">
          <div v-if="loading" class="mb-2 rounded-lg p-4 border border-[#394665] text-center">
            <div class="flex items-center justify-center">
              <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-[#FFA200] mr-2"></div>
              <span class="text-white">載入中...</span>
            </div>
          </div>
          <div
            v-else-if="depositDetailData.length === 0"
            class="mb-2 rounded-lg p-4 border border-[#394665] text-center"
          >
            <div class="text-gray-400">暫無資料</div>
          </div>
          <div
            v-else
            v-for="item in depositDetailData"
            :key="item.id"
            class="mb-2 rounded-lg p-4 border border-[#394665]"
          >
            <div class="space-y-3">
              <!-- 頭部信息 -->
              <div class="flex justify-between items-start">
                <div>
                  <div class="text-white text-sm font-medium">{{ item.order_no || '-' }}</div>
                  <div class="text-[#B0B0B0] text-xs mt-1">
                    {{ formatDateTime(item.created_at) }}
                  </div>
                </div>
                <div class="text-right">
                  <div class="text-[#00ff88] text-lg font-bold">
                    TWD {{ formatAmount(item.amount) }}
                  </div>
                  <div class="text-xs">
                    <span :class="getOrderStatusColor(item.status)">{{
                      getOrderStatusLabel(item.status)
                    }}</span>
                  </div>
                </div>
              </div>

              <!-- 詳細信息 -->
              <div class="flex justify-between text-sm">
                <div class="text-[#B0B0B0]">支付方式</div>
                <div class="text-white">
                  {{ getPaymentMethodLabel(Number(item.payment_method)) }}
                </div>
              </div>

              <div v-if="item.remark_by_user" class="flex justify-between text-sm">
                <div class="text-[#B0B0B0]">備註</div>
                <div class="text-white">{{ item.remark_by_user }}</div>
              </div>

              <!-- 操作按鈕 -->
              <div
                v-if="
                  item.status === 'pending' ||
                  (item.third_mapping_url && !['failed'].includes(item.status))
                "
                class="flex gap-2 mt-3"
              >
                <button
                  v-if="item.status === 'pending'"
                  @click="showCancelConfirm(item)"
                  class="flex-1 px-3 py-2 bg-[#ff4757] text-white text-sm rounded hover:bg-[#ff3838] transition-colors"
                >
                  取消
                </button>
                <button
                  v-if="item.third_mapping_url && !['failed'].includes(item.status)"
                  @click="openThirdMappingUrl(item.third_mapping_url)"
                  class="flex-1 px-3 py-2 bg-[#2196F3] text-white text-sm rounded hover:bg-[#1976D2] transition-colors"
                >
                  查看
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- 提領明細卡片 -->
        <div v-if="activeTab === 'withdraw_detail'">
          <div v-if="loading" class="mb-2 rounded-lg p-4 border border-[#394665] text-center">
            <div class="flex items-center justify-center">
              <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-[#FFA200] mr-2"></div>
              <span class="text-white">載入中...</span>
            </div>
          </div>
          <div
            v-else-if="withdrawDetailData.length === 0"
            class="mb-2 rounded-lg p-4 border border-[#394665] text-center"
          >
            <div class="text-gray-400">暫無資料</div>
          </div>
          <div
            v-else
            v-for="item in withdrawDetailData"
            :key="item.id"
            class="mb-2 rounded-lg p-4 border border-[#394665]"
          >
            <div class="space-y-3">
              <!-- 頭部信息 -->
              <div class="flex justify-between items-start">
                <div>
                  <div class="text-white text-sm font-medium">{{ item.order_number || '-' }}</div>
                  <div class="text-[#B0B0B0] text-xs mt-1">
                    {{ formatDateTime(item.created_time) }}
                  </div>
                </div>
                <div class="text-right">
                  <div class="text-[#ff4757] text-lg font-bold">
                    TWD {{ formatAmount(item.amount) }}
                  </div>
                  <div class="text-xs">
                    <span :class="getWithdrawStatusColor(item.status)">{{
                      getWithdrawStatusLabel(item.status)
                    }}</span>
                  </div>
                </div>
              </div>

              <!-- 詳細信息 -->
              <div class="space-y-2 text-sm">
                <div class="flex justify-between">
                  <div class="text-[#B0B0B0]">提領方式</div>
                  <div class="text-white">{{ getWithdrawMethodLabel(item.withdraw_method) }}</div>
                </div>

                <div class="flex justify-between">
                  <div class="text-[#B0B0B0]">帳戶資訊</div>
                  <div class="text-white">{{ getAccountInfo(item) }}</div>
                </div>

                <div v-if="item.actual_amount" class="flex justify-between">
                  <div class="text-[#B0B0B0]">實際到帳</div>
                  <div class="text-[#00ff88]">TWD {{ formatAmount(item.actual_amount) }}</div>
                </div>

                <div v-if="item.returned_amount" class="flex justify-between">
                  <div class="text-[#B0B0B0]">退回金額</div>
                  <div class="text-[#FFA200]">TWD {{ formatAmount(item.returned_amount) }}</div>
                </div>

                <div
                  v-if="item.remark_by_user || item.remark_by_system"
                  class="flex justify-between"
                >
                  <div class="text-[#B0B0B0]">備註</div>
                  <div class="text-white">{{ item.remark_by_user || item.remark_by_system }}</div>
                </div>
              </div>

              <!-- 操作按鈕 -->
              <div
                v-if="
                  item.status === 'pending' ||
                  (item.third_mapping_url && !['failed'].includes(item.status))
                "
                class="flex gap-2 mt-3"
              >
                <button
                  v-if="item.status === 'pending'"
                  @click="showWithdrawCancelConfirm(item)"
                  class="flex-1 px-3 py-2 bg-[#ff4757] text-white text-sm rounded hover:bg-[#ff3838] transition-colors"
                >
                  取消
                </button>
                <button
                  v-if="item.third_mapping_url && !['failed'].includes(item.status)"
                  @click="openThirdMappingUrl(item.third_mapping_url)"
                  class="flex-1 px-3 py-2 bg-[#2196F3] text-white text-sm rounded hover:bg-[#1976D2] transition-colors"
                >
                  查看
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- 金幣紀錄卡片 -->
        <div v-if="activeTab === 'gold_log'">
          <div v-if="loading" class="mb-2 rounded-lg p-4 border border-[#394665] text-center">
            <div class="flex items-center justify-center">
              <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-[#FFA200] mr-2"></div>
              <span class="text-white">載入中...</span>
            </div>
          </div>
          <div
            v-else-if="goldLogData.length === 0"
            class="mb-2 rounded-lg p-4 border border-[#394665] text-center"
          >
            <div class="text-gray-400">暫無資料</div>
          </div>
          <div
            v-else
            v-for="item in goldLogData"
            :key="item.id"
            class="mb-2 rounded-lg p-4 border border-[#394665]"
          >
            <div class="space-y-3">
              <!-- 頭部信息 -->
              <div class="flex justify-between items-start">
                <div>
                  <div class="text-white text-sm font-medium">{{ item.type_name }}</div>
                  <div class="text-[#B0B0B0] text-xs mt-1">
                    {{ formatDateTime(item.created_at) }}
                  </div>
                </div>
                <div class="text-right">
                  <div class="text-lg font-bold" :class="getResultColor(item.gold)">
                    {{ item.gold >= 0 ? '+' : '' }}TWD {{ formatAmount(item.gold) }}
                  </div>
                </div>
              </div>

              <!-- 詳細信息 -->
              <div class="space-y-2 text-sm">
                <div class="flex justify-between">
                  <div class="text-[#B0B0B0]">變動前金幣</div>
                  <div class="text-white">TWD {{ formatAmount(item.before_gold) }}</div>
                </div>

                <div class="flex justify-between">
                  <div class="text-[#B0B0B0]">變動後金幣</div>
                  <div class="text-[#00ff88]">TWD {{ formatAmount(item.after_gold) }}</div>
                </div>

                <div class="flex justify-between">
                  <div class="text-[#B0B0B0]">備注</div>
                  <div class="text-white break-words">{{ item.note || '-' }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 分頁資訊 -->
      <div v-if="activeTab === 'deposit_detail'" class="text-center mt-4 text-[#B0B0B0] text-sm">
        從{{ (pagination.page - 1) * pagination.limit + 1 }}到{{
          Math.min(pagination.page * pagination.limit, pagination.total)
        }}筆，共{{ pagination.total }}筆
      </div>
      <div
        v-else-if="activeTab === 'withdraw_detail'"
        class="text-center mt-4 text-[#B0B0B0] text-sm"
      >
        從{{ (withdrawPagination.page - 1) * withdrawPagination.limit + 1 }}到{{
          Math.min(withdrawPagination.page * withdrawPagination.limit, withdrawPagination.total)
        }}筆，共{{ withdrawPagination.total }}筆
      </div>
      <div v-else-if="activeTab === 'gold_log'" class="text-center mt-4 text-[#B0B0B0] text-sm">
        從{{ (goldLogPagination.page - 1) * goldLogPagination.limit + 1 }}到{{
          Math.min(goldLogPagination.page * goldLogPagination.limit, goldLogPagination.total)
        }}筆，共{{ goldLogPagination.total }}筆
      </div>
      <div v-else class="text-center mt-4 text-[#B0B0B0] text-sm">從1到32筆，共32筆</div>

      <!-- 分頁按鈕 -->
      <div class="flex justify-center mt-4">
        <div class="flex items-center space-x-2">
          <template v-if="activeTab === 'deposit_detail'">
            <button
              v-for="page in Math.min(pagination.total_pages, 10)"
              :key="page"
              @click="goToPage(page)"
              :class="[
                'w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium transition-all duration-200',
                pagination.page === page
                  ? 'bg-[#FFA200] text-white border border-[#FFA200]'
                  : 'bg-transparent text-[#B0B0B0] border border-[#394665] hover:bg-[rgba(255,255,255,0.1)]',
              ]"
            >
              {{ page }}
            </button>
          </template>
          <template v-else-if="activeTab === 'withdraw_detail'">
            <button
              v-for="page in Math.min(withdrawPagination.total_pages, 10)"
              :key="page"
              @click="goToWithdrawPage(page)"
              :class="[
                'w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium transition-all duration-200',
                withdrawPagination.page === page
                  ? 'bg-[#FFA200] text-white border border-[#FFA200]'
                  : 'bg-transparent text-[#B0B0B0] border border-[#394665] hover:bg-[rgba(255,255,255,0.1)]',
              ]"
            >
              {{ page }}
            </button>
          </template>
          <template v-else-if="activeTab === 'gold_log'">
            <button
              v-for="page in Math.min(goldLogPagination.total_pages, 10)"
              :key="page"
              @click="goToGoldLogPage(page)"
              :class="[
                'w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium transition-all duration-200',
                goldLogPagination.page === page
                  ? 'bg-[#FFA200] text-white border border-[#FFA200]'
                  : 'bg-transparent text-[#B0B0B0] border border-[#394665] hover:bg-[rgba(255,255,255,0.1)]',
              ]"
            >
              {{ page }}
            </button>
          </template>
          <template v-else>
            <button
              v-for="(page, index) in totalPages"
              :key="'page' + index"
              @click="currentPage = page"
              :class="[
                'w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium transition-all duration-200',
                currentPage === page
                  ? 'bg-[#FFA200] text-white border border-[#FFA200]'
                  : 'bg-transparent text-[#B0B0B0] border border-[#394665] hover:bg-[rgba(255,255,255,0.1)]',
              ]"
            >
              {{ page }}
            </button>
          </template>
        </div>
      </div>

      <!-- 取消訂單確認彈窗 -->
      <div
        v-if="showCancelModal"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        @click="closeCancelModal"
      >
        <div
          class="bg-[#16213e] rounded-lg p-6 max-w-md w-full mx-4 border border-[#374151]"
          @click.stop
        >
          <div class="text-center">
            <div class="mb-4">
              <div
                class="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4"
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
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 15.5c-.77.833.192 2.5 1.732 2.5z"
                  ></path>
                </svg>
              </div>
              <h3 class="text-white text-xl font-bold mb-2">確認取消訂單</h3>
            </div>

            <div class="bg-[#1a1a2e] rounded-lg p-4 mb-6 text-left">
              <div class="text-white text-sm space-y-2">
                <div class="flex justify-between">
                  <span class="text-gray-400">訂單編號:</span>
                  <span>{{ selectedOrder?.order_no }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">充值金額:</span>
                  <span class="text-yellow-400"
                    >TWD {{ formatAmount(selectedOrder?.amount || 0) }}</span
                  >
                </div>
              </div>
            </div>

            <p class="text-gray-300 mb-6">確定要取消此筆充值訂單嗎？此操作無法復原。</p>

            <div class="flex gap-3">
              <button
                @click="closeCancelModal"
                class="flex-1 px-4 py-2 bg-[#374151] text-white rounded-lg hover:bg-[#4b5563] transition-colors"
              >
                取消
              </button>
              <button
                @click="confirmCancelOrder"
                :disabled="isCanceling"
                class="flex-1 px-4 py-2 bg-[#ff4757] text-white rounded-lg hover:bg-[#ff3838] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {{ isCanceling ? '處理中...' : '確認取消' }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 取消提領訂單確認彈窗 -->
      <div
        v-if="showWithdrawCancelModal"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        @click="closeWithdrawCancelModal"
      >
        <div
          class="bg-[#16213e] rounded-lg p-6 max-w-md w-full mx-4 border border-[#374151]"
          @click.stop
        >
          <div class="text-center">
            <div class="mb-4">
              <div
                class="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4"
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
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 15.5c-.77.833.192 2.5 1.732 2.5z"
                  ></path>
                </svg>
              </div>
              <h3 class="text-white text-xl font-bold mb-2">確認取消提領訂單</h3>
            </div>

            <div class="bg-[#1a1a2e] rounded-lg p-4 mb-6 text-left">
              <div class="text-white text-sm space-y-2">
                <div class="flex justify-between">
                  <span class="text-gray-400">訂單編號:</span>
                  <span>{{ selectedWithdrawOrder?.order_number }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">申請金額:</span>
                  <span class="text-red-400"
                    >TWD {{ formatAmount(selectedWithdrawOrder?.amount || 0) }}</span
                  >
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">提領方式:</span>
                  <span>{{
                    getWithdrawMethodLabel(selectedWithdrawOrder?.withdraw_method || 0)
                  }}</span>
                </div>
              </div>
            </div>

            <p class="text-gray-300 mb-6">確定要取消此筆提領訂單嗎？此操作無法復原。</p>

            <div class="flex gap-3">
              <button
                @click="closeWithdrawCancelModal"
                class="flex-1 px-4 py-2 bg-[#374151] text-white rounded-lg hover:bg-[#4b5563] transition-colors"
              >
                取消
              </button>
              <button
                @click="confirmCancelWithdrawOrder"
                :disabled="isCancelingWithdraw"
                class="flex-1 px-4 py-2 bg-[#ff4757] text-white rounded-lg hover:bg-[#ff3838] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {{ isCancelingWithdraw ? '處理中...' : '確認取消' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import MobilePageHeader from '@/components/MobilePageHeader.vue'
import {
  getRechargeOrder,
  cancelUsdtRechargeOrder,
  cancelMagicRedRechargeOrder,
  cancelTf21payRechargeOrder,
  getWithdrawOrder,
  cancelWithdrawOrder,
  getUserGoldLog,
  getGoldTypes,
  type RechargeOrder,
  type GetRechargeOrderRequest,
  type WithdrawOrder,
  type GetWithdrawOrderRequest,
  type GoldLogItem,
  type GetGoldLogRequest,
  type GoldTypeItem,
} from '@/lib/frontend_api'
import { push } from 'notivue'
import CustomSelect from '@/components/CustomSelect.vue'

interface AccountReportItem {
  id: number
  time: string
  totalBets: number
  betAmount: number
  validBet: number
  result: number
}

interface GameRecordItem {
  id: number
  platform: string
  betTime: string
  betInfo: string
  betAmount: number
  validBetAmount: number
  result: number
}

const tabs = [
  // { key: 'account_report', name: '帳務報表' },
  // { key: 'game_record', name: '遊戲紀錄' },
  { key: 'deposit_detail', name: '充值明細' },
  { key: 'withdraw_detail', name: '提領明細' },
  { key: 'gold_log', name: '金幣紀錄' },
]

// 暫時註解掉未使用的快速日期選項
// const quickDates = [
//   { key: 'today', name: '今日' },
//   { key: 'yesterday', name: '昨天' },
//   { key: 'week', name: '一週' },
//   { key: 'month', name: '本月' },
//   { key: 'lastMonth', name: '上月' },
// ]

const activeTab = ref('deposit_detail')
// const selectedQuickDate = ref('')
const startDate = ref('')
const endDate = ref('')
const selectedOrderStatus = ref('')
const selectedWithdrawStatus = ref('')
const selectedWithdrawMethod = ref('')
const currentPage = ref(1)
const totalPages = ref(4)
const loading = ref(false)

// 充值明細相關數據
const depositDetailData = ref<RechargeOrder[]>([])
const pagination = ref({
  total: 0,
  page: 1,
  limit: 10,
  total_pages: 0,
})

// 提領明細相關數據
const withdrawDetailData = ref<WithdrawOrder[]>([])
const withdrawPagination = ref({
  total: 0,
  page: 1,
  limit: 10,
  total_pages: 0,
})

// 金幣紀錄相關數據
const goldLogData = ref<GoldLogItem[]>([])
const goldLogPagination = ref({
  total: 0,
  page: 1,
  limit: 10,
  total_pages: 0,
})

// 日期範圍（金幣紀錄用）
const goldLogStartDate = ref('')
const goldLogEndDate = ref('')

// 取消充值訂單相關狀態
const showCancelModal = ref(false)
const selectedOrder = ref<RechargeOrder | null>(null)
const isCanceling = ref(false)

// 取消提領訂單相關狀態
const showWithdrawCancelModal = ref(false)
const selectedWithdrawOrder = ref<WithdrawOrder | null>(null)
const isCancelingWithdraw = ref(false)

// 下拉選項配置
const orderStatusOptions = [
  { value: '', label: '全部' },
  { value: 'pending', label: '待付款' },
  { value: 'paid', label: '已付款' },
  { value: 'failed', label: '失敗' },
]

const withdrawStatusOptions = [
  { value: '', label: '全部' },
  { value: 'pending', label: '待支付' },
  { value: 'paid', label: '成功' },
  { value: 'failed', label: '失敗' },
  { value: 'locked', label: '鎖定處理中' },
]

const withdrawMethodOptions = [
  { value: '', label: '全部' },
  { value: '1', label: '銀行帳戶' },
  { value: '6', label: 'USDT' },
  { value: '7', label: '金流商A' },
  { value: '8', label: '金流商B' },
]

// 金幣類型相關狀態
const selectedGoldType = ref('')
const goldTypeOptions = ref<Array<{ value: string; label: string }>>([{ value: '', label: '全部' }])

// 模擬數據（保持原有的其他 tab 數據）
const accountReportData = ref<AccountReportItem[]>([
  {
    id: 1,
    time: '2025-06-12',
    totalBets: 12,
    betAmount: 20.0,
    validBet: 20.0,
    result: -2824.36,
  },
  {
    id: 2,
    time: '2025-06-12',
    totalBets: 23,
    betAmount: 20.0,
    validBet: 20.0,
    result: 590267.25,
  },
  {
    id: 3,
    time: '2025-06-12',
    totalBets: 2,
    betAmount: 20.0,
    validBet: 20.0,
    result: -2824.36,
  },
  {
    id: 4,
    time: '2025-06-12',
    totalBets: 43,
    betAmount: 20.0,
    validBet: 20.0,
    result: -2824.36,
  },
  {
    id: 5,
    time: '2025-06-12',
    totalBets: 22,
    betAmount: 20.0,
    validBet: 20.0,
    result: 590267.25,
  },
  {
    id: 6,
    time: '2025-06-12',
    totalBets: 8,
    betAmount: 20.0,
    validBet: 20.0,
    result: 590267.25,
  },
  {
    id: 7,
    time: '2025-06-12',
    totalBets: 5,
    betAmount: 20.0,
    validBet: 20.0,
    result: 590267.25,
  },
  {
    id: 8,
    time: '2025-06-12',
    totalBets: 11,
    betAmount: 20.0,
    validBet: 20.0,
    result: 590267.25,
  },
])

const gameRecordData = ref<GameRecordItem[]>([
  {
    id: 1,
    platform: 'Evolution',
    betTime: '2025-06-12 10:30:00',
    betInfo: '百家樂 - 莊家勝',
    betAmount: 100.0,
    validBetAmount: 100.0,
    result: 95.0,
  },
  {
    id: 2,
    platform: 'Pragmatic Play',
    betTime: '2025-06-12 09:45:00',
    betInfo: '老虎機 - 甜蜜奇緣',
    betAmount: 50.0,
    validBetAmount: 50.0,
    result: -50.0,
  },
])

const accountReportSummary = computed(() => {
  const data = accountReportData.value
  return {
    totalBets: data.reduce((sum, item) => sum + item.totalBets, 0),
    totalBetAmount: data.reduce((sum, item) => sum + item.betAmount, 0),
    totalValidBet: data.reduce((sum, item) => sum + item.validBet, 0),
    totalResult: data.reduce((sum, item) => sum + item.result, 0),
  }
})

// 獲取充值明細數據
const fetchDepositDetail = async () => {
  if (activeTab.value !== 'deposit_detail') return

  try {
    loading.value = true

    const params: GetRechargeOrderRequest = {
      page: pagination.value.page,
      limit: pagination.value.limit,
    }

    if (selectedOrderStatus.value) {
      params.status = selectedOrderStatus.value as 'pending' | 'paid' | 'failed'
    }

    const response = await getRechargeOrder(params)

    if (response.status === 0) {
      depositDetailData.value = response.data.orders
      pagination.value = {
        total: response.data.total,
        page: response.data.page,
        limit: response.data.limit,
        total_pages: response.data.total_pages,
      }
    } else {
      console.error('獲取充值明細失敗:', response.desc)
      depositDetailData.value = []
    }
  } catch (error) {
    console.error('獲取充值明細錯誤:', error)
    depositDetailData.value = []
  } finally {
    loading.value = false
  }
}

// 獲取提領明細數據
const fetchWithdrawDetail = async () => {
  if (activeTab.value !== 'withdraw_detail') return

  try {
    loading.value = true

    const params: GetWithdrawOrderRequest = {
      page: withdrawPagination.value.page,
      limit: withdrawPagination.value.limit,
    }

    if (selectedWithdrawStatus.value) {
      params.status = selectedWithdrawStatus.value as 'pending' | 'paid' | 'failed' | 'locked'
    }

    if (selectedWithdrawMethod.value) {
      params.withdraw_method = parseInt(selectedWithdrawMethod.value)
    }

    const response = await getWithdrawOrder(params)

    if (response.status === 0) {
      withdrawDetailData.value = response.data.orders
      withdrawPagination.value = {
        total: response.data.total,
        page: response.data.page,
        limit: response.data.limit,
        total_pages: response.data.total_pages,
      }
    } else {
      console.error('獲取提領明細失敗:', response.desc)
      withdrawDetailData.value = []
    }
  } catch (error) {
    console.error('獲取提領明細錯誤:', error)
    withdrawDetailData.value = []
  } finally {
    loading.value = false
  }
}

// 載入金幣類型選項
const loadGoldTypeOptions = async () => {
  try {
    const response = await getGoldTypes()

    if (response.status === 0) {
      goldTypeOptions.value = [
        { value: '', label: '全部' },
        ...response.data.list.map((item: GoldTypeItem) => ({
          label: item.type_name,
          value: item.type_id.toString(),
        })),
      ]
    }
  } catch (error) {
    console.error('載入金幣類型失敗:', error)
  }
}

// 獲取金幣紀錄數據
const fetchGoldLog = async () => {
  if (activeTab.value !== 'gold_log') return

  try {
    loading.value = true

    const params: GetGoldLogRequest = {
      page: goldLogPagination.value.page,
      limit: goldLogPagination.value.limit,
    }

    // 將 datetime-local 格式轉換為 API 需要的格式（YYYY-MM-DD HH:mm:ss）
    if (goldLogStartDate.value) {
      params.start_date = goldLogStartDate.value.replace('T', ' ') + ':00'
    }

    if (goldLogEndDate.value) {
      params.end_date = goldLogEndDate.value.replace('T', ' ') + ':59'
    }

    // 添加金幣類型篩選
    if (selectedGoldType.value) {
      params.type_id = parseInt(selectedGoldType.value)
    }

    const response = await getUserGoldLog(params)

    if (response.status === 0) {
      goldLogData.value = response.data.list
      goldLogPagination.value = {
        total: response.data.total,
        page: response.data.page,
        limit: response.data.limit,
        total_pages: Math.ceil(response.data.total / response.data.limit),
      }
    } else {
      console.error('獲取金幣紀錄失敗:', response.message)
      goldLogData.value = []
    }
  } catch (error) {
    console.error('獲取金幣紀錄錯誤:', error)
    goldLogData.value = []
  } finally {
    loading.value = false
  }
}

// 初始化金幣紀錄日期範圍（預設為一個月前到今天）
const initGoldLogDateRange = () => {
  const today = new Date()
  const oneMonthAgo = new Date(today)
  oneMonthAgo.setMonth(today.getMonth() - 1)

  // 設置開始日期為一個月前的 00:00（datetime-local 格式）
  goldLogStartDate.value = `${oneMonthAgo.getFullYear()}-${String(oneMonthAgo.getMonth() + 1).padStart(2, '0')}-${String(oneMonthAgo.getDate()).padStart(2, '0')}T00:00`

  // 設置結束日期為今天的 23:59（datetime-local 格式）
  goldLogEndDate.value = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}T23:59`
}

// 顯示取消訂單確認彈窗
const showCancelConfirm = (order: RechargeOrder) => {
  selectedOrder.value = order
  showCancelModal.value = true
}

// 關閉取消訂單彈窗
const closeCancelModal = () => {
  showCancelModal.value = false
  selectedOrder.value = null
  isCanceling.value = false
}

// 確認取消充值訂單
const confirmCancelOrder = async () => {
  if (!selectedOrder.value) return

  try {
    isCanceling.value = true

    console.log('selectedOrder.value', selectedOrder.value)

    let response
    // 根據支付方式決定調用哪個API
    if (Number(selectedOrder.value.payment_method) === 7) {
      // 魔力紅充值
      response = await cancelMagicRedRechargeOrder(selectedOrder.value.id)
    } else if (Number(selectedOrder.value.payment_method) === 8) {
      // TF21PAY充值
      response = await cancelTf21payRechargeOrder(selectedOrder.value.id)
    } else {
      // USDT充值或其他
      response = await cancelUsdtRechargeOrder(selectedOrder.value.id)
    }

    if (response.status === 0) {
      push.success('訂單取消成功')
      closeCancelModal()
      // 重新加載充值明細數據
      await fetchDepositDetail()
    } else {
      push.error(response.desc || '訂單取消失敗')
    }
  } catch (error) {
    console.error('取消訂單錯誤:', error)
    push.error('網路錯誤，請稍後再試')
  } finally {
    isCanceling.value = false
  }
}

// 顯示提領取消訂單確認彈窗
const showWithdrawCancelConfirm = (order: WithdrawOrder) => {
  selectedWithdrawOrder.value = order
  showWithdrawCancelModal.value = true
}

// 關閉提領取消訂單彈窗
const closeWithdrawCancelModal = () => {
  showWithdrawCancelModal.value = false
  selectedWithdrawOrder.value = null
  isCancelingWithdraw.value = false
}

// 確認取消提領訂單
const confirmCancelWithdrawOrder = async () => {
  if (!selectedWithdrawOrder.value) return

  try {
    isCancelingWithdraw.value = true

    const response = await cancelWithdrawOrder(selectedWithdrawOrder.value.id)

    if (response.status === 0) {
      push.success('提領訂單取消成功')
      closeWithdrawCancelModal()
      // 重新加載提領明細數據
      await fetchWithdrawDetail()
    } else {
      push.error(response.desc || '提領訂單取消失敗')
    }
  } catch (error) {
    console.error('取消提領訂單錯誤:', error)
    push.error('網路錯誤，請稍後再試')
  } finally {
    isCancelingWithdraw.value = false
  }
}

// 開啟第三方明細網址
const openThirdMappingUrl = (url: string) => {
  if (url) {
    window.open(url, '_blank', 'noopener,noreferrer')
  }
}

// 頁碼切換
const goToPage = (page: number) => {
  pagination.value.page = page
  fetchDepositDetail()
}

// 提領明細頁碼切換
const goToWithdrawPage = (page: number) => {
  withdrawPagination.value.page = page
  fetchWithdrawDetail()
}

// 金幣紀錄頁碼切換
const goToGoldLogPage = (page: number) => {
  goldLogPagination.value.page = page
  fetchGoldLog()
}

// 監聽 tab 切換
watch(activeTab, async (newTab) => {
  if (newTab === 'deposit_detail') {
    pagination.value.page = 1
    fetchDepositDetail()
  } else if (newTab === 'withdraw_detail') {
    withdrawPagination.value.page = 1
    fetchWithdrawDetail()
  } else if (newTab === 'gold_log') {
    goldLogPagination.value.page = 1
    initGoldLogDateRange()
    // 載入金幣類型選項（如果還沒載入）
    if (goldTypeOptions.value.length === 1) {
      await loadGoldTypeOptions()
    }
    fetchGoldLog()
  }
})

// 監聽分頁變化
watch(
  () => pagination.value.page,
  () => {
    if (activeTab.value === 'deposit_detail') {
      fetchDepositDetail()
    }
  },
)

// 監聽提領明細分頁變化
watch(
  () => withdrawPagination.value.page,
  () => {
    if (activeTab.value === 'withdraw_detail') {
      fetchWithdrawDetail()
    }
  },
)

// 暫時註解掉未使用的快速日期函數
// const setQuickDate = (dateKey: string) => {
//   selectedQuickDate.value = dateKey
//   const today = new Date()
//   const todayStr = today.toISOString().split('T')[0]

//   switch (dateKey) {
//     case 'today':
//       startDate.value = todayStr
//       endDate.value = todayStr
//       break
//     case 'yesterday':
//       const yesterday = new Date(today)
//       yesterday.setDate(today.getDate() - 1)
//       const yesterdayStr = yesterday.toISOString().split('T')[0]
//       startDate.value = yesterdayStr
//       endDate.value = yesterdayStr
//       break
//     case 'week':
//       const weekAgo = new Date(today)
//       weekAgo.setDate(today.getDate() - 7)
//       startDate.value = weekAgo.toISOString().split('T')[0]
//       endDate.value = todayStr
//       break
//     case 'month':
//       const monthStart = new Date(today.getFullYear(), today.getMonth(), 1)
//       startDate.value = monthStart.toISOString().split('T')[0]
//       endDate.value = todayStr
//       break
//     case 'lastMonth':
//       const lastMonthStart = new Date(today.getFullYear(), today.getMonth() - 1, 1)
//       const lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0)
//       startDate.value = lastMonthStart.toISOString().split('T')[0]
//       endDate.value = lastMonthEnd.toISOString().split('T')[0]
//       break
//   }
// }

const searchData = () => {
  if (activeTab.value === 'deposit_detail') {
    pagination.value.page = 1
    fetchDepositDetail()
  } else if (activeTab.value === 'withdraw_detail') {
    withdrawPagination.value.page = 1
    fetchWithdrawDetail()
  } else if (activeTab.value === 'gold_log') {
    goldLogPagination.value.page = 1
    fetchGoldLog()
  } else {
    // 執行其他 tab 的搜尋邏輯
    console.log('搜尋條件:', {
      tab: activeTab.value,
      startDate: startDate.value,
      endDate: endDate.value,
    })
  }
}

// 格式化函數
const formatDateTime = (datetime: string) => {
  const date = new Date(datetime)
  return date.toLocaleString('zh-TW', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const formatAmount = (amount: number) => {
  return (amount / 1000).toFixed(2)
}

const getPaymentMethodLabel = (method: number) => {
  const methods = {
    1: 'ATM虛擬帳戶-V',
    2: 'ATM虛擬帳戶-P',
    3: 'ATM虛擬帳戶-R',
    4: '信用卡-W',
    5: '超商儲值',
    6: '線下USDT',
    7: '金流商A',
    8: '金流商B',
  }
  return methods[method as keyof typeof methods] || `方式${method}`
}

const getOrderStatusColor = (status: string) => {
  const colors = {
    pending: 'text-[#FFA200]',
    paid: 'text-[#00ff88]',
    failed: 'text-[#ff4757]',
  }
  return colors[status as keyof typeof colors] || 'text-[#B0B0B0]'
}

const getOrderStatusLabel = (status: string) => {
  const labels = {
    pending: '待付款',
    paid: '已付款',
    failed: '失敗',
  }
  return labels[status as keyof typeof labels] || status
}

const getWithdrawStatusColor = (status: string) => {
  const colors = {
    pending: 'text-[#FFA200]',
    paid: 'text-[#00ff88]',
    failed: 'text-[#ff4757]',
    locked: 'text-[#2196F3]',
  }
  return colors[status as keyof typeof colors] || 'text-[#B0B0B0]'
}

const getWithdrawStatusLabel = (status: string) => {
  const labels = {
    pending: '待處理',
    paid: '成功',
    failed: '失敗',
    locked: '鎖定處理中',
  }
  return labels[status as keyof typeof labels] || status
}

const getWithdrawMethodLabel = (method: number) => {
  const methods = {
    1: '銀行帳戶',
    6: 'USDT',
    7: '金流商A',
    8: '金流商B',
  }
  return methods[method as keyof typeof methods] || `方式${method}`
}

const getAccountInfo = (item: WithdrawOrder) => {
  if (item.withdraw_method === 1) {
    // 銀行帳戶
    if (item.user_bank_account_username && item.user_bank_account_card_number) {
      return `${item.user_bank_account_username} (${item.user_bank_account_card_number})`
    }
    return item.user_bank_account_username || item.user_bank_account_card_number || '-'
  } else if (item.withdraw_method === 6) {
    // USDT
    return item.user_usdt_wallet_address || '-'
  } else if (item.withdraw_method === 7) {
    // 魔力紅
    return item.third_mapping_url ? '金流商A帳戶' : '-'
  } else if (item.withdraw_method === 8) {
    // 鈦富
    return item.third_mapping_url ? '金流商B帳戶' : '-'
  }
  return '-'
}

const getResultColor = (result: number) => {
  return result >= 0 ? 'text-[#00ff88]' : 'text-[#ff4757]'
}

// 組件掛載時初始化
onMounted(async () => {
  if (activeTab.value === 'deposit_detail') {
    fetchDepositDetail()
  } else if (activeTab.value === 'withdraw_detail') {
    fetchWithdrawDetail()
  } else if (activeTab.value === 'gold_log') {
    initGoldLogDateRange()
    await loadGoldTypeOptions()
    fetchGoldLog()
  }
})
</script>

<style scoped>
.trans-tab {
  background-image: url('/src/assets/images/noti-tab.png');
  width: 135px;
  height: 50px;
}

.trans-tab-active {
  background-image: url('/src/assets/images/noti-tab-active.png');
  width: 135px;
  height: 58px;
  margin-bottom: -4px;
}

.quick-search-btn {
  background-image: url('/src/assets/images/quick-search-btn.png');
  width: 80px;
  height: 32px;
  background-size: contain;
}

.quick-search-btn-active {
  background-image: url('/src/assets/images/quick-search-btn-active.png');
  width: 80px;
  height: 36px;
  background-size: contain;
}

.submit-btn {
  background-image: url('/src/assets/images/submit-btn.png');
  width: 120px;
  height: 48px;
  background-size: contain;
}

.trans-table-container {
  overflow: hidden;
}

.trans-table {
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
  padding: 16px 0;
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

.table-summary {
  background: #222d3f;
  border: 1px solid;
  border-image: linear-gradient(0deg, #2f4577, #9e9e9e) 1 1;
}

.table-summary .table-row {
  display: flex;
  align-items: center;
  padding: 10px 0;
  font-weight: 600;
  color: #fff;
}

.table-cell {
  flex: 1;
  padding: 0 16px;
  text-align: center;
}

.table-cell:first-child {
  padding-left: 24px;
}

.table-cell:last-child {
  padding-right: 24px;
}

@media (max-width: 767px) {
  .trans-tab-active {
    height: 50px;
    margin-bottom: 0px;
  }

  .trans-tab {
    height: 45px;
  }
}
</style>
