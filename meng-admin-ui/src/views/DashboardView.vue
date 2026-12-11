<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

const services = [
  { name: 'meng-gateway', port: '18080', desc: '统一网关路由与 AuthFilter 鉴权' },
  { name: 'meng-admin', port: '18081', desc: '后台管理、参数、字典、行政区划' },
  { name: 'meng-portal', port: '18083', desc: 'C 端门户、验证码登录、Feign 调用' },
  { name: 'meng-mstemplate', port: '18085', desc: 'Redis / 二级缓存 / RabbitMQ / 线程池模板' },
]

const expireText = computed(() => {
  const ts = userStore.userInfo?.expireTime
  return ts ? new Date(ts).toLocaleString() : '-'
})
</script>

<template>
  <div class="dashboard">
    <el-row :gutter="16">
      <el-col :span="12">
        <el-card shadow="never">
          <template #header>
            <div class="card-title">当前登录态（JWT + Redis）</div>
          </template>
          <el-descriptions :column="2" border size="small">
            <el-descriptions-item label="用户ID">{{ userStore.userInfo?.userId }}</el-descriptions-item>
            <el-descriptions-item label="昵称">{{ userStore.userInfo?.nickName }}</el-descriptions-item>
            <el-descriptions-item label="身份">{{ userStore.userInfo?.identity }}</el-descriptions-item>
            <el-descriptions-item label="来源">{{ userStore.userInfo?.userFrom }}</el-descriptions-item>
            <el-descriptions-item label="状态">
              <el-tag type="success" size="small">{{ userStore.userInfo?.status }}</el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="过期时间">{{ expireText }}</el-descriptions-item>
          </el-descriptions>
        </el-card>
      </el-col>

      <el-col :span="12">
        <el-card shadow="never">
          <template #header>
            <div class="card-title">快捷功能入口</div>
          </template>
          <div class="quick-actions">
            <el-button type="primary" plain @click="router.push('/system/sys-user')">B端管理员</el-button>
            <el-button type="primary" plain @click="router.push('/config/argument')">参数管理</el-button>
            <el-button type="primary" plain @click="router.push('/config/dictionary')">数据字典</el-button>
            <el-button type="success" plain @click="router.push('/map/region')">城市区划</el-button>
            <el-button type="warning" plain @click="router.push('/lab')">组件实验室</el-button>
          </div>
          <el-alert
            style="margin-top: 16px"
            type="info"
            :closable="false"
            title="前端所有请求通过 Vite 代理 /api → http://localhost:18080 统一进入网关，自动携带 Authorization: Bearer Token。"
          />
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never" style="margin-top: 16px">
      <template #header>
        <div class="card-title">微服务集群节点清单（Nacos namespace: frameworkjava-dev）</div>
      </template>
      <el-table :data="services" border stripe>
        <el-table-column prop="name" label="服务名" width="200" />
        <el-table-column prop="port" label="端口" width="120">
          <template #default="{ row }">
            <el-tag>{{ row.port }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="desc" label="职责说明" />
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.card-title {
  font-weight: 600;
  color: #1e293b;
}
.quick-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>
