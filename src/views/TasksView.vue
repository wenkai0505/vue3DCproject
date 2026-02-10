<template>
  <div class="">
    <!-- 手機版 Header -->
    <MobilePageHeader title="任務中心" />
    <div class="flex items-center justify-between px-2 md:px-0">
      <!-- 手動模式/錢包模式區塊 -->
      <div class="flex items-center md:w-1/4">
        <img src="/src/assets/images/task_all_icon.png" alt="任務" class="w-18 h-18 mr-4" />
        <div class="flex flex-col justify-center items-center pr-4 md:pr-20">
          <div class="text-[#999999] text-sm mb-2">任務獎金</div>
          <div class="text-[#fff] text-3xl">888</div>
        </div>
        <div class="wallet-border mx-4"></div>
      </div>

      <!-- 分隔線 -->

      <button class="w-[150px] h-[50px] relative flex items-center justify-center" @click="showCustomerModal = true">
        <img src="/src/assets/images/task_all_btn.png" alt="" class="w-full h-full absolute top-0 left-0" />
        <div class="text-[#fff] text-md relative z-1">領取獎金</div>
      </button>
    </div>

    <div class="taskWrap">
      <div class="taskItem" v-for="(item, index) in tasks" :key="index" :class="{ 'isCompleted': item.isCompleted }">
        <div class="itemLeft">
          <img :src="item.icon" alt="task">
        </div>
        <div class="iteRight">
          <div class="top">
            <div class="title ">{{ item.title }}</div>
            <div class="progress"><span>{{ item.completed_count }}</span>/<span>{{ item.task_count }}</span></div>
          </div>
          <div class="desc">{{ item.description }}</div>
          <div :class="item.isCompleted ? 'disabled' : 'button'" @click=" handleClick(item)">{{ item.isCompleted ?
            '已完成' :
            '去完成' }}</div>
        </div>
      </div>
    </div>

    <!-- 客服選擇彈窗 -->
    <div v-if="showCustomerModal" class="customer-modal-overlay" @click="closeCustomerModal">
      <div class="customer-modal" @click.stop>
        <h3>選擇客服方式</h3>
        <div class="customer-options">
          <div class="customer-option" @click="openLineCustomer" v-if="userStore.lineCustomerService">
            <span>LINE 客服</span>
          </div>
          <div class="customer-option" @click="openTelegramCustomer" v-if="userStore.telegramCustomerService">
            <span>Telegram 客服</span>
          </div>
        </div>
        <button class="close-btn" @click="closeCustomerModal">關閉</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import MobilePageHeader from '@/components/MobilePageHeader.vue'
import { useUserStore } from '@/stores/user'
import taskIcon1 from '@/assets/images/task1.png'
import taskIcon2 from '@/assets/images/task2.png'
import taskIcon3 from '@/assets/images/task3.png'
import taskIcon4 from '@/assets/images/task4.png'
import taskIcon5 from '@/assets/images/task5.png'
import taskIcon6 from '@/assets/images/task6.png'

const router = useRouter()
const userStore = useUserStore()

const handleClick = (task: { id: number; link?: string; method?: () => void }) => {
  if (task.method) {
    task.method()
  } else if (task.link) {
    router.push(task.link)
  }
}

const showCustomerModal = ref(false)

const closeCustomerModal = () => {
  showCustomerModal.value = false
}

const openLineCustomer = () => {
  const lineAccount = userStore.lineCustomerService
  if (lineAccount) {
    // 開啟 LINE 客服連結
    window.open(`https://line.me/ti/p/${lineAccount}`, '_blank')
  }
  closeCustomerModal()
}

const openTelegramCustomer = () => {
  const telegramAccount = userStore.telegramCustomerService
  if (telegramAccount) {
    // 開啟 Telegram 客服連結
    window.open(`https://t.me/${telegramAccount}`, '_blank')
  }
  closeCustomerModal()
}

const tasks = ref([
  {
    id: 1,
    title: '首次入款',
    description: '存1,000送1,000，詳情以活動頁為準',
    link: '/user-center/deposit',
    icon: taskIcon1,
    task_count: 1,
    completed_count: 0,
    已完成: false,
  },
  {
    id: 2,
    title: '首次出款',
    description: '穩定出款即時提領',
    link: '/user-center/withdraw',
    icon: taskIcon2,
    task_count: 3,
    completed_count: 1,
    isCompleted: false,
  },
  {
    id: 3,
    title: '二次存款',
    description: '第二次存款',
    link: '/user-center/deposit',
    icon: taskIcon3,
    task_count: 30,
    completed_count: 0,
    isCompleted: false,
  },
  {
    id: 4,
    title: '三次存款',
    description: '第三次存款',
    link: '/user-center/deposit',
    icon: taskIcon1,
    task_count: 3,
    completed_count: 1,
    isCompleted: false,
  },
  {
    id: 5,
    title: '累計存款',
    description: '總存款額滿20,000',
    link: '/user-center/deposit',
    icon: taskIcon4,
    task_count: 20000,
    completed_count: 100,
    isCompleted: false,
  },
  {
    id: 6,
    title: '完成綁定',
    description: '完成實名認證',
    link: '/user-center/account',
    icon: taskIcon5,
    task_count: 0,
    completed_count: 1,
    isCompleted: false,
  },
  {
    id: 7,
    title: '加入客服',
    description: '提供註冊帳號給客服LINE&TG',
    task_count: 1,
    completed_count: 1,
    isCompleted: true,
    method: () => {
      showCustomerModal.value = true
    },
    icon: taskIcon6,
  },
])
</script>

<style scoped lang="scss">
.account-header {
  background: #263042;
  box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
  border-radius: 12px 0 0 0;
  border: 1px solid;
  border-image: linear-gradient(0deg, #2f4577, #9e9e9e) 1 1;
  height: 88px;
}

/* 客服彈窗樣式 */
.customer-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.customer-modal {
  background: linear-gradient(180deg, #263042 0%, #1a2332 100%);
  border-radius: 16px;
  padding: 32px;
  min-width: 320px;
  max-width: 90%;
  box-shadow: 0px 10px 30px rgba(0, 0, 0, 0.5);
  border: 1px solid #2f4577;
}

.customer-modal h3 {
  color: #dbb275;
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 24px;
  text-align: center;
}

.customer-options {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 24px;
}

.customer-option {
  background: rgba(219, 178, 117, 0.1);
  border: 1px solid #dbb275;
  border-radius: 8px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
}

.customer-option:hover {
  background: rgba(219, 178, 117, 0.2);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(219, 178, 117, 0.3);
}

.customer-option span {
  color: #dbb275;
  font-size: 18px;
  font-weight: 500;
}

.close-btn {
  width: 100%;
  background: transparent;
  border: 1px solid #dbb275;
  color: #dbb275;
  padding: 12px;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.close-btn:hover {
  background: rgba(219, 178, 117, 0.1);
}

/* 分隔線樣式 */
.wallet-border {
  width: 2px;
  height: 100px;
  background-image: url('/src/assets/images/wallet-border.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

/* 一鍵取回按鈕樣式 */
.recycle-btn {
  background-image: url('/src/assets/images/recycle-btn.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  width: 200px;
  height: 80px;
  border: none;
  color: white;
}


.taskWrap {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;


  .taskItem {
    width: calc((100% - 20px) / 3);
    flex-shrink: 0;
    max-height: 200px;
    min-width: 300px;
    background: #263042;
    box-shadow: 0px 5px 11px 0px rgba(4, 0, 0, 0.29);
    border-radius: 12px 0 0 0;
    border: 1px solid;
    border-image: linear-gradient(0deg, #2f4577, #9e9e9e) 1 1;
    padding: .5rem;
    display: flex;

    @media(max-width: 1400px) {
      width: calc((100% - 10px) / 2);
    }

    @media(max-width: 768px) {
      width: 95%;
    }

    .itemLeft {
      width: 40%;
      margin-right: .5rem;

      @media(max-width: 1400px) {
        width: 30%;
      }

      @media(max-width: 768px) {
        width: 30%;
      }

      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
    }

    .iteRight {
      flex: 1;
      position: relative;

      .top {
        display: flex;
        justify-content: space-between;

        .title {
          font-size: 1rem;
          font-weight: 600;
          color: white;
        }

        .progress {
          color: #ccc;

        }
      }

      .desc {
        color: #DBB275;
        font-size: 14px;
        margin-top: .5rem;
      }

      .button {
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid #DBB275;
        color: #DBB275;
        font-size: 1rem;
        padding: .2rem 1rem;
        max-width: 50%;
        border-radius: 20px;
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        margin: 0 auto;
      }

    }
  }

  @media(max-width: 768px) {
    justify-content: center;
  }

  .isCompleted {
    opacity: 0.5;

    .disabled {


      cursor: not-allowed; // 禁用光标
      pointer-events: none;
      border: 1px solid #666;
      color: #666;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1rem;
      padding: .2rem 1rem;
      max-width: 50%;
      border-radius: 20px;
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      margin: 0 auto;
    }
  }
}
</style>
