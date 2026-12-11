import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getLoginInfo, loginByPassword, type SysUserLoginVO } from '@/api/admin'
import { aesEncryptHex } from '@/utils/aes'
import { getToken, removeToken, setToken } from '@/utils/request'

export const useUserStore = defineStore('user', () => {
  const token = ref<string>(getToken())
  const userInfo = ref<SysUserLoginVO | null>(null)

  async function login(phone: string, plainPassword: string) {
    const res = await loginByPassword({
      phone,
      password: aesEncryptHex(plainPassword),
    })
    token.value = res.accessToken
    setToken(res.accessToken)
    await fetchUserInfo()
  }

  async function fetchUserInfo() {
    if (!token.value) return null
    const info = await getLoginInfo()
    userInfo.value = info
    return info
  }

  function logout() {
    token.value = ''
    userInfo.value = null
    removeToken()
  }

  return { token, userInfo, login, fetchUserInfo, logout }
})
