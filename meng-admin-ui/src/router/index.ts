import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { getToken } from '@/utils/request'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/LoginView.vue'),
    meta: { title: '登录' },
  },
  {
    path: '/',
    component: () => import('@/layout/MainLayout.vue'),
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/DashboardView.vue'),
        meta: { title: '控制台概览' },
      },
      {
        path: 'system/sys-user',
        name: 'SysUser',
        component: () => import('@/views/system/SysUserView.vue'),
        meta: { title: 'B端管理员管理' },
      },
      {
        path: 'system/app-user',
        name: 'AppUser',
        component: () => import('@/views/system/AppUserView.vue'),
        meta: { title: 'C端用户列表' },
      },
      {
        path: 'config/argument',
        name: 'Argument',
        component: () => import('@/views/config/ArgumentView.vue'),
        meta: { title: '系统参数管理' },
      },
      {
        path: 'config/dictionary',
        name: 'Dictionary',
        component: () => import('@/views/config/DictionaryView.vue'),
        meta: { title: '数据字典管理' },
      },
      {
        path: 'map/region',
        name: 'Region',
        component: () => import('@/views/map/RegionView.vue'),
        meta: { title: '城市区划浏览器' },
      },
      {
        path: 'lab',
        name: 'Lab',
        component: () => import('@/views/LabView.vue'),
        meta: { title: '组件实验室' },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach(async (to, _from, next) => {
  document.title = `${to.meta.title ? `${to.meta.title} - ` : ''}Meng Cloud 控制台`
  const token = getToken()
  if (to.path === '/login') {
    if (token) {
      next('/dashboard')
    } else {
      next()
    }
    return
  }

  if (!token) {
    next('/login')
    return
  }

  const userStore = useUserStore()
  if (!userStore.userInfo) {
    try {
      await userStore.fetchUserInfo()
    } catch {
      userStore.logout()
      next('/login')
      return
    }
  }
  next()
})

export default router
