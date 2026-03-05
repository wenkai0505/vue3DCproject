import { useUserStore } from '@/stores/user'
import axios from 'axios'
import router from '@/router'
import { push } from 'notivue'

// 使用 Notivue 的 toast 函數
const showToast = (desc: string, type: 'success' | 'warning' | 'error' = 'warning') => {
  switch (type) {
    case 'success':
      push.success(desc)
      break
    case 'error':
      push.error(desc)
      break
    case 'warning':
    default:
      push.warning(desc)
      break
  }
}

// 從環境變數讀取 API 基本 URL
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://admin-api.dcocos.top'

// 系統設定相關類型定義
export interface SystemSetting {
  name: string
  key_name: string
  key_value: string
  description: string
  is_show: string
}

export interface SystemSettingResponse {
  status: number
  desc: string
  data: SystemSetting[]
}

// 公告相關類型定義
export interface FrontendAnnouncement {
  id: number
  title: string
  category: number
  date_type: string
  start_time: string
  end_time: string
  content: string
  created_at: string
  admin_id: number
  admin_name: string
}

export interface FrontendAnnouncementResponse {
  status: number
  desc: string
  data: FrontendAnnouncement[]
}

// 第三方遊戲相關類型定義
export interface GameItem {
  Company: string
  CName: string
  GameID: string
  Sort: string
  is_favorite?: boolean // 新增：最愛遊戲標記
}

export interface GameProvider {
  game_code: string
  name: string
  games: GameItem[]
  is_favorite?: boolean // 新增：最愛遊戲標記
}

export interface GameMenu {
  S?: Record<string, GameProvider> // 電子遊戲
  C?: Record<string, GameProvider> // 真人遊戲
  B?: Record<string, GameProvider> // 體育
  L?: Record<string, GameProvider> // 彩票
  P?: Record<string, GameProvider> // 棋牌
  F?: Record<string, GameProvider> // 捕魚
  FAV?: Record<string, GameProvider> // 最愛遊戲
  H?: Record<string, GameProvider> // 熱門遊戲
}

export interface ThirdPartyGameResponse {
  status: number
  desc: string
  data: {
    gameMenu: GameMenu
  }
}

// 保留舊的介面以向後兼容
export interface ThirdPartyGame {
  id: number
  game_code: string
  name: string
  game_type: number
  login_enabled: number
  enabled: number
  transfer_enabled: number
  created_at: string
  updated_at: string
}

// 用戶資訊查詢相關類型定義
export interface UserFindData {
  uid: string
  account_name: string
  nick_name: string
  real_name: string
  phone_num: string
  gold: string
  gender: string
  vip_level: string
  direct_agent_id: string
  risk_level: string
  avatar_url: string | null
  line: string
  weixin: string | null
  id_card_number: string
  id_card_front_img_path: string
  id_card_back_img: string
  issue_site_id: string
  apply_code: string
  apply_yymmdd: string
  account_status: string
  birthday: string
  account_verify_status: string
  verify_completed_at: string | null
  phone_verify_status: string | null
  phone_verify_completed_at: string | null
  created_at: string
  updated_at: string
  register_time: string
  last_login_ip: string
  last_login_at: string
  is_test: string
  remark: string | null
  share_code: string | null
  ibon_store_id?: string | null
}

export interface UserFindResponse {
  status: number
  desc: string
  data: UserFindData
}

export interface IbonStoreItem {
  id: string
  store: string
  address: string
  city: string
}

export interface SearchIbonStoreResponse {
  status: number
  desc: string
  data: IbonStoreItem[]
}

// 用戶登入相關類型定義
export interface UserData {
  uid: number
  account_name: string
  nick_name: string
  phone_num: string
  gold: number | string
  gender: number
  vip_level: number
  risk_level: number
  avatar_url: string
  line: string
  weixin: string
  real_name: string
  id_card_number: string
  id_card_front_img_path: string
  id_card_back_img: string
  issue_site_id?: string
  apply_code?: string
  apply_yymmdd?: string
  account_status: number
  birthday: string
  account_verify_status: number
  verify_completed_at: string
  register_time: string
  last_login_ip: string
  last_login_at: string
  created_at: string
  updated_at: string
  is_test: number
  remark: string
  token: string
  share_code?: string
  ibon_store_id?: string | null
}

export interface LoginResponse {
  status: number
  desc: string
  data: UserData
}

export interface SendVerifyCodeResponse {
  status: number
  desc: string
  data?: unknown
}

export interface RegisterResponse {
  status: number
  desc: string
  data?: unknown
}

// 登入請求參數
export interface LoginRequest {
  account_name: string
  password: string
}

// 註冊請求參數
export interface RegisterRequest {
  account_name: string
  password: string
  confirm_password: string
  phone_num: string
  verify_code: string
  share_code?: string
}

export interface ReferralListItem {
  uid: number
  account_name: string
  level: number
  parent_uid: number
  parent_account_name: string
  hierarchy_label: string
  bet_amount: number
  deposit_amount: number
}

export interface UserReferredListData {
  total: number
  page: number
  limit: number
  pages: number
  list: ReferralListItem[]
}

export interface UserReferredListResponse {
  status: number
  desc: string
  data: UserReferredListData
}

// 創建 axios 實例
const frontendApi = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
})

// 添加請求攔截器
frontendApi.interceptors.request.use(
  (config) => {
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// 添加響應攔截器
frontendApi.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    return Promise.reject(error)
  },
)

// 添加請求攔截器
frontendApi.interceptors.request.use(
  (config) => {
    // 從 localStorage 獲取 token
    // config.headers['Content-Type'] = 'application/json'
    // config.headers['Accept'] = 'application/json'
    // config.headers['Allow-Control-Allow-Origin'] = '*'
    const token = useUserStore().token
    console.log(token, 'token')
    if (token) {
      // 添加到請求頭
      // config.headers['Authorization'] = `Bearer ${token}`

      // 添加到查詢參數
      if (config.params) {
        // 如果已有查詢參數，添加 token 到其中
        config.params.token = token
        console.log(config.params, 'config.params')
      } else {
        // 如果沒有查詢參數，創建一個包含 token 的參數對象
        config.params = { token }
      }
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// 添加響應攔截器
frontendApi.interceptors.response.use(
  (response) => {
    console.log('2x')
    console.log(response, 'response')
    if (response?.status === 9001 || response?.status === 9002 || response?.status === 100001) {
      // 未授權，顯示提示並清除用戶資料
      showToast('登入已過期，請重新登入', 'warning')

      // 清除 localStorage
      localStorage.removeItem('token')
      localStorage.removeItem('admin_id')
      localStorage.removeItem('account_name')
      localStorage.removeItem('role_id')
      // 注意：保留 share_code，因為它與用戶登入狀態無關

      // 清除 user store 狀態
      const userStore = useUserStore()
      userStore.clearUserData()

      // 重定向到首頁
      router.push('/')

      // 彈出登入畫面
      userStore.triggerAuthModal('login')
    }

    if (response?.status === 100810) {
      showToast('找不到遊戲 (RecordNotFound: game not found)', 'warning')
    }
    return response
  },
  (error) => {
    // console.log(error)
    // if (error.response && (error.response.status === 9001 || error.response.status === 9002)) {
    //   // 未授權，清除 token 並重定向到登入頁面
    //   localStorage.removeItem('token')
    //   localStorage.removeItem('admin_id')
    //   localStorage.removeItem('account_name')
    //   localStorage.removeItem('role_id')
    //   // 使用 router 而不是直接修改 window.location
    //   router.push('/login')
    // }
    return Promise.reject(error)
  },
)

// 獲取前端公告列表 (category=1)
export const getFrontendAnnouncements = (): Promise<FrontendAnnouncementResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'announcement_get',
    },
  })
}

// 獲取第三方遊戲列表
export const getThirdPartyGames = (isShowGame?: number): Promise<ThirdPartyGameResponse> => {
  const params: Record<string, string | number> = {
    request: 'third_game_get',
  }

  if (isShowGame !== undefined) {
    params.is_show_game = isShowGame
  }

  return frontendApi.get('/api.php', {
    params,
  })
}

// 用戶登入
export const userLogin = (loginData: LoginRequest): Promise<LoginResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'user_login',
      account_name: loginData.account_name,
      password: loginData.password,
    },
  })
}

// 獲取當前用戶資訊
export const getUserFind = (): Promise<UserFindResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'user_find',
    },
  })
}

export const searchIbonStore = (options: { keyword?: string; id?: string }): Promise<SearchIbonStoreResponse> => {
  const params: Record<string, string> = {
    request: 'search_ibon_store',
  }

  if (options.keyword) {
    params.keyword = options.keyword
  }
  if (options.id) {
    params.id = options.id
  }

  return frontendApi.get('/api.php', {
    params,
  })
}

export const getUserReferredList = (
  page: number,
  limit: number,
): Promise<UserReferredListResponse> => {
  const params = {
    request: 'user_referred_list',
    page,
    limit,
  }

  return frontendApi.get('/api.php', {
    params,
  })
}

// 發送手機驗證碼
export const sendVerifyCode = (
  phoneNum: string,
  type: string = 'register',
): Promise<SendVerifyCodeResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'send_verify_code',
      phone_num: phoneNum,
      type: type,
    },
  })
}

// 用戶註冊
export const userRegister = (registerData: RegisterRequest): Promise<RegisterResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'user_register',
      account_name: registerData.account_name,
      password: registerData.password,
      confirm_password: registerData.confirm_password,
      phone_num: registerData.phone_num,
      verify_code: registerData.verify_code,
      share_code: registerData.share_code || '',
    },
  })
}

// 進入遊戲相關類型定義
export interface LoginThirdGameResponse {
  status: number
  desc: string
  data: {
    game_url: string
  }
}

// 進入第三方遊戲
export const userLoginThirdGame = (
  company: string,
  GameID?: string,
  device_type?: 'pc' | 'mobile',
): Promise<LoginThirdGameResponse> => {
  const params: Record<string, string> = {
    request: 'user_login_third_game',
    company,
  }

  if (GameID) {
    params.GameID = GameID
  }

  if (device_type) {
    params.device_type = device_type
  }

  return frontendApi.get('/api.php', {
    params,
  })
}

// 獲取三方平台餘額相關類型定義
export interface PlayerThirdGameInfo {
  uid: string
  balance: number
  status: string
  raw_response?: {
    code: number
    msg?: {
      currency?: string
      amount?: string
    }
  }
}

export interface PlayerThirdGameResponse {
  status: number
  desc: string
  data: {
    player_info: PlayerThirdGameInfo
  }
}

// 轉點相關類型定義
export interface TransferResponse {
  status: number
  desc: string
  data?: any // eslint-disable-line @typescript-eslint/no-explicit-any
}

// 獲取第三方遊戲玩家資訊
export const getUserPlayerThirdGame = (company: string): Promise<PlayerThirdGameResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'user_get_player_third_game',
      company: company,
    },
  })
}

// 增加或減少三方遊戲餘額
export const userIncBalanceThirdGame = (
  company: string,
  amount: number,
): Promise<TransferResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'user_incbalance_third_game',
      company: company,
      amount: amount,
    },
  })
}

export const userDecBalanceThirdGame = (
  company: string,
  amount: number,
): Promise<TransferResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'user_decbalance_third_game',
      company: company,
      amount: amount,
    },
  })
}

// 圖片上傳相關類型定義
export interface UploadResponse {
  data: {
    status: number
    url?: string
    desc?: string
  }
}

// 用戶認證申請相關類型定義
export interface UserVerificationRequest {
  real_name: string
  nick_name: string
  line?: string
  phone_num: string
  id_card_front_img_path: string
  id_card_back_img: string
  id_card_number: string
  birthday: string
  withdraw_password: string
  password: string
  issue_site_id: string
  apply_code: number
  apply_yymmdd: string
  ibon_store: string
}

export interface UserVerificationResponse {
  status: number
  desc: string
  data: null
}

// 圖片上傳
export const uploadImage = (file: File): Promise<UploadResponse> => {
  const formData = new FormData()
  formData.append('file', file)

  return axios.post(API_BASE_URL + '/oss/oss_upload.php', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    timeout: 30000, // 30秒超時
  })
}

// 用戶申請認證
export const userVerification = (
  verificationData: UserVerificationRequest,
): Promise<UserVerificationResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'user_verification',
      real_name: verificationData.real_name,
      nick_name: verificationData.nick_name,
      line: verificationData.line || '',
      phone_num: verificationData.phone_num,
      id_card_front_img_path: verificationData.id_card_front_img_path,
      id_card_back_img: verificationData.id_card_back_img,
      id_card_number: verificationData.id_card_number,
      birthday: verificationData.birthday,
      withdraw_password: verificationData.withdraw_password,
      password: verificationData.password,
      issue_site_id: verificationData.issue_site_id,
      apply_code: verificationData.apply_code,
      apply_yymmdd: verificationData.apply_yymmdd,
      ibon_store: verificationData.ibon_store,
    },
  })
}

// 遊戲記錄相關類型定義
export interface GameRecord {
  id: number
  game_name: string
  platform_name: string
  play_point: number
  oplay_point: number
  result_point: number
  active_point: number
  sa_status: string
  tran_no: string
  currency: string
  create_date: string
}

export interface GameRecordListResponse {
  status: number
  desc: string
  data: {
    total: number
    page: number
    limit: number
    list: GameRecord[]
  }
}

// 獲取第三方遊戲記錄
export const getUserThirdGameLog = (
  page: number = 1,
  limit: number = 20,
  start_date?: string,
  end_date?: string,
  company?: string,
): Promise<GameRecordListResponse> => {
  const params: Record<string, string | number> = {
    request: 'user_get_third_game_log',
    page,
    limit,
  }

  if (start_date) {
    params.start_date = start_date
  }
  if (end_date) {
    params.end_date = end_date
  }
  if (company) {
    params.company = company
  }

  return frontendApi.get('/api.php', {
    params,
  })
}

// 最愛遊戲管理相關類型定義
export interface FavoriteGameRequest {
  action: 'add' | 'remove'
  company: string
  game_id?: string
}

export interface FavoriteGameResponse {
  status: number
  desc: string
  data?: unknown
}

// 最愛遊戲管理
export const userFavoriteThirdGameManage = (
  action: 'add' | 'remove',
  company: string,
  game_id?: string,
): Promise<FavoriteGameResponse> => {
  const params: Record<string, string> = {
    request: 'user_favorite_third_game_manage',
    action,
    company,
  }

  if (game_id) {
    params.game_id = game_id
  } else {
    params.game_id = 'entrance'
  }

  return frontendApi.get('/api.php', {
    params,
  })
}

// USDT充值訂單相關類型定義
export interface CreateUsdtRechargeOrderRequest {
  amount: number // 充值金額（除1000才是元）
  usdt_wallet_address?: string // USDT錢包地址（非必填）
  order_no?: string // 訂單編號（非必填）
}

export interface CreateUsdtRechargeOrderResponse {
  status: number
  desc: string
  data: {
    order_id: number
    order_no: string
    amount: number
    usdt_wallet_address?: string
  }
}

// 魔力紅充值訂單相關類型定義
export interface CreateMagicRedRechargeOrderRequest {
  amount: number // 充值金額（毫為單位）
}

export interface CreateMagicRedRechargeOrderResponse {
  status: number
  desc: string
  data: {
    id: number
    order_no: string
    payment_method: number
    amount: number
    status: string
    created_at: string
    third_mapping_url: string
    trade_no: string
  }
}

// 建立USDT充值訂單
export const createUsdtRechargeOrder = (
  orderData: CreateUsdtRechargeOrderRequest,
): Promise<CreateUsdtRechargeOrderResponse> => {
  const params: Record<string, string | number> = {
    request: 'recharge_order_create_with_usdt',
    amount: orderData.amount,
  }

  if (orderData.usdt_wallet_address) {
    params.usdt_wallet_address = orderData.usdt_wallet_address
  }

  if (orderData.order_no) {
    params.order_no = orderData.order_no
  }

  return frontendApi.get('/api.php', {
    params,
  })
}

// 建立魔力紅充值訂單
export const createMagicRedRechargeOrder = (
  orderData: CreateMagicRedRechargeOrderRequest,
): Promise<CreateMagicRedRechargeOrderResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'recharge_order_create_with_magic_red',
      amount: orderData.amount,
    },
  })
}

// 建立TF21PAY充值訂單相關類型定義
export interface CreateTf21payRechargeOrderRequest {
  amount: number // 充值金額（毫為單位）
  transaction_type: number // 交易類型 (1=一般轉帳, 3=超商CVS, 4=信用卡, 5=加密貨幣, 6=二維碼, 7=虛擬ATM)
}

export interface CreateTf21payRechargeOrderResponse {
  status: number
  desc: string
  data: {
    id: number
    order_no: string
    payment_method: number
    amount: number
    status: string
    transaction_type: number
    created_at: string
    third_mapping_url: string
    trade_no: string
    extra?: {
      // 銀行轉帳用
      bank_number?: string
      bank_name?: string
      account_name?: string
      account_number?: string
      // 超商CVS用
      ibon_code?: string
      short_url?: string
      bill_amount?: number
    }
  }
}

// 建立TF21PAY充值訂單
export const createTf21payRechargeOrder = (
  orderData: CreateTf21payRechargeOrderRequest,
): Promise<CreateTf21payRechargeOrderResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'recharge_order_create_with_tf21pay',
      amount: orderData.amount,
      transaction_type: orderData.transaction_type,
    },
  })
}

// 取消TF21PAY充值訂單相關類型定義
export interface CancelTf21payRechargeOrderResponse {
  status: number
  desc: string
  data: null
}

// 取消TF21PAY充值訂單
export const cancelTf21payRechargeOrder = (
  orderId: number,
): Promise<CancelTf21payRechargeOrderResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'recharge_order_cancel_with_tf21pay',
      order_id: orderId,
    },
  })
}

// 獲取用戶充值訂單列表相關類型定義
export interface RechargeOrder {
  id: number
  order_no: string
  amount: number
  payment_method: string
  status: 'pending' | 'paid' | 'failed'
  usdt_wallet_address?: string
  remark_by_user?: string
  third_mapping_url?: string // 明細網址（可選）
  created_at: string
  updated_at: string
}

export interface GetRechargeOrderRequest {
  page?: number // 頁碼（默認1）
  limit?: number // 每頁數量（默認10）
  status?: 'pending' | 'paid' | 'failed' // 訂單狀態（可選）
}

export interface GetRechargeOrderResponse {
  status: number
  desc: string
  data: {
    total: number
    page: number
    limit: number
    total_pages: number
    orders: RechargeOrder[]
  }
}

// 獲取用戶充值訂單列表
export const getRechargeOrder = (
  params: GetRechargeOrderRequest = {},
): Promise<GetRechargeOrderResponse> => {
  const queryParams: Record<string, string | number> = {
    request: 'recharge_order_get',
    page: params.page || 1,
    limit: params.limit || 10,
  }

  if (params.status) {
    queryParams.status = params.status
  }

  return frontendApi.get('/api.php', {
    params: queryParams,
  })
}

// 取消USDT充值訂單相關類型定義
export interface CancelUsdtRechargeOrderRequest {
  order_id: number // 訂單ID
}

export interface CancelUsdtRechargeOrderResponse {
  status: number
  desc: string
  data: {
    order_id: number
    amount: number
    canceled_at: string
  }
}

// 取消USDT充值訂單
export const cancelUsdtRechargeOrder = (
  orderId: number,
): Promise<CancelUsdtRechargeOrderResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'recharge_order_cancel_with_usdt',
      order_id: orderId,
    },
  })
}

// 取消魔力紅充值訂單響應類型
export interface CancelMagicRedRechargeOrderResponse {
  status: number
  desc: string
  data: {
    order_id: number
    amount: number
    canceled_at: string
  }
}

// 取消魔力紅充值訂單
export const cancelMagicRedRechargeOrder = (
  orderId: number,
): Promise<CancelMagicRedRechargeOrderResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'recharge_order_cancel_with_magic_red',
      order_id: orderId,
    },
  })
}

// 取消提領訂單響應類型
export interface CancelWithdrawOrderResponse {
  status: number
  desc: string
  data: {
    withdraw_order_id: number
    amount: number
    canceled_at: string
  }
}

// 取消提領訂單
export const cancelWithdrawOrder = (
  withdrawOrderId: number,
): Promise<CancelWithdrawOrderResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'withdraw_order_cancel',
      withdraw_order_id: withdrawOrderId,
    },
  })
}

// 獲取用戶提領訂單列表相關類型定義
export interface WithdrawOrder {
  id: number
  order_number: string
  amount: number // 申請金額（毫）
  actual_amount: number // 實際到帳金額（毫）
  returned_amount: number // 退回金額（毫）
  third_mapping_url?: string // 媒合頁面URL（可選）
  withdraw_method: number
  status: 'pending' | 'paid' | 'failed' | 'locked'
  user_bank_account_username?: string
  user_bank_account_card_number?: string
  user_usdt_wallet_address?: string
  remark_by_user?: string
  remark_by_system?: string
  created_time: string
  verified_time?: string | null
}

export interface GetWithdrawOrderRequest {
  page?: number // 頁碼（默認1）
  limit?: number // 每頁數量（默認10）
  status?: 'pending' | 'paid' | 'failed' | 'locked' // 訂單狀態（可選）
  withdraw_method?: number // 提領方式（可選）
}

export interface GetWithdrawOrderResponse {
  status: number
  desc: string
  data: {
    total: number
    page: number
    limit: number
    total_pages: number
    orders: WithdrawOrder[]
  }
}

// 獲取用戶提領訂單列表
export const getWithdrawOrder = (
  params: GetWithdrawOrderRequest = {},
): Promise<GetWithdrawOrderResponse> => {
  const queryParams: Record<string, string | number> = {
    request: 'withdraw_order_get',
    page: params.page || 1,
    limit: params.limit || 10,
  }

  if (params.status) {
    queryParams.status = params.status
  }

  if (params.withdraw_method) {
    queryParams.withdraw_method = params.withdraw_method
  }

  return frontendApi.get('/api.php', {
    params: queryParams,
  })
}

// 銀行代碼相關類型定義
export interface BankBranch {
  branch_code: string
  branch_name: string
}

export interface BankCode {
  bank_code: string
  name: string
  branches: Record<string, BankBranch>
}

export interface BankCodeResponse {
  status: number
  desc: string
  data: Record<string, BankCode>
}

// 銀行帳戶相關類型定義
export interface BankAccountCreateRequest {
  bank_name: string // 銀行名稱
  bank_code: string // 銀行代碼
  branch_name: string
  branch_code: string // 分行代碼
  account_number: string // 銀行帳號
  account_name: string // 戶名
  bank_account_img_path: string // 銀行戶頭照片路徑
}

export interface BankAccountCreateResponse {
  status: number
  desc: string
  data: {
    id: number
    bank_name: string
    branch_name: string
    account_number: string
    account_name: string
    bank_account_img_path: string
    status: string
    requested_at: string
    created_at: string
  }
}

// 銀行帳戶資料類型定義
export interface BankAccountData {
  id: number | string
  bank_name: string
  branch_name: string
  branch_code?: string
  account_number: string
  account_name: string
  bank_account_img_path: string
  status: string
  verify_status: number | string
  requested_at: string
  verified_at: string | null
  created_at: string
  updated_at: string
}

export interface BankAccountListResponse {
  status: number
  desc: string
  data: BankAccountData[]
}

// 獲取銀行代碼列表
export const getBankCodeList = async (): Promise<BankCodeResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'bank_code_get',
    },
  })
}

// 創建銀行帳戶申請
export const createBankAccount = (
  bankData: BankAccountCreateRequest,
): Promise<BankAccountCreateResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'user_bank_account_create',
      ...bankData,
    },
  })
}

// 獲取用戶銀行帳戶列表
export const getBankAccountList = (): Promise<BankAccountListResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'user_bank_account_get',
    },
  })
}

// USDT 錢包相關類型定義
export interface UsdtWalletCreateRequest {
  usdt_address: string // USDT錢包地址
  protocol: 'ERC20' | 'TRC20' // 鏈協議類型
  wallet_name: string // 錢包名稱
}

export interface UsdtWalletCreateResponse {
  status: number
  desc: string
  data: {
    id: number
    usdt_address: string
    protocol: string
    wallet_name: string
    status: string
    requested_at: string
    created_at: string
  }
}

export interface UsdtWalletData {
  id: number | string
  usdt_address: string
  protocol: string
  wallet_name: string
  status: string
  verify_status: number | string
  requested_at: string
  verified_at: string | null
  created_at: string
  updated_at: string
}

export interface UsdtWalletListResponse {
  status: number
  desc: string
  data: UsdtWalletData[]
}

// 創建 USDT 錢包申請
export const createUsdtWallet = (
  walletData: UsdtWalletCreateRequest,
): Promise<UsdtWalletCreateResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'user_usdt_wallet_create',
      ...walletData,
    },
  })
}

// 獲取用戶 USDT 錢包列表
export const getUsdtWalletList = (): Promise<UsdtWalletListResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'user_usdt_wallet_get',
    },
  })
}

// 創建提領訂單相關類型定義
export interface CreateWithdrawOrderRequest {
  amount: number // 提領金額（乘以1000倍，即50000代表50元）
  withdraw_method: number // 提領方式：1=銀行帳戶, 6=USDT
  withdraw_account_id: number // 綁定帳戶ID（銀行帳戶ID或USDT錢包ID）
}

export interface CreateWithdrawOrderResponse {
  status: number
  desc: string
  data: {
    order_id: number
    order_number: string
    amount: number
    withdraw_method: number
    status: string
    third_mapping_url?: string // 提領明細網址（可選）
  }
}

// 創建提領訂單
export const createWithdrawOrder = (
  orderData: CreateWithdrawOrderRequest,
): Promise<CreateWithdrawOrderResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'withdraw_order_create',
      amount: orderData.amount,
      withdraw_method: orderData.withdraw_method,
      withdraw_account_id: orderData.withdraw_account_id,
    },
  })
}

// 獲取系統設定
export const getSystemSetting = (): Promise<SystemSettingResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'system_setting_get',
    },
  })
}

// 修改密碼相關類型定義
export interface UpdatePasswordRequest {
  password_type: 'password' | 'withdraw_password' // 密碼類型：password（登錄密碼）或 withdraw_password（提領密碼）
  old_password: string // 舊密碼
  new_password: string // 新密碼
  confirm_password: string // 確認新密碼
}

export interface UpdatePasswordResponse {
  status: number
  desc: string
  data?: unknown
}

// 修改密碼
export const updatePassword = (
  passwordData: UpdatePasswordRequest,
): Promise<UpdatePasswordResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'user_update_pwd',
      password_type: passwordData.password_type,
      old_password: passwordData.old_password,
      new_password: passwordData.new_password,
      confirm_password: passwordData.confirm_password,
    },
  })
}

// 網站橫幅相關類型定義
export interface SiteBanner {
  id: number
  title: string
  img_url: string
  link_url: string
  target: string
  description: string
  sort: number
  status: number | string
  created_at: string
  updated_at: string
}

export interface SiteBannerResponse {
  status: number
  message: string
  data: SiteBanner[]
}

// 獲取網站橫幅列表
export const getSiteBanners = (): Promise<SiteBannerResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'site_banner_get',
    },
  })
}

export type ActivityCampaignCycleType = 'daily' | 'weekly' | 'monthly' | ''

export interface ActivityCampaign {
  id: number
  title: string
  picture_pc?: string | null
  picture_mobile?: string | null
  content?: string | null
  enabled: number
  top: number
  sort_index: number
  cycle_type: ActivityCampaignCycleType
}

export interface ActivityCampaignListResponse {
  status: number
  desc: string
  data: ActivityCampaign[]
}

export const getActivityCampaignList = (): Promise<ActivityCampaignListResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'activity_campaign_list',
    },
  })
}

export interface ActivityCampaignDetailResponse {
  status: number
  desc: string
  data: ActivityCampaign
}

export const getActivityCampaignDetail = (
  id: number,
): Promise<ActivityCampaignDetailResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'activity_campaign_detail',
      id,
    },
  })
}

// 活動獎金申請相關類型定義
export interface ActivityBonusRequestPayload {
  activity_id: number
  user_remark?: string
  image_urls?: string
}

export interface ActivityBonusRequestResponse {
  status: number
  desc: string
  data: {
    id: number
    activity_id: number
    uid: number
    status: number
    status_text: string
    user_remark: string
    activity_title: string
    requested_at: string
  }
}

export interface ActivityBonusListItem {
  id: number
  activity_id: number
  status: number
  status_text: string
  user_remark: string
  image_urls: string
  grant_amount: number
  requested_at: string
  verified_at: string | null
  activity_title: string
  picture_pc: string | null
  picture_mobile: string | null
  created_at: string
}

export interface ActivityBonusListResponse {
  status: number
  desc: string
  data: {
    total: number
    page: number
    limit: number
    list: ActivityBonusListItem[]
  }
}

// 提交活動獎金申請
export const submitActivityBonusRequest = (
  payload: ActivityBonusRequestPayload,
): Promise<ActivityBonusRequestResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'activity_bonus_request',
      activity_id: payload.activity_id,
      user_remark: payload.user_remark || '',
      image_urls: payload.image_urls || '',
    },
  })
}

// 獲取用戶活動獎金申請記錄
export const getActivityBonusList = (
  page: number = 1,
  limit: number = 10,
  status?: number,
): Promise<ActivityBonusListResponse> => {
  const params: Record<string, string | number> = {
    request: 'activity_bonus_list',
    page,
    limit,
  }
  if (status) {
    params.status = status
  }
  return frontendApi.get('/api.php', {
    params,
  })
}

// VIP等級配置相關類型定義
export interface VipLevelConfig {
  id: number
  vip_level: number
  title: string
  deposit_requirement: number
  turnover_requirement: number
  upgrade_bonus: number
  birthday_bonus: number
  vip_extra_rebate_slot: number
  vip_extra_rebate_live: number
  vip_extra_rebate_sport: number
  vip_extra_rebate_lottery: number
  vip_extra_rebate_chess: number
  created_at: string
  updated_at: string
}

export interface VipLevelConfigResponse {
  status: number
  message: string
  data: VipLevelConfig[]
}

// 獲取VIP等級配置
export const getVipLevelConfig = (): Promise<VipLevelConfigResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'vip_level_config_get',
    },
  })
}

// VIP升級相關類型定義
export interface VipUpgradeResponse {
  status: number
  message: string
  desc?: string
  data: {
    uid: number
    account_name: string
    old_vip_level: number
    new_vip_level: number
    vip_level_name: string
    total_recharge_amount: number
    total_bet_amount: number
    upgrade_bonus: number
    current_gold: number
    can_upgrade_further: boolean
  }
}

// VIP升級
export const userVipUpdate = (): Promise<VipUpgradeResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'user_vip_update',
    },
  })
}

// 金幣紀錄相關類型定義
// 金幣類型相關類型定義
export interface GoldTypeItem {
  id: number
  category_id: number
  type_name: string // 類型名稱
  display_name: string // 顯示名稱
  type_id: number // 類型 ID
  water_multiple: number
  direction: number
  direction_text: string
  create_time: string
  update_time: string
}

export interface GetGoldTypesResponse {
  status: number
  message: string
  data: {
    total: number
    list: GoldTypeItem[]
  }
}

export interface GoldLogItem {
  id: number
  type_name: string // 類型名稱
  gold: number // 金幣變動量
  before_gold: number // 變動前金幣
  after_gold: number // 變動後金幣
  note?: string // 備注
  created_at: string // 建立日期
}

export interface GetGoldLogRequest {
  page?: number // 頁碼（默認1）
  limit?: number // 每頁數量（默認10）
  start_date?: string // 開始日期（最多可查詢三個月前的記錄，預設為一個月前的00:00:00）
  end_date?: string // 結束日期（不能超過今天，預設為今天的23:59:59）
  type_id?: number // 金幣類型 ID（可選，不傳代表全部）
}

export interface GetGoldLogResponse {
  status: number
  message: string
  data: {
    total: number
    page: number
    limit: number
    list: GoldLogItem[]
  }
}

// 獲取金幣類型列表
export const getGoldTypes = (): Promise<GetGoldTypesResponse> => {
  return frontendApi.get('/api.php', {
    params: {
      request: 'gold_type_get',
    },
  })
}

// 獲取用戶金幣紀錄
export const getUserGoldLog = (params: GetGoldLogRequest = {}): Promise<GetGoldLogResponse> => {
  const queryParams: Record<string, string | number> = {
    request: 'user_get_gold_log',
    page: params.page || 1,
    limit: params.limit || 10,
  }

  if (params.start_date) {
    queryParams.start_date = params.start_date
  }

  if (params.end_date) {
    queryParams.end_date = params.end_date
  }

  if (params.type_id) {
    queryParams.type_id = params.type_id
  }

  return frontendApi.get('/api.php', {
    params: queryParams,
  })
}

export default frontendApi
