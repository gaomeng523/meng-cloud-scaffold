import { request } from '@/utils/request'

export function testResult(id: number) {
  return request<{ name: string; age: number }>({
    url: '/mstemplate/test/result',
    method: 'get',
    params: { id },
    headers: { 'Skip-Auth': 'true' },
  })
}

export function testRedisAdd() {
  return request<void>({
    url: '/mstemplate/test/redis/add',
    method: 'post',
    headers: { 'Skip-Auth': 'true' },
  })
}

export function testRedisGet() {
  return request<void>({
    url: '/mstemplate/test/redis/get',
    method: 'get',
    headers: { 'Skip-Auth': 'true' },
  })
}

export function testCacheCloth(proId: number) {
  return request<number>({
    url: '/mstemplate/test/cache/cloth/get',
    method: 'get',
    params: { proId },
    headers: { 'Skip-Auth': 'true' },
  })
}

export function testRabbitSend() {
  return request<void>({
    url: '/mstemplate/test/rabbit/send',
    method: 'post',
    headers: { 'Skip-Auth': 'true' },
  })
}

export function testThreadInfo() {
  return request<void>({
    url: '/mstemplate/test/thread/info',
    method: 'get',
    headers: { 'Skip-Auth': 'true' },
  })
}

export function testRedissonDelStock() {
  return request<string>({
    url: '/mstemplate/test/redisson/delStock',
    method: 'post',
    headers: { 'Skip-Auth': 'true' },
  })
}
