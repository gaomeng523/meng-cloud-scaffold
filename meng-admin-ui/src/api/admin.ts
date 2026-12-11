import { request } from '@/utils/request'

export interface TokenVO {
  accessToken: string
  expires: number
}

export interface SysUserLoginVO {
  userId: number
  userName: string
  userFrom: string
  loginTime: number
  expireTime: number
  nickName: string
  identity: string
  status: string
}

export interface SysUserVo {
  userId: number
  identity: string
  phoneNumber: string
  nickName: string
  status: string
  remark: string
}

export interface SysUserDTO {
  userId?: number
  identity: string
  phoneNumber: string
  password?: string
  nickName: string
  status: string
  remark?: string
}

export interface AppUserVo {
  userId: number
  nickName: string
  phoneNumber: string
  openId: string
  avatar: string
}

export interface BasePageVO<T> {
  totals: number
  totalPages: number
  list: T[]
}

export interface ArgumentVO {
  id: number
  name: string
  configKey: string
  value: string
  remark: string
}

export interface DictionaryTypeVO {
  id: number
  typeKey: string
  value: string
  remark: string
  status: number
}

export interface DictionaryDataVo {
  id: number
  typeKey: string
  dataKey: string
  value: string
  remark: string
  sort: number
  status: number
}

export interface RegionVO {
  id: number
  name: string
  fullName: string
  parentId: number
  pinyin: string
  level: number
  longitude: number
  latitude: number
}

export function loginByPassword(data: { phone: string; password: string }) {
  return request<TokenVO>({
    url: '/admin/sys_user/login/password',
    method: 'post',
    data,
    headers: { 'Skip-Auth': 'true' },
  })
}

export function getLoginInfo() {
  return request<SysUserLoginVO>({
    url: '/admin/sys_user/login_info/get',
    method: 'get',
  })
}

export function getSysUserList(data: { userId?: number; phoneNumber?: string; status?: string }) {
  return request<SysUserVo[]>({
    url: '/admin/sys_user/list',
    method: 'post',
    data,
  })
}

export function addOrEditSysUser(data: SysUserDTO) {
  return request<number>({
    url: '/admin/sys_user/add_edit',
    method: 'post',
    data,
  })
}

export function getAppUserList(data: {
  pageNo: number
  pageSize: number
  userId?: number
  phoneNumber?: string
  nickName?: string
}) {
  return request<BasePageVO<AppUserVo>>({
    url: '/admin/app_user/list/search',
    method: 'post',
    data,
  })
}

export function getArgumentList(params: {
  pageNo: number
  pageSize: number
  name?: string
  configKey?: string
}) {
  return request<BasePageVO<ArgumentVO>>({
    url: '/admin/argument/list',
    method: 'get',
    params,
  })
}

export function addArgument(data: { configKey: string; name: string; value: string; remark?: string }) {
  return request<number>({
    url: '/admin/argument/add',
    method: 'post',
    data,
  })
}

export function editArgument(data: { configKey: string; name: string; value: string; remark?: string }) {
  return request<number>({
    url: '/admin/argument/edit',
    method: 'post',
    data,
  })
}

export function getDictTypeList(params: {
  pageNo: number
  pageSize: number
  typeKey?: string
  value?: string
}) {
  return request<BasePageVO<DictionaryTypeVO>>({
    url: '/admin/dictionary_type/list',
    method: 'get',
    params,
  })
}

export function addDictType(data: { typeKey: string; value: string; remark?: string }) {
  return request<number>({
    url: '/admin/dictionary_type/add',
    method: 'post',
    data,
  })
}

export function editDictType(data: { typeKey: string; value: string; remark?: string }) {
  return request<number>({
    url: '/admin/dictionary_type/edit',
    method: 'post',
    data,
  })
}

export function getDictDataList(params: {
  pageNo: number
  pageSize: number
  typeKey: string
  value?: string
}) {
  return request<BasePageVO<DictionaryDataVo>>({
    url: '/admin/dictionary_data/list',
    method: 'get',
    params,
  })
}

export function addDictData(data: {
  typeKey: string
  dataKey: string
  value: string
  sort?: number
  remark?: string
}) {
  return request<number>({
    url: '/admin/dictionary_data/add',
    method: 'post',
    data,
  })
}

export function editDictData(data: {
  typeKey: string
  dataKey: string
  value: string
  sort?: number
  remark?: string
}) {
  return request<number>({
    url: '/admin/dictionary_data/edit',
    method: 'post',
    data,
  })
}

export function getHotCityList() {
  return request<RegionVO[]>({
    url: '/admin/map/city_hot_list',
    method: 'get',
  })
}

export function getCityPinyinList() {
  return request<Record<string, RegionVO[]>>({
    url: '/admin/map/city_pinyin_list',
    method: 'get',
  })
}

export function getRegionChildren(parentId: number) {
  return request<RegionVO[]>({
    url: '/admin/map/region_children_list',
    method: 'get',
    params: { parentId },
  })
}
