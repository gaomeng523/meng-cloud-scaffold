<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { reactive, ref } from 'vue'
import {
  testCacheCloth,
  testRabbitSend,
  testRedisAdd,
  testRedisGet,
  testRedissonDelStock,
  testResult,
  testThreadInfo,
} from '@/api/mstemplate'
import {
  getPortalLoginInfo,
  loginPortalByCode,
  logoutPortal,
  type PortalUserVo,
  sendPortalCode,
} from '@/api/portal'

const logs = ref<string[]>([])

function appendLog(title: string, detail: unknown) {
  const time = new Date().toLocaleTimeString()
  logs.value.unshift(`[${time}] ${title}: ${typeof detail === 'string' ? detail : JSON.stringify(detail)}`)
}

async function runAction(title: string, fn: () => Promise<unknown>) {
  const start = performance.now()
  const res = await fn()
  const cost = (performance.now() - start).toFixed(1)
  appendLog(`${title} (${cost}ms)`, res ?? 'ok')
}

const portal = reactive({
  phone: '13800000000',
  code: '123456',
  token: '',
  user: null as PortalUserVo | null,
})

async function handleSendCode() {
  const code = await sendPortalCode(portal.phone)
  portal.code = code
  ElMessage.success(`验证码已生成：${code}`)
  appendLog('Portal 发送验证码', code)
}

async function handlePortalLogin() {
  const res = await loginPortalByCode({ phone: portal.phone, code: portal.code })
  portal.token = res.accessToken
  ElMessage.success('C 端登录成功')
  appendLog('Portal 验证码登录', res)
  portal.user = await getPortalLoginInfo(portal.token)
}

async function handlePortalLogout() {
  await logoutPortal(portal.token)
  portal.token = ''
  portal.user = null
  ElMessage.success('C 端已退出登录')
  appendLog('Portal 退出登录', 'Redis Token 已清除')
}
</script>

<template>
  <el-row :gutter="16">
    <el-col :span="14">
      <el-card shadow="never">
        <template #header>
          <span class="title">脚手架组件实验室（meng-mstemplate · 18085）</span>
        </template>
        <div class="btn-grid">
          <el-button type="primary" @click="runAction('统一返回 R.ok', () => testResult(1))">
            测试统一返回 (id=1)
          </el-button>
          <el-button type="success" @click="runAction('Redis 写入泛型对象', testRedisAdd)">
            Redis 写入 testList
          </el-button>
          <el-button type="success" plain @click="runAction('Redis 读取(TypeReference)', testRedisGet)">
            Redis 读取 (看控制台)
          </el-button>
          <el-button type="warning" @click="runAction('二级缓存 Cloth(proId=1)', () => testCacheCloth(1))">
            二级缓存测耗时
          </el-button>
          <el-button type="info" @click="runAction('RabbitMQ 发送消息', testRabbitSend)">
            RabbitMQ 发消息
          </el-button>
          <el-button @click="runAction('异步线程池', testThreadInfo)">
            异步线程池 (@Async)
          </el-button>
          <el-button type="danger" plain @click="runAction('秒杀扣库存 (需先 set stock 10)', testRedissonDelStock)">
            秒杀扣库存
          </el-button>
        </div>

        <div class="log-box">
          <div class="log-header">
            <span>执行结果记录</span>
            <el-button link size="small" @click="logs = []">清空</el-button>
          </div>
          <div v-if="logs.length === 0" class="empty">点击上方按钮测试各中间件接口</div>
          <div v-for="(item, idx) in logs" :key="idx" class="log-item">{{ item }}</div>
        </div>
      </el-card>
    </el-col>

    <el-col :span="10">
      <el-card shadow="never">
        <template #header>
          <span class="title">C 端门户体验器（meng-portal → Feign → meng-admin）</span>
        </template>
        <el-form label-width="70px" size="default">
          <el-form-item label="手机号">
            <el-input v-model="portal.phone">
              <template #append>
                <el-button @click="handleSendCode">发验证码</el-button>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item label="验证码">
            <el-input v-model="portal.code" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handlePortalLogin">C 端登录</el-button>
            <el-button v-if="portal.token" type="danger" plain @click="handlePortalLogout">退出登录</el-button>
          </el-form-item>
        </el-form>

        <el-descriptions v-if="portal.user" :column="1" border size="small" title="已通过 Feign 查询到的 C 端用户">
          <el-descriptions-item label="userId">{{ portal.user.userId }}</el-descriptions-item>
          <el-descriptions-item label="昵称">{{ portal.user.nickName }}</el-descriptions-item>
          <el-descriptions-item label="手机号">{{ portal.user.phoneNumber }}</el-descriptions-item>
        </el-descriptions>
      </el-card>
    </el-col>
  </el-row>
</template>

<style scoped>
.title {
  font-weight: 600;
}
.btn-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.log-box {
  margin-top: 18px;
  background: #0f172a;
  color: #e2e8f0;
  border-radius: 8px;
  padding: 12px;
  min-height: 240px;
  max-height: 340px;
  overflow-y: auto;
  font-family: Consolas, monospace;
  font-size: 12px;
}
.log-header {
  display: flex;
  justify-content: space-between;
  color: #94a3b8;
  margin-bottom: 8px;
}
.log-item {
  padding: 4px 0;
  border-bottom: 1px dashed #1e293b;
  word-break: break-all;
}
.empty {
  color: #64748b;
  padding: 40px 0;
  text-align: center;
}
</style>
