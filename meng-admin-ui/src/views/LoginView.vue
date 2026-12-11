<script setup lang="ts">
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { aesEncryptHex } from '@/utils/aes'

const router = useRouter()
const userStore = useUserStore()
const formRef = ref<FormInstance>()
const loading = ref(false)

const form = reactive({
  phone: '18888888888',
  password: '',
})

const encryptedPreview = computed(() => aesEncryptHex(form.password))

const rules: FormRules = {
  phone: [{ required: true, message: '请输入手机号', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
}

function fillDemo() {
  form.phone = '18888888888'
  form.password = '123456789'
}

async function handleLogin() {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    loading.value = true
    try {
      await userStore.login(form.phone, form.password)
      ElMessage.success('登录成功')
      router.push('/dashboard')
    } finally {
      loading.value = false
    }
  })
}
</script>

<template>
  <div class="login-page">
    <div class="login-card">
      <div class="login-header">
        <div class="badge">Spring Cloud 2023 + Vue 3</div>
        <h1>Meng Cloud 管理控制台</h1>
        <p>前后端分离微服务脚手架 · 统一网关鉴权入口</p>
      </div>

      <el-form ref="formRef" :model="form" :rules="rules" size="large" @keyup.enter="handleLogin">
        <el-form-item prop="phone">
          <el-input v-model="form.phone" placeholder="手机号" prefix-icon="Iphone" />
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model="form.password"
            type="password"
            show-password
            placeholder="密码"
            prefix-icon="Lock"
          />
        </el-form-item>

        <div v-if="encryptedPreview" class="aes-box">
          <span>AES 密文传输预览：</span>
          <code>{{ encryptedPreview }}</code>
        </div>

        <el-button type="primary" size="large" :loading="loading" class="login-btn" @click="handleLogin">
          登 录
        </el-button>
      </el-form>

      <div class="login-footer">
        <span>测试账号：18888888888 / 123456789</span>
        <el-button link type="primary" @click="fillDemo">一键填入</el-button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #0284c7 100%);
}
.login-card {
  width: 420px;
  padding: 36px 34px 28px;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 24px 48px rgba(15, 23, 42, 0.35);
}
.login-header {
  text-align: center;
  margin-bottom: 28px;
}
.badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 12px;
  color: #0284c7;
  background: #e0f2fe;
  font-weight: 600;
  margin-bottom: 10px;
}
.login-header h1 {
  margin: 0;
  font-size: 22px;
  color: #0f172a;
}
.login-header p {
  margin: 6px 0 0;
  font-size: 13px;
  color: #64748b;
}
.aes-box {
  margin-bottom: 16px;
  padding: 8px 10px;
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
  border-radius: 8px;
  font-size: 12px;
  color: #475569;
  word-break: break-all;
}
.aes-box code {
  color: #0284c7;
}
.login-btn {
  width: 100%;
  margin-top: 6px;
}
.login-footer {
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid #f1f5f9;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: #64748b;
}
</style>
