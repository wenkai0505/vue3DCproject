import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { useUserStore } from '../stores/user'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // {
    //   path: '/login',
    //   name: 'login',
    //   component: () => import('../views/LoginView.vue'),
    //   meta: { requiresAuth: false },
    // },
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { requiresAuth: false },
    },
    {
      path: '/mobile-user-center',
      name: 'mobile-user-center',
      component: () => import('../views/MobileUserCenterView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/user-center',
      name: 'user-center',
      component: () => import('../views/UserCenterView.vue'),
      meta: { requiresAuth: true },
      redirect: '/user-center/account',
      children: [
        {
          path: 'account',
          name: 'user-center-account',
          component: () => import('../views/AccountManagementView.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'notifications',
          name: 'user-center-notifications',
          component: () => import('../views/NotificationsView.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'transactions',
          name: 'user-center-transactions',
          component: () => import('../views/TransactionsView.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'wallet',
          name: 'user-center-wallet',
          component: () => import('../views/WalletView.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'game-records',
          name: 'user-center-game-records',
          component: () => import('../views/UserGameRecordsView.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'tasks',
          name: 'user-center-tasks',
          component: () => import('../views/TasksView.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'mall',
          name: 'user-center-mall',
          component: () => import('../views/MallView.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'withdraw',
          name: 'user-center-withdraw',
          component: () => import('../views/WithdrawView.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'deposit',
          name: 'user-center-deposit',
          component: () => import('../views/DepositView.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'vip-privileges',
          name: 'user-center-vip-privileges',
          component: () => import('../views/VipPrivilegesView.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'coupons',
          name: 'user-center-coupons',
          component: () => import('../views/CouponsView.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'activity/:id',
          name: 'user-center-activity-detail',
          component: () => import('../views/ActivityDetailView.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'activity-bonus-records',
          name: 'user-center-activity-bonus-records',
          component: () => import('../views/ActivityBonusRecordsView.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'referral',
          name: 'user-center-referral',
          component: () => import('../views/ReferralCenterView.vue'),
          meta: { requiresAuth: true },
        },
      ],
    },
    // {
    //   path: '/agent-level',
    //   name: 'agent-level',
    //   component: () => import('../views/AgentLevelView.vue'),
    //   meta: { requiresAuth: true },
    // },
    // {
    //   path: '/member-account',
    //   name: 'member-account',
    //   component: () => import('../views/MemberAccountView.vue'),
    //   meta: { requiresAuth: true },
    // },
    // {
    //   path: '/game-record',
    //   name: 'game-record',
    //   component: () => import('../views/GameRecordView.vue'),
    //   meta: { requiresAuth: true },
    // },
    // {
    //   path: '/split-report',
    //   name: 'split-report',
    //   component: () => import('../views/SplitReportView.vue'),
    //   meta: { requiresAuth: true },
    // },
    // {
    //   path: '/finance-report',
    //   name: 'finance-report',
    //   component: () => import('../views/FinanceReportView.vue'),
    //   meta: { requiresAuth: true },
    // },
    // {
    //   path: '/order-query',
    //   name: 'order-query',
    //   component: () => import('../views/OrderQueryView.vue'),
    //   meta: { requiresAuth: true },
    // },
    // {
    //   path: '/gws-login',
    //   name: 'gws-login',
    //   component: () => import('../views/GwsLoginView.vue'),
    //   meta: { requiresAuth: true },
    // },
    // {
    //   path: '/export-list',
    //   name: 'export-list',
    //   component: () => import('../views/ExportListView.vue'),
    //   meta: { requiresAuth: true },
    // },
    // {
    //   path: '/about',
    //   name: 'about',
    //   // route level code-splitting
    //   // this generates a separate chunk (About.[hash].js) for this route
    //   // which is lazy-loaded when the route is visited.
    //   component: () => import('../views/AboutView.vue'),
    //   meta: { requiresAuth: true },
    // },
    // {
    //   path: '/dashboard',
    //   name: 'dashboard',
    //   component: () => import('../views/DashboardView.vue'),
    //   meta: { requiresAuth: true },
    // },
    // {
    //   path: '/announcement',
    //   name: 'announcement',
    //   component: () => import('../views/AnnouncementView.vue'),
    //   meta: { requiresAuth: true },
    // },
    // {
    //   path: '/role',
    //   name: 'role',
    //   component: () => import('../views/RoleView.vue'),
    //   meta: {
    //     requiresAuth: true,
    //     title: '角色管理',
    //   },
    // },
    // {
    //   path: '/admin-account',
    //   name: 'admin-account',
    //   component: () => import('../views/AdminAccountView.vue'),
    //   meta: {
    //     requiresAuth: true,
    //     title: '管理員帳號',
    //   },
    // },
    // 為所有未匹配的路徑新增一個全局重定向
    {
      path: '/:pathMatch(.*)*',
      redirect: () => {
        // 重定向到首頁
        return '/'
      },
    },
  ],
})

// 全局路由守衛
router.beforeEach((to, from, next) => {
  // 檢查路由是否需要認證
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth !== false)

  // 如果需要認證但未登入，則重定向到首頁（因為首頁有登入彈窗）
  if (requiresAuth) {
    const userStore = useUserStore()
    if (!userStore.isLoggedIn) {
      next({ name: 'home' })
      return
    }
  }
  next()
})

export default router
