import CryptoJS from 'crypto-js'

// 与后端 AESUtil.KEYS 保持一致（16字节 AES-128-ECB）
const AES_KEY = CryptoJS.enc.Utf8.parse('12345678abcdefgh')

export function aesEncryptHex(plainText: string): string {
  if (!plainText) return ''
  const encrypted = CryptoJS.AES.encrypt(plainText, AES_KEY, {
    mode: CryptoJS.mode.ECB,
    padding: CryptoJS.pad.Pkcs7,
  })
  return encrypted.ciphertext.toString(CryptoJS.enc.Hex)
}
