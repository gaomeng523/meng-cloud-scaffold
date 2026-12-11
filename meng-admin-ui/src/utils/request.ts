import axios, { type AxiosRequestConfig } from 'axios'
import { ElMessage } from 'element-plus'

export interface R<T = unknown> {
  code: number
  msg: string
  data: T
}

const TOKEN_KEY = 'meng_admin_token'

export function getToken(): string {
  return localStorage.getItem(TOKEN_KEY) || ''
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token)
}

export function removeToken(): void {
  localStorage.removeItem(TOKEN_KEY)
}

const service = axios.create({
  baseURL: '/api',
  timeout: 15000,
})

service.interceptors.request.use(
  (config) => {
    const token = getToken()
    if (token && !config.headers['Skip-Auth']) {
      config.headers.Authorization = `Bearer ${token}`
    }
    delete config.headers['Skip-Auth']
    return config
  },
  (error) => Promise.reject(error),
)

let isRedirecting401 = false

function handleUnauthorized(msg: string) {
  removeToken()
  if (!isRedirecting401) {
    isRedirecting401 = true
    ElMessage.error(msg || '登录状态已过期，请重新登录')
    setTimeout(() => {
      isRedirecting401 = false
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }, 300)
  }
}

service.interceptors.response.use(
  (response) => {
    const payload = response.data
    if (payload && typeof payload === 'object' && 'code' in payload) {
      const r = payload as R
      if (r.code === 200000) {
        return r.data as never
      }
      if (String(r.code).startsWith('401')) {
        handleUnauthorized(r.msg)
        return Promise.reject(new Error(r.msg))
      }
      ElMessage.error(r.msg || '操作失败')
      return Promise.reject(new Error(r.msg || '操作失败'))
    }
    return payload as never
  },
  (error) => {
    const status = error.response?.status
    const payload = error.response?.data as Partial<R> | undefined
    const msg = payload?.msg || error.message || '网络请求失败'
    if (status === 401 || (payload?.code && String(payload.code).startsWith('401'))) {
      handleUnauthorized(msg)
    } else {
      ElMessage.error(msg)
    }
    return Promise.reject(new Error(msg))
  },
)

export function request<T = unknown>(config: AxiosRequestConfig): Promise<T> {
  return service(config) as Promise<T>
}
