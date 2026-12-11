import { request } from '@/utils/request'
import type { TokenVO } from './admin'

export interface PortalUserVo {
  userId: number
  nickName: string
  phoneNumber: string
  avatar: string
}

export function sendPortalCode(phone: string) {
  return request<string>({
    url: '/portal/user/send_code',
    method: 'get',
    params: { phone },
    headers: { 'Skip-Auth': 'true' },
  })
}

export function loginPortalByCode(data: { phone: string; code: string }) {
  return request<TokenVO>({
    url: '/portal/user/login/code',
    method: 'post',
    data,
    headers: { 'Skip-Auth': 'true' },
  })
}

export function getPortalLoginInfo(portalToken: string) {
  return request<PortalUserVo>({
    url: '/portal/user/login_info/get',
    method: 'get',
    headers: {
      'Skip-Auth': 'true',
      Authorization: `Bearer ${portalToken}`,
    },
  })
}

export function logoutPortal(portalToken: string) {
  return request<void>({
    url: '/portal/user/logout',
    method: 'delete',
    headers: {
      'Skip-Auth': 'true',
      Authorization: `Bearer ${portalToken}`,
    },
  })
}
