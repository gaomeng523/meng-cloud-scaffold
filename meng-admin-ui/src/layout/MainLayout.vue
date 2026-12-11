<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const isCollapse = ref(false)

const activeMenu = computed(() => route.path)

async function handleLogout() {
  await ElMessageBox.confirm('确认退出当前管理端登录吗？', '提示', {
    type: 'warning',
  })
  userStore.logout()
  ElMessage.success('已退出登录')
  router.push('/login')
}
</script>

<template>
  <el-container class="layout-container">
    <el-aside :width="isCollapse ? '64px' : '220px'" class="aside">
      <div class="logo">
        <el-icon size="22" color="#38bdf8"><Connection /></el-icon>
        <span v-if="!isCollapse" class="logo-text">Meng Cloud</span>
      </div>
      <el-menu
        :default-active="activeMenu"
        :collapse="isCollapse"
        background-color="#0f172a"
        text-color="#cbd5e1"
        active-text-color="#38bdf8"
        router
        class="menu"
      >
        <el-menu-item index="/dashboard">
          <el-icon><Odometer /></el-icon>
          <span>控制台概览</span>
        </el-menu-item>

        <el-sub-menu index="system">
          <template #title>
            <el-icon><User /></el-icon>
            <span>用户管理</span>
          </template>
          <el-menu-item index="/system/sys-user">B端管理员</el-menu-item>
          <el-menu-item index="/system/app-user">C端用户列表</el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="config">
          <template #title>
            <el-icon><Setting /></el-icon>
            <span>系统配置</span>
          </template>
          <el-menu-item index="/config/argument">参数管理</el-menu-item>
          <el-menu-item index="/config/dictionary">数据字典</el-menu-item>
        </el-sub-menu>

        <el-menu-item index="/map/region">
          <el-icon><Location /></el-icon>
          <span>城市与区划</span>
        </el-menu-item>

        <el-menu-item index="/lab">
          <el-icon><Cpu /></el-icon>
          <span>组件实验室</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header class="header">
        <div class="header-left">
          <el-button text @click="isCollapse = !isCollapse">
            <el-icon size="18">
              <Expand v-if="isCollapse" />
              <Fold v-else />
            </el-icon>
          </el-button>
          <span class="page-title">{{ route.meta.title }}</span>
        </div>

        <div class="header-right">
          <el-tag type="success" effect="plain" size="small">
            网关 :18080
          </el-tag>
          <el-dropdown>
            <span class="user-badge">
              <el-avatar :size="28" style="background: #0284c7">
                {{ userStore.userInfo?.nickName?.slice(0, 1) || 'A' }}
              </el-avatar>
              <span>{{ userStore.userInfo?.nickName || '管理员' }}</span>
              <el-tag size="small" type="info">{{ userStore.userInfo?.identity || 'admin' }}</el-tag>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="handleLogout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>

      <el-main class="main">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<style scoped>
.layout-container {
  height: 100vh;
}
.aside {
  background-color: #0f172a;
  transition: width 0.2s;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.logo {
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #fff;
  font-weight: 700;
  font-size: 16px;
  border-bottom: 1px solid #1e293b;
}
.menu {
  border-right: none;
  flex: 1;
}
.header {
  height: 56px;
  background: #fff;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
}
.header-left {
  display: flex;
  align-items: center;
  gap: 8px;
}
.page-title {
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
}
.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}
.user-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  color: #334155;
  font-size: 14px;
}
.main {
  padding: 20px;
  background-color: #f1f5f9;
  overflow-y: auto;
}
</style>
