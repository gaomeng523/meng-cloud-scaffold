<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { type AppUserVo, getAppUserList } from '@/api/admin'

const loading = ref(false)
const list = ref<AppUserVo[]>([])
const total = ref(0)

const query = reactive({
  pageNo: 1,
  pageSize: 10,
  phoneNumber: '',
  nickName: '',
})

async function fetchList() {
  loading.value = true
  try {
    const res = await getAppUserList({
      pageNo: query.pageNo,
      pageSize: query.pageSize,
      phoneNumber: query.phoneNumber || undefined,
      nickName: query.nickName || undefined,
    })
    list.value = res.list || []
    total.value = res.totals || 0
  } finally {
    loading.value = false
  }
}

function handleSearch() {
  query.pageNo = 1
  fetchList()
}

onMounted(fetchList)
</script>

<template>
  <el-card shadow="never">
    <div class="filters">
      <el-input v-model="query.phoneNumber" placeholder="手机号精确查询" clearable style="width: 200px" />
      <el-input v-model="query.nickName" placeholder="昵称" clearable style="width: 180px" />
      <el-button type="primary" @click="handleSearch">查询</el-button>
    </div>

    <el-table :data="list" v-loading="loading" border stripe>
      <el-table-column prop="userId" label="用户ID" width="120" />
      <el-table-column prop="nickName" label="昵称" width="160" />
      <el-table-column prop="phoneNumber" label="手机号" width="160" />
      <el-table-column prop="openId" label="微信 OpenId" />
      <el-table-column prop="avatar" label="头像地址" show-overflow-tooltip />
    </el-table>

    <div class="pager">
      <el-pagination
        v-model:current-page="query.pageNo"
        v-model:page-size="query.pageSize"
        :total="total"
        layout="total, prev, pager, next"
        @current-change="fetchList"
      />
    </div>
  </el-card>
</template>

<style scoped>
.filters {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
}
.pager {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}
</style>
